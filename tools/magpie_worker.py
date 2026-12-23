# Synthesize one batch of narration WAVs with Magpie TTS Multilingual (v2607) on the GPU.
# Called by tools/build-audio.mjs, which owns the task list, the manifest, and the MP3
# conversion; this script only loads the model once and speaks what it is given.
#
# Usage:
#   MAGPIE_PY=~/models/tts-venv/bin/python tools/magpie_worker.py jobs.json
# jobs.json: [{"id": "en/sun", "wav": "/tmp/....wav", "lang": "en", "text": "...", "speakerIdx": 0}]
# Prints progress lines, then one final JSON line:
#   {"results": {"<id>": {"ok": true, "seconds": 1.2} | {"ok": false, "error": "..."}}}
import json
import os
import sys

os.environ.setdefault("HF_ENDPOINT", "https://hf-mirror.com")

import soundfile as sf  # noqa: E402  (after HF_ENDPOINT, before model imports touch the hub)
import torch  # noqa: E402
from nemo.collections.tts.models import MagpieTTSModel  # noqa: E402
from nemo.collections.tts.modules.audio_codec_modules import ResNetSpeakerEncoder  # noqa: E402

DEFAULT_NEMO = "~/models/magpie-tts/magpie_tts_multilingual_357m.nemo"
DEFAULT_SPEAKER_ENCODER = "~/models/speaker-encoder/pytorch_model.bin"


def load_model():
    nemo = os.environ.get("MAGPIE_NEMO", os.path.expanduser(DEFAULT_NEMO))
    spk_enc = os.environ.get("MAGPIE_SPEAKER_ENCODER", os.path.expanduser(DEFAULT_SPEAKER_ENCODER))
    if not os.path.exists(nemo):
        sys.exit(f"Magpie model weights not found at {nemo}")
    if not os.path.exists(spk_enc):
        sys.exit(f"Speaker encoder not found at {spk_enc}")
    if not torch.cuda.is_available():
        sys.exit("No CUDA device is available; Magpie narration needs the GPU")

    # NeMo fetches this small encoder from a hard-coded huggingface.co URL; use the local copy.
    # It is frozen and only used for a training-time loss, never for the generated audio.
    original = ResNetSpeakerEncoder.load_checkpoint
    ResNetSpeakerEncoder.load_checkpoint = lambda self, path, strict=True: original(self, spk_enc, strict=strict)

    model = MagpieTTSModel.restore_from(nemo, map_location="cuda")
    model.eval()
    return model


def main():
    with open(sys.argv[1]) as f:
        jobs = json.load(f)
    model = load_model()
    results = {}
    for job in jobs:
        try:
            audio, _ = model.do_tts(
                job["text"], language=job["lang"], apply_TN=True, speaker_index=int(job["speakerIdx"])
            )
            samples = audio.float().cpu().squeeze().numpy()
            if len(samples) < model.sample_rate * 0.2:
                raise RuntimeError(f"audio too short ({len(samples)} samples)")
            sf.write(job["wav"], samples, model.sample_rate)
            seconds = round(len(samples) / model.sample_rate, 2)
            results[job["id"]] = {"ok": True, "seconds": seconds}
            print(f"ok {job['id']} {seconds}s", flush=True)
        except Exception as e:  # keep going: one bad sentence must not stop the batch
            results[job["id"]] = {"ok": False, "error": str(e)[:300]}
            print(f"fail {job['id']}: {e}", flush=True)
    print(json.dumps({"results": results}), flush=True)


if __name__ == "__main__":
    main()
