// Saf DOM oluşturucu (XSS koruması için dış veride asla innerHTML kullanılmaz).
import {
  guvenliHttpsUrl,
  guvenliRenk,
  ikonUrlOlustur,
  playIndirmeUrl,
} from './veri.mjs';

function el(tag, sinif, metin) {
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

function durumEtiketi(durum) {
  if (durum === 'uretim') return "Google Play'de Yayında";
  if (durum === 'kapali_test') return 'Erken Erişim • Ücretsiz';
  return 'Çok Yakında Google Play’de';
}

function kisaDurumEtiketi(durum) {
  if (durum === 'uretim') return 'Yayında';
  if (durum === 'kapali_test') return 'Erken Erişim';
  return 'Yakında';
}

export function ustBantOlustur({ katalog, aktifUygulama, onAc, onKapat }) {
  const bant = el('div', 'bant');
  bant.setAttribute('role', 'region');
  bant.setAttribute('aria-label', 'Mobil uygulama duyurusu');

  const ic = el('div', 'bant-ic');
  const tetik = el('button', 'bant-tetik');
  tetik.type = 'button';
  tetik.addEventListener('click', onAc);

  const ikonUrl = ikonUrlOlustur(katalog, aktifUygulama.ikon);
  if (ikonUrl) {
    const img = el('img', 'bant-ikon');
    img.src = ikonUrl;
    img.alt = '';
    img.width = 24;
    img.height = 24;
    img.loading = 'eager';
    img.decoding = 'async';
    tetik.appendChild(img);
  }

  const rozet = el('span', 'bant-rozet');
  rozet.appendChild(el('span', 'bant-nokta'));
  const rozetMetin =
    aktifUygulama.durum === 'uretim'
      ? "GOOGLE PLAY'DE"
      : aktifUygulama.durum === 'kapali_test'
        ? 'ERKEN ERİŞİM'
        : 'MOBİL UYGULAMALAR';
  rozet.appendChild(document.createTextNode(rozetMetin));
  tetik.appendChild(rozet);

  const metin = el('span', 'bant-metin');
  const guclu = el('strong', '', aktifUygulama.kisaAd || aktifUygulama.ad);
  if (aktifUygulama.durum === 'taslak') {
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

  const cta = el('span', 'bant-cta');
  cta.appendChild(playUcgenSvg());
  cta.appendChild(document.createTextNode(aktifUygulama.durum === 'taslak' ? 'Uygulamaları Gör →' : 'Hemen İndir →'));
  tetik.appendChild(cta);

  const kapat = el('button', 'bant-kapat', '×');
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

function aksiyonKutusuOlustur({ katalog, secili, katildi, onGrubaTikla }) {
  const kutu = el('div', 'adim-kutu');
  const grupUrl = guvenliHttpsUrl(katalog?.grup?.url);
  const playUrl = playIndirmeUrl(secili);

  if (secili.durum === 'uretim' && playUrl) {
    kutu.appendChild(el('p', 'adim-aciklama', 'Uygulama Google Play Store’da herkese açık yayında. Tek tıkla hemen indirebilirsin.'));
    const btn = el('a', 'adim-btn birincil');
    btn.href = playUrl;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.appendChild(el('span', 'adim-no', '▶'));
    const y = el('div', 'adim-yazi');
    y.appendChild(el('strong', '', "Google Play'den Hemen İndir"));
    y.appendChild(el('span', '', `${secili.ad} • Ücretsiz`));
    btn.appendChild(y);
    btn.appendChild(el('span', 'adim-ok', '↗'));
    kutu.appendChild(btn);
    return kutu;
  }

  if (secili.durum === 'taslak') {
    kutu.appendChild(
      el(
        'p',
        'adim-aciklama',
        `${secili.kisaAd || secili.ad} mobil uygulaması son hazırlık aşamasında. Test grubumuza şimdiden katılırsan açıldığı anda ilk deneyen sen olursun — aşağıdaki diğer uygulamalarımızı ise hemen indirebilirsin.`
      )
    );
    if (grupUrl) {
      const btn = el('a', katildi ? 'adim-btn tamam' : 'adim-btn birincil');
      btn.href = grupUrl;
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
      btn.addEventListener('click', onGrubaTikla);
      btn.appendChild(el('span', 'adim-no', katildi ? '✓' : '1'));
      const y = el('div', 'adim-yazi');
      y.appendChild(el('strong', '', katildi ? 'Erken Erişim Grubuna Katıldın' : 'Pingel Erken Erişim Grubuna Katıl'));
      y.appendChild(el('span', '', 'Tek tıkla katıl — hem Belli Olur açılınca hem diğer uygulamalarımızda anında erişim'));
      btn.appendChild(y);
      btn.appendChild(el('span', 'adim-ok', '↗'));
      kutu.appendChild(btn);
    }
    return kutu;
  }

  // Kapalı test (2 adımlı akış)
  kutu.appendChild(
    el(
      'p',
      'adim-aciklama',
      'Google Play kapalı test kuralı gereği 2 hızlı adımda indir: önce test grubumuza tek tıkla katıl, ardından Play Store bağlantısına tıkla.'
    )
  );
  const liste = el('div', 'adim-liste');

  if (grupUrl) {
    const a1 = el('a', katildi ? 'adim-btn tamam' : 'adim-btn birincil');
    a1.href = grupUrl;
    a1.target = '_blank';
    a1.rel = 'noopener noreferrer';
    a1.addEventListener('click', onGrubaTikla);
    a1.appendChild(el('span', 'adim-no', katildi ? '✓' : '1'));
    const y1 = el('div', 'adim-yazi');
    y1.appendChild(el('strong', '', katildi ? 'Test Grubuna Katıldın (Grubu Gör)' : '1. Adım: Pingel Test Grubuna Katıl'));
    y1.appendChild(el('span', '', 'Açılan Google sayfasında "Gruba katıl" de — tüm uygulamalarımız anında açılır'));
    a1.appendChild(y1);
    a1.appendChild(el('span', 'adim-ok', '↗'));
    liste.appendChild(a1);
  }

  if (playUrl) {
    const a2 = el('a', katildi ? 'adim-btn birincil' : 'adim-btn');
    a2.href = playUrl;
    a2.target = '_blank';
    a2.rel = 'noopener noreferrer';
    a2.appendChild(el('span', 'adim-no', '2'));
    const y2 = el('div', 'adim-yazi');
    y2.appendChild(el('strong', '', "2. Adım: Google Play'den İndir"));
    y2.appendChild(el('span', '', 'Gruba katıldıktan sonra "Test kullanıcısı ol" deyip uygulamayı indir'));
    a2.appendChild(y2);
    a2.appendChild(el('span', 'adim-ok', '↗'));
    liste.appendChild(a2);
  }

  kutu.appendChild(liste);

  if (!katildi) {
    const satir = el('div', 'zaten-satir');
    const zaten = el('button', 'zaten-btn', 'Gruba daha önce katıldım');
    zaten.type = 'button';
    zaten.addEventListener('click', onGrubaTikla);
    satir.appendChild(zaten);
    kutu.appendChild(satir);
  }

  return kutu;
}

export function modalIcerikDoldur(modal, { katalog, secili, katildi, onKapat, onGrubaTikla, onUygulamaSec }) {
  modal.textContent = '';

  const ust = el('div', 'modal-ust');
  const r1 = guvenliRenk(secili.renk, '#4F46E5');
  const r2 = guvenliRenk(secili.renk2, '#7C3AED');
  ust.style.background = `linear-gradient(135deg, ${r1}, ${r2})`;

  const kapat = el('button', 'modal-kapat', '×');
  kapat.type = 'button';
  kapat.setAttribute('aria-label', 'Pencereyi kapat');
  kapat.addEventListener('click', onKapat);
  ust.appendChild(kapat);

  const ana = el('div', 'ana-kart');
  const anaIkonUrl = ikonUrlOlustur(katalog, secili.ikon);
  if (anaIkonUrl) {
    const img = el('img', 'ana-ikon');
    img.src = anaIkonUrl;
    img.alt = secili.ad;
    img.width = 68;
    img.height = 68;
    ana.appendChild(img);
  }
  const anaMetin = el('div');
  anaMetin.appendChild(el('span', 'ana-etiket', durumEtiketi(secili.durum)));
  const h2 = el('h2', 'ana-baslik', secili.ad);
  h2.id = 'pingel-modal-baslik';
  anaMetin.appendChild(h2);
  anaMetin.appendChild(el('p', 'ana-alt', secili.altBaslik || ''));
  ana.appendChild(anaMetin);
  ust.appendChild(ana);
  modal.appendChild(ust);

  const govde = el('div', 'modal-govde');
  govde.appendChild(aksiyonKutusuOlustur({ katalog, secili, katildi, onGrubaTikla }));

  const digerleri = (katalog.uygulamalar || []).filter((u) => u.id !== secili.id);
  if (digerleri.length > 0) {
    const baslikSatir = el('div', 'diger-baslik-satir');
    baslikSatir.appendChild(el('h3', 'diger-baslik', 'Diğer Uygulamalarımız'));
    baslikSatir.appendChild(el('span', 'diger-ipucu', 'Tek grup üyeliği hepsini açar'));
    govde.appendChild(baslikSatir);

    const izgara = el('div', 'diger-izgara');
    for (const u of digerleri) {
      const dogrudanAc = u.durum === 'uretim' || (u.durum === 'kapali_test' && katildi);
      const hedefUrl = dogrudanAc ? playIndirmeUrl(u) : null;
      const kart = hedefUrl ? el('a', 'mini-kart') : el('button', 'mini-kart');

      if (hedefUrl) {
        kart.href = hedefUrl;
        kart.target = '_blank';
        kart.rel = 'noopener noreferrer';
      } else {
        kart.type = 'button';
        kart.addEventListener('click', () => onUygulamaSec(u));
      }

      const uIkon = ikonUrlOlustur(katalog, u.ikon);
      if (uIkon) {
        const img = el('img', 'mini-ikon');
        img.src = uIkon;
        img.alt = '';
        img.width = 42;
        img.height = 42;
        img.loading = 'lazy';
        kart.appendChild(img);
      }

      const bilgi = el('div', 'mini-bilgi');
      const ustSatir = el('div', 'mini-ust');
      ustSatir.appendChild(el('span', 'mini-ad', u.kisaAd || u.ad));
      const durumSinif = ['uretim', 'kapali_test', 'taslak'].includes(u.durum) ? u.durum : 'taslak';
      ustSatir.appendChild(el('span', `mini-durum ${durumSinif}`, kisaDurumEtiketi(u.durum)));
      bilgi.appendChild(ustSatir);
      bilgi.appendChild(el('p', 'mini-alt', u.altBaslik || ''));
      kart.appendChild(bilgi);
      izgara.appendChild(kart);
    }
    govde.appendChild(izgara);
  }

  modal.appendChild(govde);
}
