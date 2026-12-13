// Last Light Angler — entry program.
// The game itself is game/index.html, a single static page that runs offline.
// This script stages the game plus its screenshots into the output folder and
// asks the vendored make.fun helper to write dossier.json for the judges.
// Try it locally with: MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(destination, { recursive: true });
cpSync(join(here, 'game'), join(destination, 'game'), { recursive: true });

mkdirSync(join(destination, 'screenshots'), { recursive: true });
const shots = join(here, 'screenshots');
if (existsSync(shots)) {
  cpSync(shots, join(destination, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const text = buildDossier(destination, caps);
  writeFileSync(join(destination, 'dossier.json'), text);
  console.log('Last Light Angler staged: dossier.json ' + text.length + ' bytes -> ' + destination);
} catch (err) {
  console.error('dossier build failed: ' + (err instanceof Error ? err.message : String(err)));
  process.exitCode = 1;
}
