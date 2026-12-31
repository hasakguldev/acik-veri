// Pingel ortak uygulama duyuru bandı giriş noktası.
import {
  duyuruKapaliMi,
  duyuruKapatildiKaydet,
  grubaKatildiKaydet,
  grubaKatildiMi,
  guncelKatalogYukle,
  guvenliRenk,
  siteKimliginiBul,
  yerelUygulamaIciMi,
} from './veri.mjs';
import { dilSec, dilYonu } from './ceviri.mjs';
import { bantStilOlustur } from './stil-bant.mjs';
import { modalStilOlustur } from './stil-modal.mjs';
import { ustBantOlustur } from './bant.mjs';
import { modalIcerikDoldur } from './arayuz.mjs';

export function baslat(varsayilanKatalog) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__pingelUygulamaBandi) return;
  if (yerelUygulamaIciMi(window)) return;
  window.__pingelUygulamaBandi = true;

  const betik = document.currentScript || document.querySelector('script[data-uygulama]');

  const kur = async () => {
    const katalog = await guncelKatalogYukle(varsayilanKatalog);
    const siteId = siteKimliginiBul(betik, document, window.location, katalog) || katalog.uygulamalar[0]?.id;
    if (!siteId) return;
    const bantKapali = duyuruKapaliMi(siteId);

    const pingelVitrin = {
      id: 'pingel',
      kisaAd: 'Pingel',
      durum: 'vitrin',
      renk: '#8A2236',
      renk2: '#2563EB',
      ikon: 'uygulamalar/ikonlar/pingel.png',
    };
    const aktifUygulama =
      siteId === 'pingel'
        ? pingelVitrin
        : katalog.uygulamalar.find((u) => u.id === siteId) || katalog.uygulamalar[0];
    if (!aktifUygulama) return;

    const host = document.createElement('div');
    host.id = 'pingel-uygulama-bandi';
    const shadow = host.attachShadow({ mode: 'open' });

    const r1 = guvenliRenk(aktifUygulama.renk, '#4F46E5');
    const r2 = guvenliRenk(aktifUygulama.renk2, '#7C3AED');
    const stil = document.createElement('style');
    stil.textContent = bantStilOlustur(r1, r2) + '\n' + modalStilOlustur();
    shadow.appendChild(stil);

    let secili = aktifUygulama;
    let katildi = grubaKatildiMi();
    let dil = dilSec();

    const kaplama = document.createElement('div');
    kaplama.className = 'kaplama';
    kaplama.hidden = true;
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'pingel-modal-baslik');
    kaplama.appendChild(modal);

    let sonTetik = null;

    const modalCiz = () => {
      kaplama.lang = dil;
      kaplama.dir = dilYonu(dil);
      modalIcerikDoldur(modal, {
        katalog,
        secili,
        katildi,
        dil,
        onKapat: modalKapat,
        onGrubaTikla: () => {
          grubaKatildiKaydet();
          katildi = true;
          modalCiz();
        },
        onUygulamaSec: (u) => {
          secili = u;
          modalCiz();
          modal.scrollTop = 0;
        },
      });
    };

    const modalAc = (hedefId) => {
      const bulunan = hedefId ? katalog.uygulamalar.find((u) => u.id === hedefId) : null;
      secili = bulunan || aktifUygulama;
      katildi = grubaKatildiMi();
      modalCiz();
      kaplama.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      const kapatBtn = modal.querySelector('.modal-kapat');
      if (kapatBtn) kapatBtn.focus();
    };

    window.pingelUygulamaAc = (hedefId) => modalAc(hedefId);
    document.addEventListener('click', (e) => {
      const bag = e.target?.closest?.('[data-pingel-ac]');
      if (!bag) return;
      const id = bag.getAttribute('data-pingel-ac');
      if (!id) return;
      e.preventDefault();
      const acikDiyalog = document.querySelector('dialog[open]');
      if (acikDiyalog && typeof acikDiyalog.close === 'function') acikDiyalog.close();
      modalAc(id);
    });

    const modalKapat = () => {
      kaplama.hidden = true;
      document.documentElement.style.overflow = '';
      if (sonTetik) sonTetik.focus();
    };

    kaplama.addEventListener('click', (e) => {
      if (e.target === kaplama) modalKapat();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !kaplama.hidden) modalKapat();
    });

    const yukseklikGuncelle = () => {
      const h = bant.isConnected && !bant.hidden ? Math.ceil(bant.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty('--pingel-bant-yukseklik', `${h}px`);
    };

    let bant = null;
    const bantCiz = () => {
      const eski = bant;
      const yeni = ustBantOlustur({
        katalog,
        aktifUygulama,
        dil,
        onAc: () => modalAc(),
        onKapat: () => {
          duyuruKapatildiKaydet(siteId);
          bant.hidden = true;
          yukseklikGuncelle();
        },
      });
      bant = yeni.bant;
      sonTetik = yeni.tetik;
      bant.hidden = eski ? eski.hidden : bantKapali;
      if (eski) eski.replaceWith(bant);
      else shadow.appendChild(bant);
    };
    bantCiz();
    shadow.appendChild(kaplama);

    // Dilini sayfa açıkken değiştiren siteler (UnitVerse, Bebistan) için.
    new MutationObserver(() => {
      const yeniDil = dilSec();
      if (yeniDil === dil) return;
      dil = yeniDil;
      bantCiz();
      yukseklikGuncelle();
      if (!kaplama.hidden) modalCiz();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    const ekle = () => {
      if (document.body) {
        document.body.prepend(host);
        yukseklikGuncelle();
        window.addEventListener('resize', yukseklikGuncelle);
      }
    };

    if (document.body) ekle();
    else document.addEventListener('DOMContentLoaded', ekle, { once: true });
  };

  kur();
}
