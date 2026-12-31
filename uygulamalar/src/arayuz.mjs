// Modal ve çapraz tanıtım DOM oluşturucusu (XSS güvenli, saf createElement/textContent).
import {
  guvenliHttpsUrl,
  guvenliRenk,
  ikonUrlOlustur,
  playIndirmeUrl,
} from './veri.mjs';
import { adYerlestir, altBaslikSec, metinSec, uygulamaAdiSec } from './ceviri.mjs';

function el(tag, sinif, metin) {
  const n = document.createElement(tag);
  if (sinif) n.className = sinif;
  if (metin !== undefined) n.textContent = metin;
  return n;
}

function durumEtiketi(durum, m) {
  if (durum === 'vitrin') return m.etiketVitrin;
  if (durum === 'uretim') return m.etiketUretim;
  if (durum === 'kapali_test') return m.etiketTest;
  return m.etiketTaslak;
}

function kisaDurumEtiketi(durum, m) {
  if (durum === 'uretim') return m.kisaUretim;
  if (durum === 'kapali_test') return m.kisaTest;
  return m.kisaTaslak;
}

function aksiyonKutusuOlustur({ katalog, secili, katildi, dil, onGrubaTikla }) {
  const m = metinSec(dil);
  const kisaAd = secili.kisaAd || secili.ad;
  const kutu = el('div', 'adim-kutu');
  const grupUrl = guvenliHttpsUrl(katalog?.grup?.url);
  const playUrl = playIndirmeUrl(secili);

  if (secili.durum === 'uretim' && playUrl) {
    kutu.appendChild(el('p', 'adim-aciklama', m.uretimAciklama));
    const btn = el('a', 'adim-btn birincil');
    btn.href = playUrl;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.appendChild(el('span', 'adim-no', '▶'));
    const y = el('div', 'adim-yazi');
    y.appendChild(el('strong', '', m.uretimBaslik));
    y.appendChild(el('span', '', adYerlestir(m.uretimAlt, uygulamaAdiSec(secili, dil))));
    btn.appendChild(y);
    btn.appendChild(el('span', 'adim-ok', '↗'));
    kutu.appendChild(btn);
    return kutu;
  }

  if (secili.durum === 'vitrin') {
    kutu.appendChild(
      el(
        'p',
        'adim-aciklama',
        m.vitrinAciklama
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
      y.appendChild(el('strong', '', katildi ? m.vitrinKatildi : m.adim1));
      y.appendChild(el('span', '', m.vitrinGrupAlt));
      btn.appendChild(y);
      btn.appendChild(el('span', 'adim-ok', '↗'));
      kutu.appendChild(btn);
    }
    if (!katildi) {
      const satir = el('div', 'zaten-satir');
      const zaten = el('button', 'zaten-btn', m.zatenKatildim);
      zaten.type = 'button';
      zaten.addEventListener('click', onGrubaTikla);
      satir.appendChild(zaten);
      kutu.appendChild(satir);
    }
    return kutu;
  }

  if (secili.durum === 'taslak') {
    kutu.appendChild(
      el(
        'p',
        'adim-aciklama',
        adYerlestir(m.taslakAciklama, kisaAd)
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
      y.appendChild(el('strong', '', katildi ? m.taslakKatildi : m.taslakKatil));
      y.appendChild(el('span', '', adYerlestir(m.taslakGrupAlt, kisaAd)));
      btn.appendChild(y);
      btn.appendChild(el('span', 'adim-ok', '↗'));
      kutu.appendChild(btn);
    }
    return kutu;
  }

  kutu.appendChild(
    el(
      'p',
      'adim-aciklama',
      m.testAciklama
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
    y1.appendChild(el('strong', '', katildi ? m.testKatildi : m.adim1));
    y1.appendChild(el('span', '', m.adim1Alt));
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
    y2.appendChild(el('strong', '', m.adim2));
    y2.appendChild(el('span', '', m.adim2Alt));
    a2.appendChild(y2);
    a2.appendChild(el('span', 'adim-ok', '↗'));
    liste.appendChild(a2);
  }

  kutu.appendChild(liste);

  if (!katildi) {
    const satir = el('div', 'zaten-satir');
    const zaten = el('button', 'zaten-btn', m.zatenKatildim);
    zaten.type = 'button';
    zaten.addEventListener('click', onGrubaTikla);
    satir.appendChild(zaten);
    kutu.appendChild(satir);
  }

  return kutu;
}

export function modalIcerikDoldur(modal, { katalog, secili, katildi, dil, onKapat, onGrubaTikla, onUygulamaSec }) {
  const m = metinSec(dil);
  modal.textContent = '';

  const ust = el('div', 'modal-ust');
  const r1 = guvenliRenk(secili.renk, '#4F46E5');
  const r2 = guvenliRenk(secili.renk2, '#7C3AED');
  ust.style.background = `linear-gradient(135deg, ${r1}, ${r2})`;

  const kapat = el('button', 'modal-kapat', '×');
  kapat.type = 'button';
  kapat.setAttribute('aria-label', m.pencereKapat);
  kapat.addEventListener('click', onKapat);
  ust.appendChild(kapat);

  const ana = el('div', 'ana-kart');
  const anaIkonUrl = ikonUrlOlustur(katalog, secili.ikon);
  if (anaIkonUrl) {
    const img = el('img', 'ana-ikon');
    img.src = anaIkonUrl;
    img.alt = uygulamaAdiSec(secili, dil);
    img.width = 68;
    img.height = 68;
    ana.appendChild(img);
  }
  const anaMetin = el('div');
  anaMetin.appendChild(el('span', 'ana-etiket', durumEtiketi(secili.durum, m)));
  const h2 = el('h2', 'ana-baslik');
  h2.appendChild(el('bdi', '', uygulamaAdiSec(secili, dil)));
  h2.id = 'pingel-modal-baslik';
  anaMetin.appendChild(h2);
  anaMetin.appendChild(el('p', 'ana-alt', altBaslikSec(secili, dil)));
  ana.appendChild(anaMetin);
  ust.appendChild(ana);
  modal.appendChild(ust);

  const govde = el('div', 'modal-govde');
  govde.appendChild(aksiyonKutusuOlustur({ katalog, secili, katildi, dil, onGrubaTikla }));

  const digerleri = (katalog.uygulamalar || []).filter((u) => u.id !== secili.id);
  if (digerleri.length > 0) {
    const baslikSatir = el('div', 'diger-baslik-satir');
    baslikSatir.appendChild(
      el('h3', 'diger-baslik', secili.durum === 'vitrin' ? m.tumUygulamalar : m.digerUygulamalar)
    );
    baslikSatir.appendChild(el('span', 'diger-ipucu', m.tekGrup));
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
      ustSatir.appendChild(el('bdi', 'mini-ad', u.kisaAd || u.ad));
      const durumSinif = ['uretim', 'kapali_test', 'taslak'].includes(u.durum) ? u.durum : 'taslak';
      ustSatir.appendChild(el('span', `mini-durum ${durumSinif}`, kisaDurumEtiketi(u.durum, m)));
      bilgi.appendChild(ustSatir);
      bilgi.appendChild(el('p', 'mini-alt', altBaslikSec(u, dil)));
      kart.appendChild(bilgi);
      izgara.appendChild(kart);
    }
    govde.appendChild(izgara);
  }

  modal.appendChild(govde);
}
