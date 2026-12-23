// A tiny static file server for Coniverse. No dependencies.
// Usage: node serve.mjs [port] [--open]    then open http://localhost:4173
// --open asks the operating system to open the address in the default browser.
// It only ever serves files from this folder. It keeps no logs and sends nothing anywhere.
// Other devices on the same Wi-Fi can open http://<this computer's address>:4173
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { spawn } from 'node:child_process';
import os from 'node:os';
import { createConiverseServer } from './server.mjs';

if (Number(process.versions.node.split('.')[0]) < 18) {
  console.error('Coniverse needs Node.js 18 or newer. Install it from https://nodejs.org/');
  process.exit(1);
}

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const args = process.argv.slice(2);
const open = args.includes('--open') && !process.env.CONIVERSE_NO_OPEN; // CONIVERSE_NO_OPEN lets tests and scripts skip the browser
const portArg = args.find((a) => !a.startsWith('-'));
const port = Number(portArg || process.env.PORT || 4173);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('Port must be a number between 1 and 65535, for example: node serve.mjs 8080');
  process.exit(1);
}

const server = createConiverseServer(root);
// Say plainly what went wrong when the server cannot start, instead of printing a stack trace.
server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') console.error(`Port ${port} is already in use. Is Coniverse already running? Open it, or start this one on another port: node serve.mjs 8080`);
  else if (e.code === 'EACCES') console.error(`Port ${port} may not be used by this account. Try another one: node serve.mjs 8080`);
  else console.error('The server could not start: ' + e.message);
  process.exit(1);
});
function openInBrowser(url) {
  const [cmd, cmdArgs] = process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]]
    : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]];
  try {
    const child = spawn(cmd, cmdArgs, { detached: true, stdio: 'ignore' });
    child.on('error', () => {}); // no opener (for example a headless computer): the printed address still works
    child.unref();
  } catch (_) { /* opening the browser is a convenience; the server keeps running */ }
}
server.listen(port, '0.0.0.0', () => {
  console.log(`Coniverse is running.\n  On this computer:  http://localhost:${port}`);
  for (const list of Object.values(os.networkInterfaces())) for (const i of list || []) if (i.family === 'IPv4' && !i.internal) console.log(`  On your network:   http://${i.address}:${port}`);
  console.log('Press Control+C to stop.');
  if (open) openInBrowser(`http://localhost:${port}`);
});
