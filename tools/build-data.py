#!/usr/bin/env python3
"""Builds the small data files the site loads (data/) from the raw catalogues.

Usage: python3 -I tools/build-data.py <raw-dir> <project-dir>
Raw dir comes from tools/fetch-data.sh. Output is compact binary (little-endian float32)
plus small JSON files for names.
"""
import csv, gzip, json, math, sys, os

raw, out = sys.argv[1], sys.argv[2]
D = os.path.join(out, "data")
os.makedirs(D, exist_ok=True)

# d3-celestial gives Chinese names in Traditional Chinese. The site is in Simplified Chinese, so
# convert those names here (constellations by id, and the one Traditional character in star names).
CON_ZH = {
    "And": "仙女座", "Ant": "唧筒座", "Aps": "天燕座", "Aqr": "宝瓶座", "Aql": "天鹰座", "Ara": "天坛座",
    "Ari": "白羊座", "Aur": "御夫座", "Boo": "牧夫座", "Cae": "雕具座", "Cam": "鹿豹座", "Cnc": "巨蟹座",
    "CVn": "猎犬座", "CMa": "大犬座", "CMi": "小犬座", "Cap": "摩羯座", "Car": "船底座", "Cas": "仙后座",
    "Cen": "半人马座", "Cep": "仙王座", "Cet": "鲸鱼座", "Cha": "蝘蜓座", "Cir": "圆规座", "Col": "天鸽座",
    "Com": "后发座", "CrA": "南冕座", "CrB": "北冕座", "Crv": "乌鸦座", "Crt": "巨爵座", "Cru": "南十字座",
    "Cyg": "天鹅座", "Del": "海豚座", "Dor": "剑鱼座", "Dra": "天龙座", "Equ": "小马座", "Eri": "波江座",
    "For": "天炉座", "Gem": "双子座", "Gru": "天鹤座", "Her": "武仙座", "Hor": "时钟座", "Hya": "长蛇座",
    "Hyi": "水蛇座", "Ind": "印第安座", "Lac": "蝎虎座", "Leo": "狮子座", "LMi": "小狮座", "Lep": "天兔座",
    "Lib": "天秤座", "Lup": "豺狼座", "Lyn": "天猫座", "Lyr": "天琴座", "Men": "山案座", "Mic": "显微镜座",
    "Mon": "麒麟座", "Mus": "苍蝇座", "Nor": "矩尺座", "Oct": "南极座", "Oph": "蛇夫座", "Ori": "猎户座",
    "Pav": "孔雀座", "Peg": "飞马座", "Per": "英仙座", "Phe": "凤凰座", "Pic": "绘架座", "Psc": "双鱼座",
    "PsA": "南鱼座", "Pup": "船尾座", "Pyx": "罗盘座", "Ret": "网罟座", "Sge": "天箭座", "Sgr": "人马座",
    "Sco": "天蝎座", "Scl": "玉夫座", "Sct": "盾牌座", "Ser": "巨蛇座", "Sex": "六分仪座", "Tau": "金牛座",
    "Tel": "望远镜座", "Tri": "三角座", "TrA": "南三角座", "Tuc": "杜鹃座", "UMa": "大熊座", "UMi": "小熊座",
    "Vel": "船帆座", "Vir": "处女座", "Vol": "飞鱼座", "Vul": "狐狸座",
}
STAR_ZH = str.maketrans("搖", "摇")

def radec_vec(ra_deg, dec_deg):
    a, d = math.radians(ra_deg), math.radians(dec_deg)
    return math.cos(d) * math.cos(a), math.cos(d) * math.sin(a), math.sin(d)

def wbin(name, rows, ncol):
    import struct
    with open(os.path.join(D, name), "wb") as f:
        for r in rows:
            f.write(struct.pack("<%df" % ncol, *r))
    print("%-18s %6d rows" % (name, len(rows)))

# ---------------------------------------------------------------- stars
# HYG: id,hip,hd,hr,gl,bf,proper,ra(h),dec,dist(pc),...,mag,absmag,spect,ci,...
names = {}
try:
    for hip, v in json.load(open(os.path.join(raw, "starnames.json"))).items():
        en = v.get("name") or ""
        if en and v.get("zh") and en not in names:
            names[en] = v["zh"].translate(STAR_ZH)
except FileNotFoundError:
    pass
stars, sname, sidx = [], {}, []
with gzip.open(os.path.join(raw, "hyg_v38.csv.gz"), "rt") as f:
    for r in csv.DictReader(f):
        try:
            mag, dist = float(r["mag"]), float(r["dist"])
        except ValueError:
            continue
        near = 0 < dist <= 10.0
        if not (mag <= 6.5 or near):
            continue
        x, y, z = radec_vec(float(r["ra"]) * 15.0, float(r["dec"]))
        try:
            ci = float(r["ci"])
        except ValueError:
            ci = 0.65
        stars.append((x * dist, y * dist, z * dist, mag, ci, 0.0 if mag <= 6.5 else 1.0, 0.0))
        p = r["proper"]
        if p:
            sidx.append((len(stars) - 1, mag, dist, p, names.get(p, "")))
wbin("stars.bin", stars, 7)

# Named stars worth a label: every proper name, the site decides how many to show.
sidx.sort(key=lambda t: t[1])
json.dump([{"i": i, "mag": round(m, 2), "d": round(d, 4), "en": p, "zh": zh}
           for i, m, d, p, zh in sidx], open(os.path.join(D, "star-names.json"), "w"), ensure_ascii=False)
print("named stars      ", len(sidx))

# ---------------------------------------------------------------- constellations
L = json.load(open(os.path.join(raw, "constellations.lines.json")))
C = json.load(open(os.path.join(raw, "constellations.json")))
cons = []
for f in L["features"]:
    meta = next((c["properties"] for c in C["features"] if c["id"] == f["id"]), {})
    segs = []
    for line in f["geometry"]["coordinates"]:
        for a, b in zip(line, line[1:]):
            segs.append(list(radec_vec(a[0], a[1])) + list(radec_vec(b[0], b[1])))
    cons.append({"id": f["id"], "en": meta.get("en", f["id"]), "zh": CON_ZH.get(f["id"], meta.get("zh", "")),
                 "rank": meta.get("rank", "3"), "lines": segs})
json.dump(cons, open(os.path.join(D, "constellations.json"), "w"), ensure_ascii=False, separators=(",", ":"))
print("constellations   ", len(cons), "segments", sum(len(c["lines"]) for c in cons))

# ---------------------------------------------------------------- galaxies
CZ_PER_MPC = 299792.458 / 70.0  # km/s per Mpc at H0 = 70
FAMOUS = {  # NGC number -> (English, Chinese)
    "0224": ("Andromeda Galaxy", "仙女座星系"), "0598": ("Triangulum Galaxy", "三角座星系"),
    "3031": ("Bode's Galaxy (M81)", "波德星系"), "3034": ("Cigar Galaxy (M82)", "雪茄星系"),
    "4486": ("Virgo A (M87)", "室女座A星系"), "5194": ("Whirlpool Galaxy (M51)", "涡状星系"),
    "4594": ("Sombrero Galaxy (M104)", "草帽星系"), "5457": ("Pinwheel Galaxy (M101)", "风车星系"),
    "5128": ("Centaurus A", "半人马座A星系"), "0253": ("Sculptor Galaxy", "玉夫座星系"),
    "4258": ("M106", "M106星系"), "2403": ("NGC 2403", "NGC 2403星系"),
    "6822": ("Barnard's Galaxy", "巴纳德星系"),
    "0209": ("Large Magellanic Cloud", "大麦哲伦云"), "0292": ("Small Magellanic Cloud", "小麦哲伦云"),
}
KNOWN_DIST = {  # megaparsecs, from literature; redshift is meaningless this close
    "0224": 0.78, "0209": 0.050, "0292": 0.062, "0598": 0.73, "0221": 0.80, "0205": 1.2, "6822": 0.50,
}
KNOWN_TYPE = {  # catalogue type for galaxies whose listed type is wrong: the Large Cloud is a blue irregular
    "0209": "Im",
}
KNOWN_AXIS = {  # NGC number -> (major axis in arcminutes, minor/major): the Clouds are too big for the catalogue's field
    "0209": (650.0, 0.67), "0292": (320.0, 0.60),
}
gals, gname = [], []
def gal_color(h):
    h = (h or "").strip()
    if h.startswith("E") or h.startswith("S0") or h.startswith("SB0") or h.startswith("L"):
        return 1.0, 0.86, 0.62
    if h.startswith("I") or h.startswith("Sd") or h.startswith("SBd") or h.startswith("Sm") or h.startswith("SBm"):
        return 0.78, 0.84, 1.0
    return 0.90, 0.90, 1.0
for r in csv.DictReader(open(os.path.join(raw, "OpenNGC.csv"), encoding="utf-8"), delimiter=";"):
    if not r["Type"].startswith("G"):
        continue
    try:
        ra_s, dec_s = r["RA"], r["Dec"]
        h, m, s = (float(v) for v in ra_s.split(":"))
        sign = -1 if dec_s.strip().startswith("-") else 1
        dd, dm, ds = (float(v) for v in dec_s.lstrip("+-").split(":"))
        ra, dec = (h + m / 60 + s / 3600) * 15.0, sign * (dd + dm / 60 + ds / 3600)
    except ValueError:
        continue
    vm = r["V-Mag"] or ""
    bm = r["B-Mag"] or ""
    try:
        mag = float(vm) if vm else float(bm) - 0.7
    except ValueError:
        continue
    dmpc = 0.0
    try:
        z = float(r["Redshift"])
        if z > 0.001:
            dmpc = z * CZ_PER_MPC
    except ValueError:
        pass
    if dmpc <= 0:  # no usable redshift: estimate from brightness (typical galaxy M = -20.5)
        dmpc = 10 ** ((float(bm or vm) + 20.5 + 5) / 5 - 6)
    dmpc = min(max(dmpc, 0.04), 14000.0)
    try:
        maj = float(r["MajAx"]) / 60.0
        ratio = float(r["MinAx"]) / float(r["MajAx"])
    except (ValueError, ZeroDivisionError):
        maj, ratio = max(0.02, 0.10 * 10 ** (-0.2 * (mag - 9))), 0.6
    try:
        pa = math.radians(float(r["PosAng"]))
    except ValueError:
        pa = 0.0
    x, y, z = radec_vec(ra, dec)
    num = r["Name"][3:] if r["Name"].startswith("NGC") else ""
    cr, cg, cb = gal_color(KNOWN_TYPE.get(num, r["Hubble"]))
    gals.append((x * dmpc, y * dmpc, z * dmpc, mag, maj, ratio, pa, cr, cg, cb))
    if num in KNOWN_DIST:  # too close for the redshift rule to work
        dmpc = KNOWN_DIST[num]
        gals[-1] = (x * dmpc, y * dmpc, z * dmpc) + gals[-1][3:]
    if num in KNOWN_AXIS:
        maj, ratio = KNOWN_AXIS[num]
        gals[-1] = gals[-1][:4] + (maj / 60.0, ratio) + gals[-1][6:]
    if num in FAMOUS:
        en, zh = FAMOUS[num]
        gname.append({"i": len(gals) - 1, "en": en, "zh": zh, "d": dmpc, "ngc": num})
wbin("galaxies.bin", gals, 10)
json.dump(gname, open(os.path.join(D, "galaxy-names.json"), "w"), ensure_ascii=False)
print("labelled galaxies", len(gname), sorted(round(g["d"], 3) for g in gname))
