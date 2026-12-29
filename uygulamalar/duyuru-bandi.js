/* Pingel Ortak Uygulama Duyuru Bandı — Otomatik üretilmiştir (derle.mjs). Elle düzenlemeyin. */

(function () {

  'use strict';

  const VARSAYILAN_KATALOG = {"surum":"1.0.0","guncelleme":"2026-12-29","cdnKok":"https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main","yedekKok":"https://raw.githubusercontent.com/hasakguldev/acik-veri/main","grup":{"ad":"Pingel Erken Erişim","eposta":"pingel-test@googlegroups.com","url":"https://groups.google.com/g/pingel-test"},"uygulamalar":[{"id":"imposterspy","ad":"Imposter Spy: Party Game","kisaAd":"Imposter Spy","altBaslik":"Arkadaşlarla tek telefondan oynanan gizli casus parti oyunu","paket":"com.hasakgul.imposterspy","durum":"uretim","webUrl":"https://play.google.com/store/apps/details?id=com.hasakgul.imposterspy","alanAdlari":[],"renk":"#7E22CE","renk2":"#DB2777","ikon":"uygulamalar/ikonlar/imposterspy.png"},{"id":"belliolmaz","ad":"Belli Olmaz: Zekâ Oyunları","kisaAd":"Belli Olmaz","altBaslik":"Refleks, hafıza ve zekâ oyunları artık telefonunda","paket":"com.pingel.belliolmaz","durum":"kapali_test","webUrl":"https://belliolmaz.com","alanAdlari":["belliolmaz.com","www.belliolmaz.com","belliolmaz.web.app"],"renk":"#E0115F","renk2":"#7C3AED","ikon":"uygulamalar/ikonlar/belliolmaz.png"},{"id":"bebistan","ad":"Bebistan: Bebek Gelişim & AI","kisaAd":"Bebistan","altBaslik":"Boy-kilo persentil, uyku-beslenme günlüğü ve aşı takibi","paket":"com.Hasakguldev.bebistan","durum":"kapali_test","webUrl":"https://bebistan.web.app","alanAdlari":["bebistan.web.app","bebistanapp.web.app","bebistan.com","www.bebistan.com"],"renk":"#7C3AED","renk2":"#EC4899","ikon":"uygulamalar/ikonlar/bebistan.png"},{"id":"dolandiricivar","ad":"Dolandırıcı Var mı? Kontrol","kisaAd":"Dolandırıcı Var mı?","altBaslik":"Şüpheli link, telefon ve IBAN'ı saniyeler içinde kontrol et","paket":"com.pingel.dolandiricivar","durum":"kapali_test","webUrl":"https://dolandiricivar.com","alanAdlari":["dolandiricivar.com","www.dolandiricivar.com"],"renk":"#1D4ED8","renk2":"#0F766E","ikon":"uygulamalar/ikonlar/dolandiricivar.png"},{"id":"enakillitercih","ad":"En Akıllı Tercih: YKS Tercih","kisaAd":"En Akıllı Tercih","altBaslik":"YKS tercih robotu, güncel taban puanları ve meslek testi","paket":"com.pingel.enakillitercih","durum":"kapali_test","webUrl":"https://enakillitercih.com.tr","alanAdlari":["enakillitercih.com.tr","www.enakillitercih.com.tr","enakillitercih.web.app"],"renk":"#4F46E5","renk2":"#0EA5E9","ikon":"uygulamalar/ikonlar/enakillitercih.png"},{"id":"unitverse","ad":"UnitVerse Pro: Birim & Araçlar","kisaAd":"UnitVerse Pro","altBaslik":"Profesyonel birim dönüştürücü ve akıllı hesaplama araçları","paket":"com.hasakgul.unitverse","durum":"kapali_test","webUrl":"https://smartunitconvertorpro.web.app","alanAdlari":["smartunitconvertorpro.web.app","smartunitconvertorpro.firebaseapp.com"],"renk":"#4338CA","renk2":"#06B6D4","ikon":"uygulamalar/ikonlar/unitverse.png"},{"id":"belliolur","ad":"Belli Olur: Hesaplama Araçları","kisaAd":"Belli Olur","altBaslik":"270+ ücretsiz hesaplama aracı ve ofis aleti tek uygulamada","paket":"com.pingel.belliolur","durum":"kapali_test","webUrl":"https://belliolur.com","alanAdlari":["belliolur.com","www.belliolur.com","sitematik.web.app"],"renk":"#0097A7","renk2":"#2563EB","ikon":"uygulamalar/ikonlar/belliolur.png"},{"id":"niyaz","ad":"Niyaz: Dua İste, Hatim Yap","kisaAd":"Niyaz","altBaslik":"Dua iste, birlikte hatim yap; dualar ve tesbih de içinde","paket":"com.pingel.niyaz","durum":"kapali_test","webUrl":"https://niyaz.org","alanAdlari":["niyaz.org","www.niyaz.org"],"renk":"#1D3FA3","renk2":"#0F766E","ikon":"uygulamalar/ikonlar/niyaz.png"},{"id":"testmakerpro","ad":"TestMakerPro: Optik Okuyucu","kisaAd":"TestMakerPro","altBaslik":"Test hazırla, optik formu telefonunun kamerasıyla oku","paket":"com.pingel.testmakerpro","durum":"kapali_test","webUrl":"https://testmakerpro.com","alanAdlari":["testmakerpro.com","www.testmakerpro.com"],"renk":"#1C2E54","renk2":"#B45309","ikon":"uygulamalar/ikonlar/testmakerpro.png"},{"id":"essah","ad":"Essah: Bilgi Yarışması","kisaAd":"Essah","altBaslik":"Telefonundan PIN ile katıldığın canlı bilgi yarışması","paket":"com.pingel.essah","durum":"kapali_test","webUrl":"https://essah.app","alanAdlari":["essah.app"],"renk":"#12307B","renk2":"#6D28D9","ikon":"uygulamalar/ikonlar/essah.png"},{"id":"okulza","ad":"Okulza: Öğretmen ve Veli","kisaAd":"Okulza","altBaslik":"Yoklama, duyuru, sınav ve veli iletişimi; okulun cebinde","paket":"com.pingel.okulza","durum":"kapali_test","webUrl":"https://okulza.com","alanAdlari":["okulza.com","www.okulza.com"],"renk":"#4830A8","renk2":"#7C3AED","ikon":"uygulamalar/ikonlar/okulza.png"},{"id":"sivis","ad":"Sivis: Tek Sahne, Tek Ses","kisaAd":"Sivis","altBaslik":"Bütün dünyanın aynı anda tek bir sözü gördüğü sahne","paket":"com.pingel.sivis","durum":"kapali_test","webUrl":"https://sivis.app","alanAdlari":["sivis.app","www.sivis.app"],"renk":"#004860","renk2":"#0F766E","ikon":"uygulamalar/ikonlar/sivis.png"},{"id":"masippos","ad":"Masip POS: Restoran Adisyon","kisaAd":"Masip POS","altBaslik":"Restoran ve kafeler için adisyon, masa ve mutfak ekranı","paket":"com.pingel.masip","durum":"kapali_test","webUrl":"https://masippos.com","alanAdlari":["masippos.com","www.masippos.com"],"renk":"#C2410C","renk2":"#312E81","ikon":"uygulamalar/ikonlar/masippos.png"}]};

// Merkezi uygulama kataloğu yükleyicisi, güvenlik doğrulayıcıları ve durum yardımcıları.

const ONBELLEK_ANAHTAR = 'pingel.uygulama_katalog.v1';
const KATILIM_ANAHTAR = 'pingel.test_grubu_katildi.v1';
const KAPATMA_ANAHTAR = 'pingel.duyuru_kapali_ts.v1';
const ONBELLEK_SURESI_MS = 60 * 60 * 1000; // 1 saat (durum değişiklikleri hızla yansısın)
const KAPATMA_SURESI_MS = 24 * 60 * 60 * 1000; // 24 saat

// Security: Yalnızca güvenli https:// adreslerine izin ver (javascript: / data: XSS koruması).
function guvenliHttpsUrl(deger) {
  if (typeof deger !== 'string' || !deger.trim()) return null;
  try {
    const u = new URL(deger.trim());
    if (u.protocol !== 'https:') return null;
    return u.toString();
  } catch {
    return null;
  }
}

// Security: Geçerli Android paket adı denetimi (URL enjeksiyonunu önler).
function gecerliPaketAdi(paket) {
  return typeof paket === 'string' && /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/.test(paket);
}

// Security: Renk değerinin yalnızca güvenli hex kodu olmasını doğrula.
function guvenliRenk(renk, varsayilan) {
  return typeof renk === 'string' && /^#[0-9a-fA-F]{6}$/.test(renk) ? renk : varsayilan;
}

function playIndirmeUrl(uygulama) {
  if (!uygulama || !gecerliPaketAdi(uygulama.paket)) return null;
  if (uygulama.durum === 'uretim') {
    return `https://play.google.com/store/apps/details?id=${encodeURIComponent(uygulama.paket)}`;
  }
  if (uygulama.durum === 'kapali_test') {
    return `https://play.google.com/apps/testing/${encodeURIComponent(uygulama.paket)}`;
  }
  return null;
}

function ikonUrlOlustur(katalog, yol) {
  if (typeof yol !== 'string' || !yol) return null;
  if (/^https:\/\//.test(yol)) return guvenliHttpsUrl(yol);
  const kok = guvenliHttpsUrl(katalog?.cdnKok) || 'https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main';
  const temiz = yol.replace(/^\/+/, '');
  if (temiz.includes('..')) return null;
  return guvenliHttpsUrl(`${kok.replace(/\/+$/, '')}/${temiz}`);
}

function yerelUygulamaIciMi(win = globalThis) {
  try {
    if (win.Capacitor && typeof win.Capacitor.isNativePlatform === 'function' && win.Capacitor.isNativePlatform()) {
      return true;
    }
    const ua = String(win.navigator?.userAgent || '');
    if (/; wv\)/i.test(ua) && /Android/i.test(ua)) return true;
    const arama = String(win.location?.search || '');
    if (/[?&]uygulama_ici=1(?:&|$)/.test(arama)) return true;
  } catch {
    // Sessiz geç
  }
  return false;
}

function depoOku(anahtar, depo = globalThis.localStorage) {
  try {
    return depo?.getItem(anahtar) ?? null;
  } catch {
    return null;
  }
}

function depoYaz(anahtar, deger, depo = globalThis.localStorage) {
  try {
    depo?.setItem(anahtar, String(deger));
  } catch {
    // Gizli mod / kota hatası sessizce geçilir
  }
}

function duyuruKapaliMi(siteId, simdi = Date.now(), depo = globalThis.localStorage) {
  const ham = depoOku(`${KAPATMA_ANAHTAR}.${siteId}`, depo);
  if (!ham) return false;
  const ts = Number(ham);
  return Number.isFinite(ts) && simdi - ts < KAPATMA_SURESI_MS;
}

function duyuruKapatildiKaydet(siteId, simdi = Date.now(), depo = globalThis.localStorage) {
  depoYaz(`${KAPATMA_ANAHTAR}.${siteId}`, String(simdi), depo);
}

function grubaKatildiMi(depo = globalThis.localStorage) {
  return depoOku(KATILIM_ANAHTAR, depo) === '1';
}

function grubaKatildiKaydet(depo = globalThis.localStorage) {
  depoYaz(KATILIM_ANAHTAR, '1', depo);
}

function siteKimliginiBul(betikEtiketi, doc = globalThis.document, loc = globalThis.location, katalog = null) {
  const veriAttr = betikEtiketi?.getAttribute?.('data-uygulama')?.trim();
  if (veriAttr) return veriAttr;
  const htmlAttr = doc?.documentElement?.getAttribute?.('data-site')?.trim();
  if (htmlAttr) return htmlAttr;
  const host = String(loc?.hostname || '').toLowerCase();
  const liste = katalog?.uygulamalar || [];
  for (const u of liste) {
    if (Array.isArray(u.alanAdlari) && u.alanAdlari.some((a) => a.toLowerCase() === host)) {
      return u.id;
    }
  }
  return null;
}

function katalogGecerliMi(veri) {
  return Boolean(
    veri &&
    typeof veri === 'object' &&
    veri.grup &&
    guvenliHttpsUrl(veri.grup.url) &&
    Array.isArray(veri.uygulamalar) &&
    veri.uygulamalar.length > 0
  );
}

async function guncelKatalogYukle(varsayilanKatalog, fetchFn = globalThis.fetch, depo = globalThis.localStorage) {
  try {
    const kayitli = depoOku(ONBELLEK_ANAHTAR, depo);
    if (kayitli) {
      const { ts, veri } = JSON.parse(kayitli);
      if (Date.now() - Number(ts) < ONBELLEK_SURESI_MS && katalogGecerliMi(veri)) {
        return veri;
      }
    }
  } catch {
    // Bozuk önbelleği yoksay
  }

  if (typeof fetchFn !== 'function') return varsayilanKatalog;

  const kaynaklar = [
    `${varsayilanKatalog.cdnKok}/uygulamalar/katalog.json`,
    `${varsayilanKatalog.yedekKok}/uygulamalar/katalog.json`,
  ].filter(guvenliHttpsUrl);

  for (const url of kaynaklar) {
    try {
      const yanit = await fetchFn(url, { cache: 'no-cache' });
      if (!yanit.ok) continue;
      const veri = await yanit.json();
      if (katalogGecerliMi(veri)) {
        depoYaz(ONBELLEK_ANAHTAR, JSON.stringify({ ts: Date.now(), veri }), depo);
        return veri;
      }
    } catch {
      // Bir sonraki yedek kaynağa geç
    }
  }

  return varsayilanKatalog;
}

// Shadow DOM içi üst duyuru bandı stilleri ve animasyonları.

function bantStilOlustur(renk1, renk2) {
  return `
:host {
  all: initial;
  display: block;
  width: 100%;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  color: #0f172a;
  --p1: ${renk1};
  --p2: ${renk2};
  --bg: #ffffff;
  --surface: #f8fafc;
  --border: #e2e8f0;
  --text: #0f172a;
  --muted: #475569;
  --ok: #15803d;
  --ok-bg: #dcfce7;
  --ok-border: #86efac;
  --warn: #b45309;
  --warn-bg: #fef3c7;
}
*, *::before, *::after { box-sizing: border-box; }

.bant[hidden] { display: none; }
.bant {
  position: relative;
  z-index: 2147483000;
  width: 100%;
  background: linear-gradient(100deg, var(--p1) 0%, var(--p2) 55%, var(--p1) 100%);
  background-size: 200% 200%;
  animation: pBantAkis 9s ease infinite;
  color: #ffffff;
  box-shadow: 0 3px 14px rgba(15, 23, 42, 0.22);
  overflow: hidden;
}
.bant::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%);
  transform: translateX(-100%);
  animation: pParilti 5.5s ease-in-out infinite;
  pointer-events: none;
}
.bant-ic {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 9px 44px 9px 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}
.bant-tetik {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  flex-wrap: wrap;
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 10px;
  text-align: center;
  line-height: 1.3;
}
.bant-tetik:focus-visible { outline: 2px solid #ffffff; outline-offset: 2px; }
.bant-ikon {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  object-fit: cover;
  background: #ffffff;
  box-shadow: 0 1px 4px rgba(0,0,0,0.28);
  flex-shrink: 0;
}
.bant-rozet {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.32);
  white-space: nowrap;
}
.bant-nokta {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.8);
  animation: pNabiz 2s infinite;
}
.bant-metin {
  font-size: 13.5px;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0,0,0,0.2);
}
.bant-metin strong { font-weight: 800; }
.bant-cta {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #ffffff;
  color: #0f172a;
  font-size: 12.5px;
  font-weight: 800;
  padding: 5px 12px;
  border-radius: 999px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.22);
  transition: transform 0.16s ease, box-shadow 0.16s ease;
  white-space: nowrap;
}
.bant-tetik:hover .bant-cta {
  transform: translateY(-1px) scale(1.03);
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.3);
}
.bant-kapat {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 50%;
  background: rgba(15, 23, 42, 0.22);
  color: #ffffff;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s ease;
}
.bant-kapat:hover { background: rgba(15, 23, 42, 0.42); }
.bant-kapat:focus-visible { outline: 2px solid #ffffff; outline-offset: 2px; }

@keyframes pBantAkis {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes pParilti {
  0%, 70% { transform: translateX(-120%); }
  100% { transform: translateX(120%); }
}
@keyframes pNabiz {
  0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.8); }
  70% { box-shadow: 0 0 0 6px rgba(74, 222, 128, 0); }
  100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
}
`;
}

// Shadow DOM içi modal, 2 adımlı katılım ve çapraz tanıtım kartları stilleri.

function modalStilOlustur() {
  return `
.kaplama {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  background: rgba(15, 23, 42, 0.68);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  animation: pAcilis 0.18s ease-out;
}
.kaplama[hidden] { display: none; }
.modal {
  position: relative;
  width: 100%;
  max-width: 620px;
  max-height: 90vh;
  overflow-y: auto;
  background: var(--bg);
  border-radius: 22px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.42);
  border: 1px solid rgba(255,255,255,0.2);
}
.modal-ust {
  position: relative;
  padding: 22px 22px 20px;
  background: linear-gradient(135deg, var(--p1), var(--p2));
  color: #ffffff;
}
.modal-kapat {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 0;
  background: rgba(15, 23, 42, 0.25);
  color: #ffffff;
  font-size: 20px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.modal-kapat:hover { background: rgba(15, 23, 42, 0.45); }
.modal-kapat:focus-visible { outline: 2px solid #ffffff; outline-offset: 2px; }

.ana-kart {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-right: 34px;
}
.ana-ikon {
  width: 68px;
  height: 68px;
  border-radius: 18px;
  background: #ffffff;
  object-fit: cover;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.28);
  flex-shrink: 0;
}
.ana-etiket {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.28);
  border: 1px solid rgba(255,255,255,0.3);
  margin-bottom: 6px;
}
.ana-baslik { margin: 0; font-size: 21px; font-weight: 800; line-height: 1.2; }
.ana-alt { margin: 5px 0 0; font-size: 13.5px; opacity: 0.94; line-height: 1.4; }

.modal-govde { padding: 18px 22px 22px; }
.adim-kutu {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 15px;
}
.adim-aciklama { margin: 0 0 12px; font-size: 13px; color: var(--muted); line-height: 1.45; }
.adim-liste { display: grid; gap: 10px; }
.adim-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-decoration: none;
  padding: 12px 14px;
  border-radius: 13px;
  border: 1.5px solid var(--border);
  background: #ffffff;
  color: var(--text);
  transition: transform 0.14s ease, box-shadow 0.14s ease, border-color 0.14s ease;
  cursor: pointer;
  text-align: left;
}
.adim-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(15, 23, 42, 0.08); }
.adim-btn:focus-visible { outline: 2px solid var(--p1); outline-offset: 2px; }
.adim-btn.birincil {
  background: linear-gradient(135deg, var(--p1), var(--p2));
  color: #ffffff;
  border-color: transparent;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.18);
}
.adim-btn.tamam {
  background: var(--ok-bg);
  border-color: var(--ok-border);
  color: var(--ok);
}
.adim-no {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  flex-shrink: 0;
  background: rgba(15, 23, 42, 0.08);
}
.adim-btn.birincil .adim-no { background: rgba(255, 255, 255, 0.24); color: #ffffff; }
.adim-btn.tamam .adim-no { background: var(--ok); color: #ffffff; }
.adim-yazi { flex: 1; min-width: 0; }
.adim-yazi strong { display: block; font-size: 14px; font-weight: 800; line-height: 1.25; }
.adim-yazi span { display: block; font-size: 12px; opacity: 0.84; margin-top: 2px; line-height: 1.3; }
.adim-ok { font-size: 16px; font-weight: 800; flex-shrink: 0; }

.zaten-satir { margin-top: 10px; display: flex; justify-content: flex-end; }
.zaten-btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
  padding: 2px 4px;
}
.zaten-btn:hover { color: var(--text); }

.diger-baslik-satir {
  margin: 20px 0 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.diger-baslik { margin: 0; font-size: 14px; font-weight: 800; color: var(--text); }
.diger-ipucu {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ok);
  background: var(--ok-bg);
  padding: 3px 9px;
  border-radius: 999px;
}
.diger-izgara { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.mini-kart {
  appearance: none;
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 13px;
  border: 1px solid var(--border);
  background: #ffffff;
  color: var(--text);
  text-decoration: none;
  cursor: pointer;
  transition: border-color 0.14s ease, transform 0.14s ease, box-shadow 0.14s ease;
}
.mini-kart:hover {
  border-color: #94a3b8;
  transform: translateY(-1px);
  box-shadow: 0 5px 14px rgba(15, 23, 42, 0.08);
}
.mini-kart:focus-visible { outline: 2px solid var(--p1); outline-offset: 2px; }
.mini-ikon { width: 42px; height: 42px; border-radius: 11px; object-fit: cover; flex-shrink: 0; background: #f1f5f9; }
.mini-bilgi { flex: 1; min-width: 0; }
.mini-ust { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.mini-ad { font-size: 13px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mini-durum { font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 999px; white-space: nowrap; }
.mini-durum.uretim { background: var(--ok-bg); color: var(--ok); }
.mini-durum.kapali_test { background: #ede9fe; color: #5b21b6; }
.mini-durum.taslak { background: var(--warn-bg); color: var(--warn); }
.mini-alt {
  margin: 3px 0 0;
  font-size: 11.5px;
  color: var(--muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.3;
}

@keyframes pAcilis {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (max-width: 600px) {
  .bant-ic { padding: 8px 38px 8px 10px; gap: 6px; }
  .bant-metin { font-size: 12.5px; }
  .bant-rozet { display: none; }
  .kaplama { align-items: flex-end; padding: 0; }
  .modal { border-radius: 22px 22px 0 0; max-height: 92vh; }
  .ana-kart { gap: 12px; }
  .ana-ikon { width: 56px; height: 56px; border-radius: 14px; }
  .ana-baslik { font-size: 18px; }
  .diger-izgara { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .bant, .bant::after, .bant-nokta, .kaplama { animation: none; }
}
`;
}

// Üst duyuru bandı DOM bileşeni (XSS güvenli, saf createElement/textContent).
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

function ustBantOlustur({ katalog, aktifUygulama, onAc, onKapat }) {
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

// Modal ve çapraz tanıtım DOM oluşturucusu (XSS güvenli, saf createElement/textContent).
function el(tag, sinif, metin) {
  const n = document.createElement(tag);
  if (sinif) n.className = sinif;
  if (metin !== undefined) n.textContent = metin;
  return n;
}

function durumEtiketi(durum) {
  if (durum === 'vitrin') return 'Pingel Mobil Vitrin • Android';
  if (durum === 'uretim') return "Google Play'de Yayında";
  if (durum === 'kapali_test') return 'Erken Erişim • Ücretsiz';
  return 'Çok Yakında Google Play’de';
}

function kisaDurumEtiketi(durum) {
  if (durum === 'uretim') return 'Yayında';
  if (durum === 'kapali_test') return 'Erken Erişim';
  return 'Yakında';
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

  if (secili.durum === 'vitrin') {
    kutu.appendChild(
      el(
        'p',
        'adim-aciklama',
        'Pingel kapalı test uygulamalarının tamamına tek seferde erişmek için Google test grubumuza katıl, ardından aşağıdaki dilediğin uygulamayı Google Play’den hemen indir.'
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
      y.appendChild(el('strong', '', katildi ? 'Pingel Test Grubuna Katıldın' : '1. Adım: Pingel Test Grubuna Katıl'));
      y.appendChild(el('span', '', 'Tek tıkla katıl — tüm kapalı test uygulamalarımız anında açılır'));
      btn.appendChild(y);
      btn.appendChild(el('span', 'adim-ok', '↗'));
      kutu.appendChild(btn);
    }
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

function modalIcerikDoldur(modal, { katalog, secili, katildi, onKapat, onGrubaTikla, onUygulamaSec }) {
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
    baslikSatir.appendChild(
      el('h3', 'diger-baslik', secili.durum === 'vitrin' ? 'Tüm Android Uygulamalarımız' : 'Diğer Uygulamalarımız')
    );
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

// Pingel ortak uygulama duyuru bandı giriş noktası.
function baslat(varsayilanKatalog) {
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
      ad: 'Pingel Android Uygulamaları',
      kisaAd: 'Pingel',
      altBaslik: 'Google Play’de yayında ve erken erişimde olan tüm mobil uygulamalarımız',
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
      modalIcerikDoldur(modal, {
        katalog,
        secili,
        katildi,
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

    const { bant, tetik } = ustBantOlustur({
      katalog,
      aktifUygulama,
      onAc: () => modalAc(),
      onKapat: () => {
        duyuruKapatildiKaydet(siteId);
        bant.hidden = true;
        yukseklikGuncelle();
      },
    });
    sonTetik = tetik;
    if (bantKapali) bant.hidden = true;

    shadow.appendChild(bant);
    shadow.appendChild(kaplama);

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

  baslat(VARSAYILAN_KATALOG);

})();

