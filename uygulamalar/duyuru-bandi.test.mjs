import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import {
  guvenliHttpsUrl,
  gecerliPaketAdi,
  guvenliRenk,
  playIndirmeUrl,
  ikonUrlOlustur,
  yerelUygulamaIciMi,
  duyuruKapaliMi,
  duyuruKapatildiKaydet,
  grubaKatildiMi,
  grubaKatildiKaydet,
  siteKimliginiBul,
  katalogGecerliMi,
} from './src/veri.mjs';
import { METINLER, UYGULAMA_ALT_BASLIKLARI, altBaslikSec, dilSec, metinSec, uygulamaAdiSec } from './src/ceviri.mjs';

const dizin = dirname(fileURLToPath(import.meta.url));
const katalog = JSON.parse(readFileSync(join(dizin, 'katalog.json'), 'utf8'));

test('katalog.json geçerli şemaya ve 13 uygulamaya sahip', () => {
  assert.equal(katalogGecerliMi(katalog), true);
  assert.equal(katalog.grup.url, 'https://groups.google.com/g/pingel-test');
  assert.equal(katalog.uygulamalar.length, 13);

  for (const u of katalog.uygulamalar) {
    assert.ok(u.id && u.ad && u.altBaslik, `Eksik alan: ${u.id}`);
    assert.equal(gecerliPaketAdi(u.paket), true, `Geçersiz paket: ${u.paket}`);
    assert.ok(['uretim', 'kapali_test', 'taslak'].includes(u.durum), `Geçersiz durum: ${u.durum}`);
    const ikonDosya = join(dizin, '..', u.ikon);
    assert.equal(existsSync(ikonDosya), true, `İkon eksik: ${u.ikon}`);
  }
});

test('Play Store indirme linkleri duruma göre doğru üretilir', () => {
  const uretim = katalog.uygulamalar.find((u) => u.id === 'imposterspy');
  const testApp = katalog.uygulamalar.find((u) => u.id === 'belliolmaz');
  const belliolur = katalog.uygulamalar.find((u) => u.id === 'belliolur');
  const taslak = { paket: 'com.pingel.taslak', durum: 'taslak' };

  assert.equal(playIndirmeUrl(uretim), 'https://play.google.com/store/apps/details?id=com.hasakgul.imposterspy');
  assert.equal(playIndirmeUrl(testApp), 'https://play.google.com/apps/testing/com.pingel.belliolmaz');
  assert.equal(playIndirmeUrl(belliolur), 'https://play.google.com/apps/testing/com.pingel.belliolur');
  assert.equal(playIndirmeUrl(taslak), null);
});

test('güvenlik: zararlı URL, renk ve yol geçişi engellenir', () => {
  assert.equal(guvenliHttpsUrl('javascript:alert(1)'), null);
  assert.equal(guvenliHttpsUrl('http://example.com'), null);
  assert.equal(guvenliHttpsUrl('data:text/html,<h1>x</h1>'), null);
  assert.equal(guvenliHttpsUrl('https://groups.google.com/g/pingel-test'), 'https://groups.google.com/g/pingel-test');
  assert.equal(guvenliRenk('red; background:url(x)', '#000000'), '#000000');
  assert.equal(guvenliRenk('#FF176B', '#000000'), '#FF176B');
  assert.equal(ikonUrlOlustur(katalog, '../gizli.png'), null);
});

test('yerel uygulama (Capacitor / Android WebView) algılanır ve gizlenir', () => {
  assert.equal(yerelUygulamaIciMi({ Capacitor: { isNativePlatform: () => true } }), true);
  assert.equal(yerelUygulamaIciMi({ navigator: { userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8; wv)' } }), true);
  assert.equal(yerelUygulamaIciMi({ location: { search: '?uygulama_ici=1' } }), true);
  assert.equal(yerelUygulamaIciMi({ navigator: { userAgent: 'Mozilla/5.0 (Windows NT 10.0)' }, location: { search: '' } }), false);
});

test('kapatma ve gruba katılım durumu saklanır', () => {
  const bellek = new Map();
  const sahteDepo = {
    getItem: (k) => (bellek.has(k) ? bellek.get(k) : null),
    setItem: (k, v) => bellek.set(k, v),
  };
  assert.equal(duyuruKapaliMi('belliolmaz', 1000, sahteDepo), false);
  duyuruKapatildiKaydet('belliolmaz', 1000, sahteDepo);
  assert.equal(duyuruKapaliMi('belliolmaz', 2000, sahteDepo), true);
  assert.equal(duyuruKapaliMi('belliolmaz', 1000 + 25 * 3600 * 1000, sahteDepo), false);

  assert.equal(grubaKatildiMi(sahteDepo), false);
  grubaKatildiKaydet(sahteDepo);
  assert.equal(grubaKatildiMi(sahteDepo), true);
});

test('site kimliği data-uygulama, data-site ve hostname üzerinden doğru bulunur', () => {
  const sahteBetik = { getAttribute: () => 'unitverse' };
  assert.equal(siteKimliginiBul(sahteBetik, null, null, katalog), 'unitverse');
  assert.equal(siteKimliginiBul(null, { documentElement: { getAttribute: () => 'belliolur' } }, null, katalog), 'belliolur');
  assert.equal(siteKimliginiBul(null, null, { hostname: 'dolandiricivar.com' }, katalog), 'dolandiricivar');
});

test('dil: önce sayfa dili, yoksa tarayıcı dili, çevirisi yoksa İngilizce', () => {
  const sayfa = (lang) => ({ documentElement: { lang } });
  assert.equal(dilSec(sayfa('tr'), { language: 'en-US' }), 'tr');
  assert.equal(dilSec(sayfa('ar'), { language: 'tr-TR' }), 'ar');
  assert.equal(dilSec(sayfa('pt-BR'), { language: 'tr-TR' }), 'pt');
  assert.equal(dilSec(sayfa('zh_Hans'), { language: 'tr-TR' }), 'zh');
  assert.equal(dilSec(sayfa('nl'), { language: 'tr-TR' }), 'en');
  assert.equal(dilSec(sayfa(''), { language: 'fr-FR' }), 'fr');
  assert.equal(dilSec(sayfa(''), { language: 'nl-NL' }), 'en');
  assert.equal(dilSec(sayfa('constructor'), {}), 'en');
  assert.equal(dilSec(null, null), 'en');
});

test('bütün diller aynı metinlere ve yer tutuculara sahip', () => {
  const diller = ['ar', 'de', 'en', 'es', 'fr', 'hi', 'ja', 'ko', 'pt', 'ru', 'tr', 'zh'];
  assert.deepEqual(Object.keys(METINLER).sort(), diller);
  const anahtarlar = Object.keys(METINLER.tr).sort();
  for (const dil of diller) {
    assert.deepEqual(Object.keys(METINLER[dil]).sort(), anahtarlar, `Eksik/fazla metin: ${dil}`);
    for (const a of anahtarlar) {
      const deger = METINLER[dil][a];
      assert.ok(deger.trim(), `Boş metin: ${dil}.${a}`);
      assert.equal(deger.split('{ad}').length, METINLER.tr[a].split('{ad}').length, `{ad} uyuşmuyor: ${dil}.${a}`);
    }
  }
});

test('katalogdaki her uygulamanın alt başlığı bütün dillerde var', () => {
  for (const u of katalog.uygulamalar) {
    assert.equal(altBaslikSec(u, 'tr'), u.altBaslik);
    assert.equal(uygulamaAdiSec(u, 'tr'), u.ad);
    assert.equal(uygulamaAdiSec(u, 'en'), u.kisaAd);
    for (const dil of Object.keys(METINLER).filter((d) => d !== 'tr')) {
      assert.ok(UYGULAMA_ALT_BASLIKLARI[u.id]?.[dil]?.trim(), `Alt başlık çevirisi eksik: ${u.id}.${dil}`);
    }
  }
  assert.equal(altBaslikSec({ id: 'yeni', altBaslik: 'Yeni uygulama' }, 'en'), 'Yeni uygulama');
  assert.equal(metinSec('ar'), METINLER.ar);
});

test('derlenmiş duyuru-bandi.js sözdizimi geçerli ve innerHTML ataması içermez', () => {
  const paket = readFileSync(join(dizin, 'duyuru-bandi.js'), 'utf8');
  assert.ok(paket.length > 3000);
  assert.equal(/\.innerHTML\s*=/.test(paket), false, 'XSS riski: innerHTML ataması kullanılmamalı');
  new vm.Script(paket);
  assert.ok(paket.includes(METINLER.ar.bantTest), 'duyuru-bandi.js eski: node derle.mjs çalıştır');
});
