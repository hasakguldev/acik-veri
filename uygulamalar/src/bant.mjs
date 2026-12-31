// Üst duyuru bandı DOM bileşeni (XSS güvenli, saf createElement/textContent).
import { ikonUrlOlustur } from './veri.mjs';
import { dilYonu, metinSec } from './ceviri.mjs';

function bantEl(tag, sinif, metin) {
  const n = document.createElement(tag);
  if (sinif) n.className = sinif;
  if (metin !== undefined) n.textContent = metin;
  return n;
}

function playUcgenSvg() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '13');
  svg.setAttribute('height', '13');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(ns, 'path');
  p.setAttribute('fill', 'currentColor');
  p.setAttribute('d', 'M3.6 2.3a1.5 1.5 0 0 0-.6 1.2v17a1.5 1.5 0 0 0 .6 1.2l9.7-9.7L3.6 2.3zm11.2 11.2-2.2 2.2 4.1 2.4 2.8-1.6a1.5 1.5 0 0 0 0-2.6l-4.7-2.7zM16.7 5.9l-4.1 2.4 2.2 2.2 4.7-2.7-2.8-1.9z');
  svg.appendChild(p);
  return svg;
}

// "{ad}" yer tutucusunu kalın yazılmış uygulama adıyla değiştirir.
function adliMetin(hedef, kalip, ad) {
  const [once, sonra = ''] = kalip.split('{ad}');
  hedef.appendChild(document.createTextNode(once));
  const guclu = bantEl('strong', '', ad);
  guclu.dir = 'auto';
  hedef.appendChild(guclu);
  hedef.appendChild(document.createTextNode(sonra));
}

const BANT_METIN_ANAHTARLARI = {
  vitrin: ['rozetVitrin', 'bantVitrin', 'ctaGor'],
  uretim: ['rozetUretim', 'bantUretim', 'ctaIndir'],
  kapali_test: ['rozetTest', 'bantTest', 'ctaIndir'],
  taslak: ['rozetTaslak', 'bantTaslak', 'ctaGor'],
};

export function ustBantOlustur({ katalog, aktifUygulama, dil, onAc, onKapat }) {
  const m = metinSec(dil);
  const [rozetA, metinA, ctaA] = BANT_METIN_ANAHTARLARI[aktifUygulama.durum] || BANT_METIN_ANAHTARLARI.taslak;
  const bant = bantEl('div', 'bant');
  bant.lang = dil;
  bant.dir = dilYonu(dil);
  bant.setAttribute('role', 'region');
  bant.setAttribute('aria-label', m.bolge);

  const ic = bantEl('div', 'bant-ic');
  const tetik = bantEl('button', 'bant-tetik');
  tetik.type = 'button';
  tetik.addEventListener('click', onAc);

  const ikonUrl = ikonUrlOlustur(katalog, aktifUygulama.ikon);
  if (ikonUrl) {
    const img = bantEl('img', 'bant-ikon');
    img.src = ikonUrl;
    img.alt = '';
    img.width = 24;
    img.height = 24;
    img.loading = 'eager';
    img.decoding = 'async';
    tetik.appendChild(img);
  }

  const rozet = bantEl('span', 'bant-rozet');
  rozet.appendChild(bantEl('span', 'bant-nokta'));
  rozet.appendChild(document.createTextNode(m[rozetA]));
  tetik.appendChild(rozet);

  const metin = bantEl('span', 'bant-metin');
  adliMetin(metin, m[metinA], aktifUygulama.kisaAd || aktifUygulama.ad);
  tetik.appendChild(metin);

  const cta = bantEl('span', 'bant-cta');
  cta.appendChild(playUcgenSvg());
  cta.appendChild(document.createTextNode(m[ctaA]));
  tetik.appendChild(cta);

  const kapat = bantEl('button', 'bant-kapat', '×');
  kapat.type = 'button';
  kapat.setAttribute('aria-label', m.bantKapat);
  kapat.addEventListener('click', (e) => {
    e.stopPropagation();
    onKapat();
  });

  ic.appendChild(tetik);
  bant.appendChild(ic);
  bant.appendChild(kapat);
  return { bant, tetik };
}
