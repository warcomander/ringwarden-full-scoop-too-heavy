// RINGWARDEN: EVERY FULL SCOOP MAKES YOU TOO HEAVY FOR THE RING AND
// TOO HEAVY TO STOP ON RWY 27 - 9 SORTIES x 4 RINGS = 36 RINGS,
// 7 TOWNS, 16 REFITS, 28 FEATS, RUNWAY 1,240 M.
// Entry program (Node 22, standard library only). The game is this
// repository's game/ folder: static files a desktop browser loads
// offline (game/index.html plus its ES modules, no library, no
// network). This program hands it in: it copies game/ and
// screenshots/ beside this file into the output directory and writes
// dossier.json there with the vendored make.fun library, so the judge
// reads the same bytes a player would load.
// A twin-radial amphibian threads glowing rendezvous rings over
// Caldera Bay: scoop full and the climb ring refuses you, land heavy
// and Caldera Field's 1,240 m runway runs out. 9 sorties of 4 rings
// make 36 rings; 7 towns, 16 refits and 28 feats fill the hangar.
// The first screenshot by name is the cover: the boat threading the
// climb ring, Caldera Field RWY 27 behind, YOUR CALL priced beside
// eight round gauges and a ring-route minimap.
// Play locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 900_000,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 120,
  game_max_bytes: 4_000_000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier: ${dossier.byteLength} bytes`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier failed: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
