// Sıfır bağımlılıklı paketleyici: src/*.mjs + katalog.json -> duyuru-bandi.js (IIFE)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dizin = dirname(fileURLToPath(import.meta.url));
const katalogHam = readFileSync(join(dizin, 'katalog.json'), 'utf8');
const katalog = JSON.parse(katalogHam);

function moduluTemizle(dosyaYolu) {
  let kod = readFileSync(dosyaYolu, 'utf8');
  kod = kod.replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];\s*$/gm, '');
  kod = kod.replace(/\bexport\s+(?=(?:async\s+)?(?:function|const|let|var)\b)/g, '');
  return kod.trim();
}

const parcalar = [
  '/* Pingel Ortak Uygulama Duyuru Bandı — Otomatik üretilmiştir (derle.mjs). Elle düzenlemeyin. */',
  '(function () {',
  "  'use strict';",
  `  const VARSAYILAN_KATALOG = ${JSON.stringify(katalog)};`,
  moduluTemizle(join(dizin, 'src', 'veri.mjs')),
  moduluTemizle(join(dizin, 'src', 'ceviri.mjs')),
  moduluTemizle(join(dizin, 'src', 'stil-bant.mjs')),
  moduluTemizle(join(dizin, 'src', 'stil-modal.mjs')),
  moduluTemizle(join(dizin, 'src', 'bant.mjs')),
  moduluTemizle(join(dizin, 'src', 'arayuz.mjs')),
  moduluTemizle(join(dizin, 'src', 'index.mjs')),
  '  baslat(VARSAYILAN_KATALOG);',
  '})();',
  '',
];

const cikti = parcalar.join('\n\n');
const hedef = join(dizin, 'duyuru-bandi.js');
writeFileSync(hedef, cikti, 'utf8');
console.log(`duyuru-bandi.js üretildi (${Buffer.byteLength(cikti, 'utf8')} bayt, ${katalog.uygulamalar.length} uygulama).`);
