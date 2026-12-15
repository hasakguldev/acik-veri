// Üst duyuru bandı DOM bileşeni (XSS güvenli, saf createElement/textContent).
import { ikonUrlOlustur } from './veri.mjs';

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

export function ustBantOlustur({ katalog, aktifUygulama, onAc, onKapat }) {
  const bant = bantEl('div', 'bant');
  bant.setAttribute('role', 'region');
  bant.setAttribute('aria-label', 'Mobil uygulama duyurusu');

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
  const rozetMetin =
    aktifUygulama.durum === 'vitrin'
      ? 'ANDROID UYGULAMALARI'
      : aktifUygulama.durum === 'uretim'
        ? "GOOGLE PLAY'DE"
        : aktifUygulama.durum === 'kapali_test'
          ? 'ERKEN ERİŞİM'
          : 'MOBİL UYGULAMALAR';
  rozet.appendChild(document.createTextNode(rozetMetin));
  tetik.appendChild(rozet);

  const metin = bantEl('span', 'bant-metin');
  const guclu = bantEl('strong', '', aktifUygulama.kisaAd || aktifUygulama.ad);
  if (aktifUygulama.durum === 'vitrin') {
    metin.appendChild(guclu);
    metin.appendChild(document.createTextNode(' Android uygulamaları yayında! Erken erişimle hemen dene'));
  } else if (aktifUygulama.durum === 'taslak') {
    metin.appendChild(document.createTextNode('Android uygulamalarımız yayında! '));
    metin.appendChild(guclu);
    metin.appendChild(document.createTextNode(' çok yakında — diğerlerini hemen dene'));
  } else if (aktifUygulama.durum === 'uretim') {
    metin.appendChild(guclu);
    metin.appendChild(document.createTextNode(' Android uygulaması Google Play’de!'));
  } else {
    metin.appendChild(guclu);
    metin.appendChild(document.createTextNode(' Android uygulaması çıktı! Erken erişimle hemen indir'));
  }
  tetik.appendChild(metin);

  const cta = bantEl('span', 'bant-cta');
  cta.appendChild(playUcgenSvg());
  cta.appendChild(
    document.createTextNode(
      aktifUygulama.durum === 'taslak' || aktifUygulama.durum === 'vitrin' ? 'Uygulamaları Gör →' : 'Hemen İndir →'
    )
  );
  tetik.appendChild(cta);

  const kapat = bantEl('button', 'bant-kapat', '×');
  kapat.type = 'button';
  kapat.setAttribute('aria-label', 'Uygulama duyurusunu kapat');
  kapat.addEventListener('click', (e) => {
    e.stopPropagation();
    onKapat();
  });

  ic.appendChild(tetik);
  bant.appendChild(ic);
  bant.appendChild(kapat);
  return { bant, tetik };
}
