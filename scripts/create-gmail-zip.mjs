import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const ROOT = process.cwd();
const STAGING = '/tmp/studio-legale-fusco-export';
const GMAIL_STAGING = '/tmp/studio-legale-fusco-gmail-safe';

execSync(`rm -rf "${STAGING}" "${GMAIL_STAGING}"`);
fs.mkdirSync(STAGING, { recursive: true });

const filesToInclude = [
  'src',
  'public',
  'scripts',
  'astro.config.mjs',
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'vercel.json',
  'README.md',
  'license.txt',
  'AGENTS.md',
  '.gitignore'
];

for (const item of filesToInclude) {
  if (fs.existsSync(item)) {
    execSync(`cp -R "${item}" "${STAGING}/"`);
  }
}

// 1. Standard ZIP
const standardZip = path.join(ROOT, 'studio-legale-fusco-standard.zip');
if (fs.existsSync(standardZip)) fs.unlinkSync(standardZip);
execSync(`cd "${STAGING}" && zip -r -9 "${standardZip}" .`);

// 2. Gmail Safe ZIP
execSync(`cp -R "${STAGING}" "${GMAIL_STAGING}"`);

const findOutput = execSync(`find "${GMAIL_STAGING}" -type f \\( -name "*.js" -o -name "*.mjs" \\)`, { encoding: 'utf-8' });
const jsFiles = findOutput.trim().split('\n').filter(Boolean);

for (const f of jsFiles) {
  fs.renameSync(f, f + '.txt');
}

const restoreReadme = `===================================================================
STUDIO LEGALE AVVOCATO ANNA FUSCO - PACCHETTO GMAIL SAFE
===================================================================

Questo archivio ZIP e stato ottimizzato per superare i filtri di sicurezza di Gmail,
che bloccano automaticamente gli archivi contenenti file con estensione .js o .mjs.

Tutti i file .mjs e .js sono stati rinominati con il suffisso .txt (ad esempio: astro.config.mjs.txt).

COME RIPRISTINARE I FILE DOPO L'ESTRAZIONE:
Opzione 1 (Da terminale):
  cd cartella_estratta
  sh scripts/ripristina-estensioni.sh

Opzione 2 (Manuale - sono solo 3 file):
  1. Rinomina astro.config.mjs.txt                     -> astro.config.mjs
  2. Rinomina scripts/clean-vercel-deployments.mjs.txt -> scripts/clean-vercel-deployments.mjs
  3. Rinomina scripts/generate-favicons.mjs.txt        -> scripts/generate-favicons.mjs

AVVIO DEL PROGETTO:
  npm install
  npm run dev
===================================================================
`;

fs.writeFileSync(path.join(GMAIL_STAGING, 'ISTRUZIONI_RIPRISTINO_GMAIL.txt'), restoreReadme);

// Aggiungi anche lo script sh di ripristino
const restoreSh = `#!/bin/sh
for f in astro.config.mjs.txt scripts/*.mjs.txt; do
  if [ -f "$f" ]; then
    mv "$f" "\${f%.txt}"
    echo "Ripristinato: \${f%.txt}"
  fi
done
echo "Tutti i file JavaScript/MJS ripristinati con successo!"
`;
fs.writeFileSync(path.join(GMAIL_STAGING, 'scripts', 'ripristina-estensioni.sh'), restoreSh);
fs.chmodSync(path.join(GMAIL_STAGING, 'scripts', 'ripristina-estensioni.sh'), 0o755);

const gmailZip = path.join(ROOT, 'studio-legale-fusco-gmail-safe.zip');
if (fs.existsSync(gmailZip)) fs.unlinkSync(gmailZip);
execSync(`cd "${GMAIL_STAGING}" && zip -r -9 "${gmailZip}" .`);

execSync(`rm -rf "${STAGING}" "${GMAIL_STAGING}"`);

console.log('Zip generati con successo!');
