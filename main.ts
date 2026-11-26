// Maple & Main — a household budget planner entry (Node 22, standard library only):
// the site is this directory's app/ folder, plain static files a browser opens at
// app/index.html (a classic script, CSS, no build step), its content held in its own
// files: nothing it runs, styles or shows loads over the network. The program hands
// it in: it copies app/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads (your screenshots, the first
// load's files and bytes, and your source), with the vendored make.fun library.
// Leave vendor/makefun-frontend.ts as it is: the scorer requires dossier.json to be
// byte for byte what its own copy writes.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Refuse a partial entry rather than handing one in: the scorer needs the site
// and its screenshots, and a missing piece should fail loudly here, not silently
// produce a dossier that describes a broken entry.
const appIndex = join(here, 'app', 'index.html');
if (!existsSync(appIndex)) {
  throw new Error('refusing to build a partial entry: app/index.html is missing');
}
const shotsDir = join(here, 'screenshots');
if (!existsSync(shotsDir)) {
  throw new Error('refusing to build a partial entry: screenshots/ is missing');
}
const shots = readdirSync(shotsDir).filter((f) => /\.(png|jpe?g)$/i.test(f));
if (shots.length === 0) {
  throw new Error('refusing to build a partial entry: screenshots/ holds no image');
}

mkdirSync(out, { recursive: true });
// Clear the output first so a stale file from an earlier run can never leak into
// this entry (and so two runs from the same tree are byte-identical).
rmSync(join(out, 'app'), { recursive: true, force: true });
rmSync(join(out, 'screenshots'), { recursive: true, force: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

console.log(`entry written to ${out}: app/ (${shots.length} screenshot${shots.length === 1 ? '' : 's'}: ${shots.join(', ')}) + dossier.json`);
