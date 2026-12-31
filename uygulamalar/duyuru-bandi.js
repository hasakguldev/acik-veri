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

// Bant ve pencere metinleri. Dil: <html lang>, yoksa tarayıcı dili, çevirisi yoksa İngilizce.
// Kataloğa uygulama eklenince UYGULAMA_ALT_BASLIKLARI'na da çevirileri eklenir (test denetler).

const YEDEK_DIL = 'en';

const METINLER = {
  tr: {
    bolge: 'Mobil uygulama duyurusu',
    bantKapat: 'Uygulama duyurusunu kapat',
    pencereKapat: 'Pencereyi kapat',
    rozetVitrin: 'ANDROID UYGULAMALARI',
    rozetUretim: "GOOGLE PLAY'DE",
    rozetTest: 'ERKEN ERİŞİM',
    rozetTaslak: 'MOBİL UYGULAMALAR',
    bantVitrin: '{ad} Android uygulamaları yayında! Erken erişimle hemen dene',
    bantUretim: '{ad} Android uygulaması Google Play’de!',
    bantTest: '{ad} Android uygulaması çıktı! Erken erişimle hemen indir',
    bantTaslak: 'Android uygulamalarımız yayında! {ad} çok yakında — diğerlerini hemen dene',
    ctaGor: 'Uygulamaları Gör →',
    ctaIndir: 'Hemen İndir →',
    etiketVitrin: 'Pingel Mobil Vitrin • Android',
    etiketUretim: "Google Play'de Yayında",
    etiketTest: 'Erken Erişim • Ücretsiz',
    etiketTaslak: 'Çok Yakında Google Play’de',
    kisaUretim: 'Yayında',
    kisaTest: 'Erken Erişim',
    kisaTaslak: 'Yakında',
    uretimAciklama: 'Uygulama Google Play Store’da herkese açık yayında. Tek tıkla hemen indirebilirsin.',
    uretimBaslik: "Google Play'den Hemen İndir",
    uretimAlt: '{ad} • Ücretsiz',
    vitrinAciklama:
      'Pingel kapalı test uygulamalarının tamamına tek seferde erişmek için Google test grubumuza katıl, ardından aşağıdaki dilediğin uygulamayı Google Play’den hemen indir.',
    vitrinKatildi: 'Pingel Test Grubuna Katıldın',
    vitrinGrupAlt: 'Tek tıkla katıl — tüm kapalı test uygulamalarımız anında açılır',
    taslakAciklama:
      '{ad} mobil uygulaması son hazırlık aşamasında. Test grubumuza şimdiden katılırsan açıldığı anda ilk deneyen sen olursun — aşağıdaki diğer uygulamalarımızı ise hemen indirebilirsin.',
    taslakKatildi: 'Erken Erişim Grubuna Katıldın',
    taslakKatil: 'Pingel Erken Erişim Grubuna Katıl',
    taslakGrupAlt: 'Tek tıkla katıl — hem {ad} açılınca hem diğer uygulamalarımızda anında erişim',
    testAciklama:
      'Google Play kapalı test kuralı gereği 2 hızlı adımda indir: önce test grubumuza tek tıkla katıl, ardından Play Store bağlantısına tıkla.',
    testKatildi: 'Test Grubuna Katıldın (Grubu Gör)',
    adim1: '1. Adım: Pingel Test Grubuna Katıl',
    adim1Alt: 'Açılan Google sayfasında "Gruba katıl" de — tüm uygulamalarımız anında açılır',
    adim2: "2. Adım: Google Play'den İndir",
    adim2Alt: 'Gruba katıldıktan sonra "Test kullanıcısı ol" deyip uygulamayı indir',
    zatenKatildim: 'Gruba daha önce katıldım',
    tumUygulamalar: 'Tüm Android Uygulamalarımız',
    digerUygulamalar: 'Diğer Uygulamalarımız',
    tekGrup: 'Tek grup üyeliği hepsini açar',
    vitrinAd: 'Pingel Android Uygulamaları',
    vitrinAlt: 'Google Play’de yayında ve erken erişimde olan tüm mobil uygulamalarımız',
  },
  en: {
    bolge: 'Mobile app announcement',
    bantKapat: 'Dismiss app announcement',
    pencereKapat: 'Close window',
    rozetVitrin: 'ANDROID APPS',
    rozetUretim: 'ON GOOGLE PLAY',
    rozetTest: 'EARLY ACCESS',
    rozetTaslak: 'MOBILE APPS',
    bantVitrin: '{ad} Android apps are here! Try them now with early access',
    bantUretim: '{ad} for Android is on Google Play!',
    bantTest: '{ad} for Android is here! Get it now with early access',
    bantTaslak: 'Our Android apps are here! {ad} is coming soon — try the others now',
    ctaGor: 'See the Apps →',
    ctaIndir: 'Download Now →',
    etiketVitrin: 'Pingel Mobile Apps • Android',
    etiketUretim: 'Available on Google Play',
    etiketTest: 'Early Access • Free',
    etiketTaslak: 'Coming Soon to Google Play',
    kisaUretim: 'Available',
    kisaTest: 'Early Access',
    kisaTaslak: 'Soon',
    uretimAciklama: 'The app is available to everyone on the Google Play Store. Download it with one tap.',
    uretimBaslik: 'Download from Google Play',
    uretimAlt: '{ad} • Free',
    vitrinAciklama:
      'Join our Google test group once to unlock all Pingel closed-test apps, then download any app below from Google Play.',
    vitrinKatildi: 'You Joined the Pingel Test Group',
    vitrinGrupAlt: 'Join with one tap — all our closed-test apps unlock right away',
    taslakAciklama:
      '{ad} for mobile is in its final stage. Join our test group now to be the first to try it when it opens — you can download our other apps below right away.',
    taslakKatildi: 'You Joined the Early Access Group',
    taslakKatil: 'Join the Pingel Early Access Group',
    taslakGrupAlt: 'Join with one tap — instant access to {ad} when it opens and to our other apps',
    testAciklama:
      'Google Play closed testing takes 2 quick steps: first join our test group with one tap, then open the Play Store link.',
    testKatildi: 'You Joined the Test Group (View Group)',
    adim1: 'Step 1: Join the Pingel Test Group',
    adim1Alt: 'Tap "Join group" on the Google page that opens — all our apps unlock right away',
    adim2: 'Step 2: Download from Google Play',
    adim2Alt: 'After joining the group, tap "Become a tester" and download the app',
    zatenKatildim: 'I already joined the group',
    tumUygulamalar: 'All Our Android Apps',
    digerUygulamalar: 'Our Other Apps',
    tekGrup: 'One group membership unlocks them all',
    vitrinAd: 'Pingel Android Apps',
    vitrinAlt: 'All our mobile apps on Google Play and in early access',
  },
  de: {
    bolge: 'Hinweis zur mobilen App',
    bantKapat: 'App-Hinweis schließen',
    pencereKapat: 'Fenster schließen',
    rozetVitrin: 'ANDROID-APPS',
    rozetUretim: 'BEI GOOGLE PLAY',
    rozetTest: 'VORABZUGANG',
    rozetTaslak: 'MOBILE APPS',
    bantVitrin: '{ad} Android-Apps sind da! Jetzt im Vorabzugang testen',
    bantUretim: '{ad} für Android ist bei Google Play!',
    bantTest: '{ad} für Android ist da! Jetzt im Vorabzugang laden',
    bantTaslak: 'Unsere Android-Apps sind da! {ad} kommt bald — teste jetzt die anderen',
    ctaGor: 'Apps ansehen →',
    ctaIndir: 'Jetzt laden →',
    etiketVitrin: 'Mobile Apps von Pingel • Android',
    etiketUretim: 'Bei Google Play verfügbar',
    etiketTest: 'Vorabzugang • Kostenlos',
    etiketTaslak: 'Bald bei Google Play',
    kisaUretim: 'Verfügbar',
    kisaTest: 'Vorabzugang',
    kisaTaslak: 'Bald',
    uretimAciklama: 'Die App ist für alle im Google Play Store verfügbar. Lade sie mit einem Klick herunter.',
    uretimBaslik: 'Bei Google Play herunterladen',
    uretimAlt: '{ad} • Kostenlos',
    vitrinAciklama:
      'Tritt einmal unserer Google-Testgruppe bei, um alle Pingel-Apps im geschlossenen Test freizuschalten. Lade danach unten jede gewünschte App bei Google Play herunter.',
    vitrinKatildi: 'Du bist in der Pingel-Testgruppe',
    vitrinGrupAlt: 'Mit einem Klick beitreten — alle Apps im geschlossenen Test werden sofort freigeschaltet',
    taslakAciklama:
      'Die mobile App {ad} ist fast fertig. Tritt jetzt unserer Testgruppe bei und probiere sie zum Start als Erste oder Erster aus — unsere anderen Apps unten kannst du sofort laden.',
    taslakKatildi: 'Du bist in der Vorabzugang-Gruppe',
    taslakKatil: 'Der Pingel-Vorabzugang-Gruppe beitreten',
    taslakGrupAlt: 'Mit einem Klick beitreten — sofortiger Zugang zu {ad} zum Start und zu unseren anderen Apps',
    testAciklama:
      'Der geschlossene Test bei Google Play braucht 2 kurze Schritte: Tritt zuerst mit einem Klick unserer Testgruppe bei und öffne dann den Play-Store-Link.',
    testKatildi: 'Du bist in der Testgruppe (Gruppe ansehen)',
    adim1: 'Schritt 1: Der Pingel-Testgruppe beitreten',
    adim1Alt: 'Wähle auf der Google-Seite „Gruppe beitreten“ — alle unsere Apps werden sofort freigeschaltet',
    adim2: 'Schritt 2: Bei Google Play herunterladen',
    adim2Alt: 'Wähle nach dem Beitritt „Tester werden“ und lade die App herunter',
    zatenKatildim: 'Ich bin der Gruppe schon beigetreten',
    tumUygulamalar: 'Alle unsere Android-Apps',
    digerUygulamalar: 'Unsere anderen Apps',
    tekGrup: 'Eine Mitgliedschaft schaltet alle frei',
    vitrinAd: 'Pingel Android-Apps',
    vitrinAlt: 'Alle unsere mobilen Apps bei Google Play und im Vorabzugang',
  },
  fr: {
    bolge: 'Annonce de l’application mobile',
    bantKapat: 'Fermer l’annonce de l’application',
    pencereKapat: 'Fermer la fenêtre',
    rozetVitrin: 'APPLIS ANDROID',
    rozetUretim: 'SUR GOOGLE PLAY',
    rozetTest: 'ACCÈS ANTICIPÉ',
    rozetTaslak: 'APPLIS MOBILES',
    bantVitrin: 'Les applis Android {ad} sont là ! Essayez-les en accès anticipé',
    bantUretim: '{ad} pour Android est sur Google Play !',
    bantTest: '{ad} pour Android est là ! Téléchargez-la en accès anticipé',
    bantTaslak: 'Nos applis Android sont là ! {ad} arrive bientôt — essayez déjà les autres',
    ctaGor: 'Voir les applis →',
    ctaIndir: 'Télécharger →',
    etiketVitrin: 'Applis mobiles Pingel • Android',
    etiketUretim: 'Disponible sur Google Play',
    etiketTest: 'Accès anticipé • Gratuit',
    etiketTaslak: 'Bientôt sur Google Play',
    kisaUretim: 'Disponible',
    kisaTest: 'Accès anticipé',
    kisaTaslak: 'Bientôt',
    uretimAciklama: 'L’application est ouverte à tous sur le Google Play Store. Téléchargez-la en un clic.',
    uretimBaslik: 'Télécharger sur Google Play',
    uretimAlt: '{ad} • Gratuit',
    vitrinAciklama:
      'Rejoignez une seule fois notre groupe de test Google pour débloquer toutes les applis Pingel en test fermé, puis téléchargez celle de votre choix sur Google Play.',
    vitrinKatildi: 'Vous avez rejoint le groupe de test Pingel',
    vitrinGrupAlt: 'Rejoignez-le en un clic — toutes nos applis en test fermé sont débloquées aussitôt',
    taslakAciklama:
      'L’application mobile {ad} est presque prête. Rejoignez dès maintenant notre groupe de test pour l’essayer en premier à son ouverture — nos autres applis ci-dessous sont déjà téléchargeables.',
    taslakKatildi: 'Vous avez rejoint le groupe d’accès anticipé',
    taslakKatil: 'Rejoindre le groupe d’accès anticipé Pingel',
    taslakGrupAlt: 'Rejoignez-le en un clic — accès immédiat à {ad} dès son ouverture et à nos autres applis',
    testAciklama:
      'Le test fermé de Google Play se fait en 2 étapes rapides : rejoignez d’abord notre groupe de test en un clic, puis ouvrez le lien du Play Store.',
    testKatildi: 'Vous avez rejoint le groupe de test (voir le groupe)',
    adim1: 'Étape 1 : rejoindre le groupe de test Pingel',
    adim1Alt: 'Sur la page Google, choisissez « Rejoindre le groupe » — toutes nos applis sont débloquées aussitôt',
    adim2: 'Étape 2 : télécharger sur Google Play',
    adim2Alt: 'Après avoir rejoint le groupe, choisissez « Devenir testeur » et téléchargez l’appli',
    zatenKatildim: 'J’ai déjà rejoint le groupe',
    tumUygulamalar: 'Toutes nos applis Android',
    digerUygulamalar: 'Nos autres applis',
    tekGrup: 'Une seule inscription les débloque toutes',
    vitrinAd: 'Applis Android Pingel',
    vitrinAlt: 'Toutes nos applis mobiles sur Google Play et en accès anticipé',
  },
  es: {
    bolge: 'Anuncio de la aplicación móvil',
    bantKapat: 'Cerrar el anuncio de la aplicación',
    pencereKapat: 'Cerrar ventana',
    rozetVitrin: 'APPS PARA ANDROID',
    rozetUretim: 'EN GOOGLE PLAY',
    rozetTest: 'ACCESO ANTICIPADO',
    rozetTaslak: 'APPS MÓVILES',
    bantVitrin: '¡Ya están aquí las apps de {ad} para Android! Pruébalas con acceso anticipado',
    bantUretim: '¡{ad} para Android está en Google Play!',
    bantTest: '¡{ad} para Android ya está aquí! Descárgala con acceso anticipado',
    bantTaslak: '¡Ya están aquí nuestras apps para Android! {ad} llegará pronto — prueba ya las demás',
    ctaGor: 'Ver las apps →',
    ctaIndir: 'Descargar ya →',
    etiketVitrin: 'Apps móviles de Pingel • Android',
    etiketUretim: 'Disponible en Google Play',
    etiketTest: 'Acceso anticipado • Gratis',
    etiketTaslak: 'Muy pronto en Google Play',
    kisaUretim: 'Disponible',
    kisaTest: 'Acceso anticipado',
    kisaTaslak: 'Pronto',
    uretimAciklama: 'La aplicación está disponible para todos en Google Play Store. Descárgala con un solo clic.',
    uretimBaslik: 'Descargar de Google Play',
    uretimAlt: '{ad} • Gratis',
    vitrinAciklama:
      'Únete una sola vez a nuestro grupo de prueba de Google para desbloquear todas las apps de Pingel en prueba cerrada y descarga después la que quieras de Google Play.',
    vitrinKatildi: 'Ya estás en el grupo de prueba de Pingel',
    vitrinGrupAlt: 'Únete con un clic — todas nuestras apps en prueba cerrada se desbloquean al instante',
    taslakAciklama:
      'La aplicación móvil {ad} está casi lista. Únete ya a nuestro grupo de prueba para probarla antes que nadie cuando se abra — las demás apps de abajo ya se pueden descargar.',
    taslakKatildi: 'Ya estás en el grupo de acceso anticipado',
    taslakKatil: 'Unirse al grupo de acceso anticipado de Pingel',
    taslakGrupAlt: 'Únete con un clic — acceso inmediato a {ad} cuando se abra y a nuestras demás apps',
    testAciklama:
      'La prueba cerrada de Google Play requiere 2 pasos rápidos: primero únete a nuestro grupo de prueba con un clic y luego abre el enlace de Play Store.',
    testKatildi: 'Ya estás en el grupo de prueba (ver grupo)',
    adim1: 'Paso 1: Únete al grupo de prueba de Pingel',
    adim1Alt: 'En la página de Google, elige «Unirse al grupo» — todas nuestras apps se desbloquean al instante',
    adim2: 'Paso 2: Descarga de Google Play',
    adim2Alt: 'Después de unirte, elige «Convertirse en tester» y descarga la aplicación',
    zatenKatildim: 'Ya me uní al grupo',
    tumUygulamalar: 'Todas nuestras apps para Android',
    digerUygulamalar: 'Nuestras otras apps',
    tekGrup: 'Un solo grupo las desbloquea todas',
    vitrinAd: 'Apps de Pingel para Android',
    vitrinAlt: 'Todas nuestras apps móviles en Google Play y en acceso anticipado',
  },
  pt: {
    bolge: 'Anúncio do aplicativo móvel',
    bantKapat: 'Fechar o anúncio do aplicativo',
    pencereKapat: 'Fechar janela',
    rozetVitrin: 'APPS PARA ANDROID',
    rozetUretim: 'NO GOOGLE PLAY',
    rozetTest: 'ACESSO ANTECIPADO',
    rozetTaslak: 'APPS MÓVEIS',
    bantVitrin: 'Os apps {ad} para Android chegaram! Experimente com acesso antecipado',
    bantUretim: '{ad} para Android está no Google Play!',
    bantTest: '{ad} para Android chegou! Baixe agora com acesso antecipado',
    bantTaslak: 'Nossos apps para Android chegaram! {ad} vem em breve — experimente os outros agora',
    ctaGor: 'Ver os apps →',
    ctaIndir: 'Baixar agora →',
    etiketVitrin: 'Apps móveis da Pingel • Android',
    etiketUretim: 'Disponível no Google Play',
    etiketTest: 'Acesso antecipado • Grátis',
    etiketTaslak: 'Em breve no Google Play',
    kisaUretim: 'Disponível',
    kisaTest: 'Acesso antecipado',
    kisaTaslak: 'Em breve',
    uretimAciklama: 'O aplicativo está disponível para todos na Google Play Store. Baixe com um clique.',
    uretimBaslik: 'Baixar no Google Play',
    uretimAlt: '{ad} • Grátis',
    vitrinAciklama:
      'Entre uma única vez no nosso grupo de teste do Google para liberar todos os apps da Pingel em teste fechado e depois baixe o que quiser no Google Play.',
    vitrinKatildi: 'Você entrou no grupo de teste da Pingel',
    vitrinGrupAlt: 'Entre com um clique — todos os nossos apps em teste fechado são liberados na hora',
    taslakAciklama:
      'O aplicativo móvel {ad} está quase pronto. Entre já no nosso grupo de teste para ser o primeiro a experimentar quando abrir — os outros apps abaixo já podem ser baixados.',
    taslakKatildi: 'Você entrou no grupo de acesso antecipado',
    taslakKatil: 'Entrar no grupo de acesso antecipado da Pingel',
    taslakGrupAlt: 'Entre com um clique — acesso imediato a {ad} quando abrir e aos nossos outros apps',
    testAciklama:
      'O teste fechado do Google Play tem 2 passos rápidos: primeiro entre no nosso grupo de teste com um clique e depois abra o link da Play Store.',
    testKatildi: 'Você entrou no grupo de teste (ver grupo)',
    adim1: 'Passo 1: Entre no grupo de teste da Pingel',
    adim1Alt: 'Na página do Google, escolha “Participar do grupo” — todos os nossos apps são liberados na hora',
    adim2: 'Passo 2: Baixe no Google Play',
    adim2Alt: 'Depois de entrar no grupo, escolha “Tornar-se um testador” e baixe o aplicativo',
    zatenKatildim: 'Já entrei no grupo',
    tumUygulamalar: 'Todos os nossos apps para Android',
    digerUygulamalar: 'Nossos outros apps',
    tekGrup: 'Um único grupo libera todos',
    vitrinAd: 'Apps Pingel para Android',
    vitrinAlt: 'Todos os nossos apps móveis no Google Play e em acesso antecipado',
  },
  ru: {
    bolge: 'Объявление о мобильном приложении',
    bantKapat: 'Закрыть объявление о приложении',
    pencereKapat: 'Закрыть окно',
    rozetVitrin: 'ПРИЛОЖЕНИЯ ДЛЯ ANDROID',
    rozetUretim: 'В GOOGLE PLAY',
    rozetTest: 'РАННИЙ ДОСТУП',
    rozetTaslak: 'МОБИЛЬНЫЕ ПРИЛОЖЕНИЯ',
    bantVitrin: 'Приложения {ad} для Android уже здесь! Попробуйте в раннем доступе',
    bantUretim: '{ad} для Android уже в Google Play!',
    bantTest: '{ad} для Android уже здесь! Скачайте в раннем доступе',
    bantTaslak: 'Наши приложения для Android уже здесь! {ad} скоро выйдет — попробуйте остальные',
    ctaGor: 'Смотреть приложения →',
    ctaIndir: 'Скачать →',
    etiketVitrin: 'Мобильные приложения Pingel • Android',
    etiketUretim: 'Доступно в Google Play',
    etiketTest: 'Ранний доступ • Бесплатно',
    etiketTaslak: 'Скоро в Google Play',
    kisaUretim: 'Доступно',
    kisaTest: 'Ранний доступ',
    kisaTaslak: 'Скоро',
    uretimAciklama: 'Приложение доступно всем в Google Play. Скачайте его в один клик.',
    uretimBaslik: 'Скачать в Google Play',
    uretimAlt: '{ad} • Бесплатно',
    vitrinAciklama:
      'Один раз вступите в нашу тестовую группу Google, чтобы открыть все приложения Pingel в закрытом тестировании, а затем скачайте любое из них в Google Play.',
    vitrinKatildi: 'Вы в тестовой группе Pingel',
    vitrinGrupAlt: 'Вступите в один клик — все приложения в закрытом тестировании откроются сразу',
    taslakAciklama:
      'Мобильное приложение {ad} почти готово. Вступите в тестовую группу сейчас, чтобы попробовать его первыми, — остальные приложения ниже можно скачать уже сегодня.',
    taslakKatildi: 'Вы в группе раннего доступа',
    taslakKatil: 'Вступить в группу раннего доступа Pingel',
    taslakGrupAlt: 'Вступите в один клик — сразу получите доступ к {ad} после выхода и к другим приложениям',
    testAciklama:
      'Закрытое тестирование Google Play — это 2 быстрых шага: сначала вступите в тестовую группу в один клик, затем откройте ссылку на Play Маркет.',
    testKatildi: 'Вы в тестовой группе (открыть группу)',
    adim1: 'Шаг 1. Вступите в тестовую группу Pingel',
    adim1Alt: 'На странице Google нажмите «Присоединиться к группе» — все наши приложения откроются сразу',
    adim2: 'Шаг 2. Скачайте в Google Play',
    adim2Alt: 'После вступления в группу нажмите «Стать тестировщиком» и скачайте приложение',
    zatenKatildim: 'Я уже в группе',
    tumUygulamalar: 'Все наши приложения для Android',
    digerUygulamalar: 'Другие наши приложения',
    tekGrup: 'Одна группа открывает все',
    vitrinAd: 'Приложения Pingel для Android',
    vitrinAlt: 'Все наши мобильные приложения в Google Play и в раннем доступе',
  },
  ar: {
    bolge: 'إعلان تطبيق الهاتف',
    bantKapat: 'إغلاق إعلان التطبيق',
    pencereKapat: 'إغلاق النافذة',
    rozetVitrin: 'تطبيقات أندرويد',
    rozetUretim: 'على Google Play',
    rozetTest: 'وصول مبكر',
    rozetTaslak: 'تطبيقات الهاتف',
    bantVitrin: 'تطبيقات {ad} لأندرويد متاحة الآن! جرّبها عبر الوصول المبكر',
    bantUretim: 'تطبيق {ad} لأندرويد متاح على Google Play!',
    bantTest: 'صدر تطبيق {ad} لأندرويد! نزّله الآن عبر الوصول المبكر',
    bantTaslak: 'تطبيقاتنا لأندرويد متاحة الآن! {ad} قريبًا — جرّب التطبيقات الأخرى الآن',
    ctaGor: 'عرض التطبيقات ←',
    ctaIndir: 'نزّله الآن ←',
    etiketVitrin: 'تطبيقات Pingel للهاتف • أندرويد',
    etiketUretim: 'متاح على Google Play',
    etiketTest: 'وصول مبكر • مجاني',
    etiketTaslak: 'قريبًا على Google Play',
    kisaUretim: 'متاح',
    kisaTest: 'وصول مبكر',
    kisaTaslak: 'قريبًا',
    uretimAciklama: 'التطبيق متاح للجميع على متجر Google Play. نزّله بنقرة واحدة.',
    uretimBaslik: 'التنزيل من Google Play',
    uretimAlt: '{ad} • مجاني',
    vitrinAciklama:
      'انضم مرة واحدة إلى مجموعة الاختبار على Google لفتح جميع تطبيقات Pingel في الاختبار المغلق، ثم نزّل أي تطبيق تريده أدناه من Google Play.',
    vitrinKatildi: 'انضممت إلى مجموعة اختبار Pingel',
    vitrinGrupAlt: 'انضم بنقرة واحدة — تُفتح جميع تطبيقاتنا في الاختبار المغلق فورًا',
    taslakAciklama:
      'تطبيق {ad} للهاتف في مرحلته الأخيرة. انضم إلى مجموعة الاختبار الآن لتكون أول من يجرّبه عند إطلاقه — ويمكنك تنزيل تطبيقاتنا الأخرى أدناه فورًا.',
    taslakKatildi: 'انضممت إلى مجموعة الوصول المبكر',
    taslakKatil: 'انضم إلى مجموعة الوصول المبكر من Pingel',
    taslakGrupAlt: 'انضم بنقرة واحدة — وصول فوري إلى {ad} عند إطلاقه وإلى تطبيقاتنا الأخرى',
    testAciklama:
      'يتطلب الاختبار المغلق على Google Play خطوتين سريعتين: انضم أولًا إلى مجموعة الاختبار بنقرة واحدة، ثم افتح رابط متجر Play.',
    testKatildi: 'انضممت إلى مجموعة الاختبار (عرض المجموعة)',
    adim1: 'الخطوة 1: انضم إلى مجموعة اختبار Pingel',
    adim1Alt: 'اختر «الانضمام إلى المجموعة» في صفحة Google — تُفتح جميع تطبيقاتنا فورًا',
    adim2: 'الخطوة 2: نزّل من Google Play',
    adim2Alt: 'بعد الانضمام إلى المجموعة، اختر أن تصبح مختبِرًا ثم نزّل التطبيق',
    zatenKatildim: 'انضممت إلى المجموعة من قبل',
    tumUygulamalar: 'جميع تطبيقاتنا لأندرويد',
    digerUygulamalar: 'تطبيقاتنا الأخرى',
    tekGrup: 'عضوية واحدة تفتحها كلها',
    vitrinAd: 'تطبيقات Pingel لأندرويد',
    vitrinAlt: 'جميع تطبيقاتنا للهاتف على Google Play وفي الوصول المبكر',
  },
  hi: {
    bolge: 'मोबाइल ऐप की घोषणा',
    bantKapat: 'ऐप की घोषणा बंद करें',
    pencereKapat: 'विंडो बंद करें',
    rozetVitrin: 'ANDROID ऐप्स',
    rozetUretim: 'GOOGLE PLAY पर',
    rozetTest: 'अर्ली ऐक्सेस',
    rozetTaslak: 'मोबाइल ऐप्स',
    bantVitrin: '{ad} के Android ऐप्स आ गए हैं! अर्ली ऐक्सेस से अभी आज़माएँ',
    bantUretim: '{ad} का Android ऐप Google Play पर है!',
    bantTest: '{ad} का Android ऐप आ गया है! अर्ली ऐक्सेस से अभी डाउनलोड करें',
    bantTaslak: 'हमारे Android ऐप्स आ गए हैं! {ad} जल्द आ रहा है — बाकी ऐप्स अभी आज़माएँ',
    ctaGor: 'ऐप्स देखें →',
    ctaIndir: 'अभी डाउनलोड करें →',
    etiketVitrin: 'Pingel मोबाइल ऐप्स • Android',
    etiketUretim: 'Google Play पर उपलब्ध',
    etiketTest: 'अर्ली ऐक्सेस • मुफ़्त',
    etiketTaslak: 'जल्द ही Google Play पर',
    kisaUretim: 'उपलब्ध',
    kisaTest: 'अर्ली ऐक्सेस',
    kisaTaslak: 'जल्द',
    uretimAciklama: 'यह ऐप Google Play Store पर सभी के लिए उपलब्ध है। एक क्लिक में डाउनलोड करें।',
    uretimBaslik: 'Google Play से डाउनलोड करें',
    uretimAlt: '{ad} • मुफ़्त',
    vitrinAciklama:
      'Pingel के क्लोज़्ड टेस्ट वाले सभी ऐप्स एक साथ खोलने के लिए हमारे Google टेस्ट ग्रुप में शामिल हों, फिर नीचे से अपनी पसंद का ऐप Google Play से डाउनलोड करें।',
    vitrinKatildi: 'आप Pingel टेस्ट ग्रुप में शामिल हैं',
    vitrinGrupAlt: 'एक क्लिक में शामिल हों — क्लोज़्ड टेस्ट वाले सभी ऐप्स तुरंत खुल जाते हैं',
    taslakAciklama:
      '{ad} का मोबाइल ऐप लगभग तैयार है। अभी टेस्ट ग्रुप में शामिल हों और खुलते ही सबसे पहले आज़माएँ — नीचे दिए बाकी ऐप्स आप अभी डाउनलोड कर सकते हैं।',
    taslakKatildi: 'आप अर्ली ऐक्सेस ग्रुप में शामिल हैं',
    taslakKatil: 'Pingel अर्ली ऐक्सेस ग्रुप में शामिल हों',
    taslakGrupAlt: 'एक क्लिक में शामिल हों — खुलते ही {ad} और हमारे बाकी ऐप्स का तुरंत ऐक्सेस',
    testAciklama:
      'Google Play के क्लोज़्ड टेस्ट में 2 आसान चरण हैं: पहले एक क्लिक में हमारे टेस्ट ग्रुप में शामिल हों, फिर Play Store का लिंक खोलें।',
    testKatildi: 'आप टेस्ट ग्रुप में शामिल हैं (ग्रुप देखें)',
    adim1: 'चरण 1: Pingel टेस्ट ग्रुप में शामिल हों',
    adim1Alt: 'खुलने वाले Google पेज पर ग्रुप में शामिल होने का बटन दबाएँ — हमारे सभी ऐप्स तुरंत खुल जाते हैं',
    adim2: 'चरण 2: Google Play से डाउनलोड करें',
    adim2Alt: 'ग्रुप में शामिल होने के बाद टेस्टर बनें और ऐप डाउनलोड करें',
    zatenKatildim: 'मैं पहले से ग्रुप में हूँ',
    tumUygulamalar: 'हमारे सभी Android ऐप्स',
    digerUygulamalar: 'हमारे दूसरे ऐप्स',
    tekGrup: 'एक ही ग्रुप से सभी ऐप्स खुलते हैं',
    vitrinAd: 'Pingel Android ऐप्स',
    vitrinAlt: 'Google Play और अर्ली ऐक्सेस में मौजूद हमारे सभी मोबाइल ऐप्स',
  },
  ja: {
    bolge: 'モバイルアプリのお知らせ',
    bantKapat: 'アプリのお知らせを閉じる',
    pencereKapat: 'ウィンドウを閉じる',
    rozetVitrin: 'ANDROIDアプリ',
    rozetUretim: 'GOOGLE PLAYで配信中',
    rozetTest: '早期アクセス',
    rozetTaslak: 'モバイルアプリ',
    bantVitrin: '{ad}のAndroidアプリが登場！早期アクセスで今すぐお試しください',
    bantUretim: '{ad}のAndroidアプリをGoogle Playで配信中！',
    bantTest: '{ad}のAndroidアプリが登場！早期アクセスで今すぐ入手',
    bantTaslak: 'Androidアプリを公開中！{ad}は近日公開 — ほかのアプリを今すぐお試しください',
    ctaGor: 'アプリを見る →',
    ctaIndir: '今すぐ入手 →',
    etiketVitrin: 'Pingelのモバイルアプリ • Android',
    etiketUretim: 'Google Playで配信中',
    etiketTest: '早期アクセス • 無料',
    etiketTaslak: 'Google Playで近日公開',
    kisaUretim: '配信中',
    kisaTest: '早期アクセス',
    kisaTaslak: '近日公開',
    uretimAciklama: 'このアプリはGoogle Playストアで一般公開されています。ワンクリックでダウンロードできます。',
    uretimBaslik: 'Google Playからダウンロード',
    uretimAlt: '{ad} • 無料',
    vitrinAciklama:
      'Googleのテストグループに一度参加すると、クローズドテスト中のPingelアプリをすべて利用できます。参加後、下のお好きなアプリをGoogle Playからダウンロードしてください。',
    vitrinKatildi: 'Pingelテストグループに参加済み',
    vitrinGrupAlt: 'ワンクリックで参加 — クローズドテスト中の全アプリがすぐに使えます',
    taslakAciklama:
      '{ad}のモバイルアプリは最終準備中です。今テストグループに参加すると、公開後すぐにお試しいただけます。下のほかのアプリは今すぐダウンロードできます。',
    taslakKatildi: '早期アクセスグループに参加済み',
    taslakKatil: 'Pingel早期アクセスグループに参加',
    taslakGrupAlt: 'ワンクリックで参加 — 公開後の{ad}もほかのアプリもすぐに使えます',
    testAciklama:
      'Google Playのクローズドテストは簡単な2ステップです。まずワンクリックでテストグループに参加し、次にPlayストアのリンクを開いてください。',
    testKatildi: 'テストグループに参加済み（グループを見る）',
    adim1: 'ステップ1：Pingelテストグループに参加',
    adim1Alt: '開いたGoogleのページで「グループに参加」を選択 — 全アプリがすぐに使えます',
    adim2: 'ステップ2：Google Playからダウンロード',
    adim2Alt: 'グループに参加したら「テスターになる」を選び、アプリをダウンロード',
    zatenKatildim: 'すでにグループに参加しています',
    tumUygulamalar: 'すべてのAndroidアプリ',
    digerUygulamalar: 'ほかのアプリ',
    tekGrup: '一度の参加で全アプリを利用可能',
    vitrinAd: 'Pingel Androidアプリ',
    vitrinAlt: 'Google Playで配信中・早期アクセス中のすべてのモバイルアプリ',
  },
  ko: {
    bolge: '모바일 앱 안내',
    bantKapat: '앱 안내 닫기',
    pencereKapat: '창 닫기',
    rozetVitrin: 'ANDROID 앱',
    rozetUretim: 'GOOGLE PLAY 출시',
    rozetTest: '미리 체험',
    rozetTaslak: '모바일 앱',
    bantVitrin: '{ad} Android 앱이 나왔어요! 미리 체험으로 지금 사용해 보세요',
    bantUretim: '{ad} Android 앱을 Google Play에서 만나보세요!',
    bantTest: '{ad} Android 앱이 나왔어요! 미리 체험으로 지금 다운로드하세요',
    bantTaslak: 'Android 앱이 나왔어요! {ad} 곧 출시 — 다른 앱을 먼저 사용해 보세요',
    ctaGor: '앱 보기 →',
    ctaIndir: '지금 다운로드 →',
    etiketVitrin: 'Pingel 모바일 앱 • Android',
    etiketUretim: 'Google Play에서 이용 가능',
    etiketTest: '미리 체험 • 무료',
    etiketTaslak: 'Google Play 출시 예정',
    kisaUretim: '출시됨',
    kisaTest: '미리 체험',
    kisaTaslak: '출시 예정',
    uretimAciklama: '이 앱은 Google Play 스토어에서 누구나 이용할 수 있습니다. 클릭 한 번으로 다운로드하세요.',
    uretimBaslik: 'Google Play에서 다운로드',
    uretimAlt: '{ad} • 무료',
    vitrinAciklama:
      'Google 테스트 그룹에 한 번만 가입하면 비공개 테스트 중인 모든 Pingel 앱을 이용할 수 있습니다. 가입한 뒤 아래에서 원하는 앱을 Google Play에서 다운로드하세요.',
    vitrinKatildi: 'Pingel 테스트 그룹에 가입했습니다',
    vitrinGrupAlt: '클릭 한 번으로 가입 — 비공개 테스트 중인 모든 앱이 바로 열립니다',
    taslakAciklama:
      '{ad} 모바일 앱은 마지막 준비 단계입니다. 지금 테스트 그룹에 가입하면 출시되자마자 가장 먼저 사용해 볼 수 있습니다. 아래의 다른 앱은 지금 바로 다운로드할 수 있습니다.',
    taslakKatildi: '미리 체험 그룹에 가입했습니다',
    taslakKatil: 'Pingel 미리 체험 그룹 가입',
    taslakGrupAlt: '클릭 한 번으로 가입 — 출시 후 {ad} 앱과 다른 앱을 바로 이용할 수 있습니다',
    testAciklama:
      'Google Play 비공개 테스트는 간단한 2단계입니다. 먼저 클릭 한 번으로 테스트 그룹에 가입한 다음 Play 스토어 링크를 여세요.',
    testKatildi: '테스트 그룹에 가입했습니다(그룹 보기)',
    adim1: '1단계: Pingel 테스트 그룹 가입',
    adim1Alt: '열리는 Google 페이지에서 그룹 가입을 선택하세요 — 모든 앱이 바로 열립니다',
    adim2: '2단계: Google Play에서 다운로드',
    adim2Alt: '그룹에 가입한 뒤 테스터로 참여하고 앱을 다운로드하세요',
    zatenKatildim: '이미 그룹에 가입했습니다',
    tumUygulamalar: '모든 Android 앱',
    digerUygulamalar: '다른 앱',
    tekGrup: '그룹 하나로 모든 앱 이용',
    vitrinAd: 'Pingel Android 앱',
    vitrinAlt: 'Google Play 출시 앱과 미리 체험 중인 모든 모바일 앱',
  },
  zh: {
    bolge: '移动应用公告',
    bantKapat: '关闭应用公告',
    pencereKapat: '关闭窗口',
    rozetVitrin: 'ANDROID 应用',
    rozetUretim: '已上架 GOOGLE PLAY',
    rozetTest: '抢先体验',
    rozetTaslak: '移动应用',
    bantVitrin: '{ad} Android 应用已推出！立即抢先体验',
    bantUretim: '{ad} Android 应用已上架 Google Play!',
    bantTest: '{ad} Android 应用已推出！立即下载，抢先体验',
    bantTaslak: '我们的 Android 应用已推出！{ad} 即将上线 — 先试试其他应用',
    ctaGor: '查看应用 →',
    ctaIndir: '立即下载 →',
    etiketVitrin: 'Pingel 移动应用 • Android',
    etiketUretim: '已上架 Google Play',
    etiketTest: '抢先体验 • 免费',
    etiketTaslak: '即将上架 Google Play',
    kisaUretim: '已上架',
    kisaTest: '抢先体验',
    kisaTaslak: '即将推出',
    uretimAciklama: '该应用已在 Google Play 商店向所有人开放，一键即可下载。',
    uretimBaslik: '从 Google Play 下载',
    uretimAlt: '{ad} • 免费',
    vitrinAciklama: '只需加入一次我们的 Google 测试群组，即可使用所有处于封闭测试阶段的 Pingel 应用，然后从 Google Play 下载下方任意应用。',
    vitrinKatildi: '您已加入 Pingel 测试群组',
    vitrinGrupAlt: '一键加入 — 立即解锁所有封闭测试应用',
    taslakAciklama: '{ad} 移动应用已进入最后准备阶段。现在加入测试群组，上线后即可率先体验；下方的其他应用现在就可以下载。',
    taslakKatildi: '您已加入抢先体验群组',
    taslakKatil: '加入 Pingel 抢先体验群组',
    taslakGrupAlt: '一键加入 — {ad} 上线后即可使用，其他应用立即可用',
    testAciklama: 'Google Play 封闭测试只需 2 步：先一键加入我们的测试群组，再打开 Play 商店链接。',
    testKatildi: '您已加入测试群组（查看群组）',
    adim1: '第 1 步：加入 Pingel 测试群组',
    adim1Alt: '在打开的 Google 页面选择“加入群组” — 立即解锁我们的所有应用',
    adim2: '第 2 步：从 Google Play 下载',
    adim2Alt: '加入群组后，选择成为测试人员并下载应用',
    zatenKatildim: '我已加入群组',
    tumUygulamalar: '我们的所有 Android 应用',
    digerUygulamalar: '我们的其他应用',
    tekGrup: '加入一个群组即可全部解锁',
    vitrinAd: 'Pingel Android 应用',
    vitrinAlt: '我们在 Google Play 上架和处于抢先体验阶段的所有移动应用',
  },
};

// Türkçesi katalog.json'daki altBaslik alanıdır.
const UYGULAMA_ALT_BASLIKLARI = {
  imposterspy: {
    en: 'Secret spy party game to play with friends on one phone',
    de: 'Geheimes Spion-Partyspiel für Freunde auf einem einzigen Handy',
    fr: 'Jeu de soirée d’espion secret, entre amis sur un seul téléphone',
    es: 'Juego de fiesta de espías secretos para amigos con un solo móvil',
    pt: 'Jogo de festa de espião secreto para jogar com amigos em um só celular',
    ru: 'Игра для компании про тайного шпиона на одном телефоне',
    ar: 'لعبة جماعية عن الجاسوس السري مع الأصدقاء على هاتف واحد',
    hi: 'एक ही फ़ोन पर दोस्तों के साथ खेलने वाला गुप्त जासूस पार्टी गेम',
    ja: '1台のスマホで友達と遊べる、スパイ探しパーティーゲーム',
    ko: '휴대전화 한 대로 친구들과 즐기는 스파이 찾기 파티 게임',
    zh: '一部手机即可与朋友同玩的卧底聚会游戏',
  },
  belliolmaz: {
    en: 'Reflex, memory and brain games, now on your phone',
    de: 'Reflex-, Gedächtnis- und Denkspiele, jetzt auf deinem Handy',
    fr: 'Jeux de réflexes, de mémoire et de logique, désormais sur votre téléphone',
    es: 'Juegos de reflejos, memoria e ingenio, ahora en tu móvil',
    pt: 'Jogos de reflexo, memória e raciocínio, agora no seu celular',
    ru: 'Игры на реакцию, память и логику теперь в телефоне',
    ar: 'ألعاب سرعة البديهة والذاكرة والذكاء الآن على هاتفك',
    hi: 'रिफ़्लेक्स, याददाश्त और दिमाग़ी खेल अब आपके फ़ोन पर',
    ja: '反射神経・記憶力・頭脳ゲームがスマホで遊べます',
    ko: '순발력, 기억력, 두뇌 게임을 이제 휴대전화에서',
    zh: '反应、记忆和益智游戏，现在手机上就能玩',
  },
  bebistan: {
    en: 'Growth percentiles, sleep and feeding log, vaccine tracking',
    de: 'Wachstumsperzentile, Schlaf- und Fütterprotokoll, Impfübersicht',
    fr: 'Percentiles de croissance, journal de sommeil et de repas, suivi des vaccins',
    es: 'Percentiles de crecimiento, registro de sueño y tomas, control de vacunas',
    pt: 'Percentis de crescimento, diário de sono e alimentação, controle de vacinas',
    ru: 'Перцентили роста и веса, дневник сна и кормлений, учёт прививок',
    ar: 'مئينات الطول والوزن، سجل النوم والتغذية، ومتابعة اللقاحات',
    hi: 'लंबाई-वज़न परसेंटाइल, नींद और आहार डायरी, टीकों का हिसाब',
    ja: '身長・体重パーセンタイル、睡眠・授乳記録、予防接種の管理',
    ko: '키·몸무게 백분위, 수면·수유 기록, 예방접종 관리',
    zh: '身高体重百分位、睡眠与喂养记录、疫苗追踪',
  },
  dolandiricivar: {
    en: 'Check suspicious links, phone numbers and IBANs in seconds',
    de: 'Verdächtige Links, Telefonnummern und IBANs in Sekunden prüfen',
    fr: 'Vérifiez en quelques secondes liens, numéros et IBAN suspects',
    es: 'Comprueba en segundos enlaces, teléfonos e IBAN sospechosos',
    pt: 'Verifique links, telefones e IBANs suspeitos em segundos',
    ru: 'Проверка подозрительных ссылок, номеров и IBAN за секунды',
    ar: 'افحص الروابط وأرقام الهواتف وأرقام IBAN المشبوهة في ثوانٍ',
    hi: 'संदिग्ध लिंक, फ़ोन नंबर और IBAN कुछ सेकंड में जाँचें',
    ja: '不審なリンク・電話番号・IBANを数秒でチェック',
    ko: '의심스러운 링크, 전화번호, IBAN을 몇 초 만에 확인',
    zh: '几秒内核查可疑链接、电话号码和 IBAN',
  },
  enakillitercih: {
    en: 'University choice tool for Türkiye’s YKS exam: latest base scores and career test',
    de: 'Studienwahl-Hilfe für die türkische YKS-Prüfung: aktuelle Mindestpunkte und Berufstest',
    fr: 'Choix d’université pour l’examen turc YKS : scores minimaux à jour et test métier',
    es: 'Elección de universidad para el examen turco YKS: notas de corte y test vocacional',
    pt: 'Escolha de universidade para o exame turco YKS: notas de corte e teste vocacional',
    ru: 'Выбор вуза для турецкого экзамена YKS: проходные баллы и профориентационный тест',
    ar: 'أداة اختيار الجامعة لامتحان YKS التركي: أحدث الحدود الدنيا للدرجات واختبار مهني',
    hi: 'तुर्की की YKS परीक्षा के लिए विश्वविद्यालय चयन: ताज़ा कट-ऑफ़ अंक और करियर टेस्ट',
    ja: 'トルコの大学入試YKS向け志望校選び：最新の合格最低点と職業適性テスト',
    ko: '튀르키예 대입 시험 YKS 지원 도우미: 최신 합격선과 직업 적성 검사',
    zh: '土耳其 YKS 高考志愿工具：最新录取分数线与职业测试',
  },
  unitverse: {
    en: 'Professional unit converter and smart calculation tools',
    de: 'Professioneller Einheitenumrechner und smarte Rechenwerkzeuge',
    fr: 'Convertisseur d’unités professionnel et outils de calcul intelligents',
    es: 'Conversor de unidades profesional y herramientas de cálculo inteligentes',
    pt: 'Conversor de unidades profissional e ferramentas de cálculo inteligentes',
    ru: 'Профессиональный конвертер единиц и умные калькуляторы',
    ar: 'محوّل وحدات احترافي وأدوات حساب ذكية',
    hi: 'पेशेवर यूनिट कन्वर्टर और स्मार्ट कैलकुलेशन टूल',
    ja: '本格的な単位換算とスマートな計算ツール',
    ko: '전문 단위 변환기와 스마트 계산 도구',
    zh: '专业单位换算与智能计算工具',
  },
  belliolur: {
    en: '270+ free calculators and office tools in one app',
    de: 'Über 270 kostenlose Rechner und Office-Tools in einer App',
    fr: 'Plus de 270 calculateurs et outils de bureau gratuits en une appli',
    es: 'Más de 270 calculadoras y herramientas de oficina gratis en una app',
    pt: 'Mais de 270 calculadoras e ferramentas de escritório grátis em um app',
    ru: 'Более 270 бесплатных калькуляторов и офисных инструментов в одном приложении',
    ar: 'أكثر من 270 حاسبة وأداة مكتبية مجانية في تطبيق واحد',
    hi: 'एक ही ऐप में 270+ मुफ़्त कैलकुलेटर और ऑफ़िस टूल',
    ja: '270以上の無料計算ツールとオフィスツールを1つのアプリに',
    ko: '270개 이상의 무료 계산기와 사무 도구를 앱 하나로',
    zh: '一个应用集成 270 多个免费计算器和办公工具',
  },
  niyaz: {
    en: 'Ask for prayers and complete the Quran together; duas and tasbih included',
    de: 'Um Gebete bitten und gemeinsam den Koran vollenden; mit Bittgebeten und Tasbih',
    fr: 'Demandez des prières et achevez ensemble la lecture du Coran ; douas et tasbih inclus',
    es: 'Pide oraciones y completa el Corán en grupo; incluye duas y tasbih',
    pt: 'Peça orações e complete o Alcorão em grupo; inclui duás e tasbih',
    ru: 'Просите о дуа и читайте хатм вместе; внутри дуа и тасбих',
    ar: 'اطلب الدعاء واختم القرآن مع الآخرين؛ مع الأدعية والتسبيح',
    hi: 'दुआ की गुज़ारिश करें और मिलकर क़ुरआन ख़त्म करें; दुआएँ और तस्बीह भी',
    ja: '祈りをお願いし、みんなでクルアーンを読了。ドゥアーとタスビーフも収録',
    ko: '기도를 부탁하고 함께 쿠란을 완독하세요. 두아와 타스비흐 포함',
    zh: '请求祈祷、共同诵完《古兰经》，并内置祷词与赞珠计数',
  },
  testmakerpro: {
    en: 'Create tests and scan answer sheets with your phone camera',
    de: 'Tests erstellen und Antwortbögen mit der Handykamera auswerten',
    fr: 'Créez des tests et lisez les feuilles de réponses avec l’appareil photo',
    es: 'Crea exámenes y lee las hojas de respuestas con la cámara del móvil',
    pt: 'Crie provas e leia os gabaritos com a câmera do celular',
    ru: 'Создавайте тесты и сканируйте бланки ответов камерой телефона',
    ar: 'أنشئ الاختبارات وامسح أوراق الإجابة بكاميرا هاتفك',
    hi: 'टेस्ट बनाएँ और फ़ोन के कैमरे से उत्तर पत्रक स्कैन करें',
    ja: 'テストを作成し、マークシートをスマホのカメラで読み取り',
    ko: '시험을 만들고 휴대전화 카메라로 답안지를 스캔하세요',
    zh: '制作试卷，用手机摄像头识别答题卡',
  },
  essah: {
    en: 'Live quiz you join from your phone with a PIN',
    de: 'Live-Quiz, dem du per PIN auf dem Handy beitrittst',
    fr: 'Quiz en direct à rejoindre depuis votre téléphone avec un code PIN',
    es: 'Concurso en directo al que te unes desde el móvil con un PIN',
    pt: 'Quiz ao vivo em que você entra pelo celular com um PIN',
    ru: 'Живая викторина: подключайтесь с телефона по PIN-коду',
    ar: 'مسابقة معلومات مباشرة تنضم إليها من هاتفك برمز PIN',
    hi: 'लाइव क्विज़, जिसमें आप फ़ोन से PIN डालकर शामिल होते हैं',
    ja: 'スマホからPINで参加するライブクイズ',
    ko: '휴대전화에서 PIN으로 참여하는 실시간 퀴즈',
    zh: '用手机输入 PIN 码即可参加的实时知识竞赛',
  },
  okulza: {
    en: 'Attendance, announcements, exams and parent contact; your school in your pocket',
    de: 'Anwesenheit, Mitteilungen, Prüfungen und Elternkontakt; deine Schule in der Tasche',
    fr: 'Présences, annonces, examens et contact avec les parents ; l’école dans votre poche',
    es: 'Asistencia, avisos, exámenes y contacto con las familias; tu escuela en el bolsillo',
    pt: 'Presença, avisos, provas e contato com os pais; sua escola no bolso',
    ru: 'Посещаемость, объявления, экзамены и связь с родителями; школа в кармане',
    ar: 'الحضور والإعلانات والامتحانات والتواصل مع الأهل؛ مدرستك في جيبك',
    hi: 'हाज़िरी, सूचनाएँ, परीक्षाएँ और अभिभावकों से संपर्क; स्कूल आपकी जेब में',
    ja: '出欠・お知らせ・試験・保護者連絡。学校をポケットに',
    ko: '출석, 공지, 시험, 학부모 소통까지. 주머니 속 학교',
    zh: '考勤、通知、考试和家长沟通，把学校装进口袋',
  },
  sivis: {
    en: 'A stage where the whole world sees one message at the same time',
    de: 'Eine Bühne, auf der die ganze Welt gleichzeitig eine einzige Botschaft sieht',
    fr: 'Une scène où le monde entier voit un seul message au même moment',
    es: 'Un escenario donde todo el mundo ve un único mensaje a la vez',
    pt: 'Um palco onde o mundo inteiro vê uma única mensagem ao mesmo tempo',
    ru: 'Сцена, где весь мир одновременно видит одно сообщение',
    ar: 'منصة يرى فيها العالم كله رسالة واحدة في اللحظة نفسها',
    hi: 'एक मंच, जहाँ पूरी दुनिया एक ही समय पर एक ही संदेश देखती है',
    ja: '世界中が同じ瞬間にひとつの言葉を見るステージ',
    ko: '전 세계가 같은 순간 하나의 메시지를 보는 무대',
    zh: '让全世界在同一时刻看到同一句话的舞台',
  },
  masippos: {
    en: 'Orders, tables and kitchen display for restaurants and cafés',
    de: 'Bestellungen, Tische und Küchenanzeige für Restaurants und Cafés',
    fr: 'Commandes, tables et écran cuisine pour restaurants et cafés',
    es: 'Comandas, mesas y pantalla de cocina para restaurantes y cafeterías',
    pt: 'Comandas, mesas e tela de cozinha para restaurantes e cafés',
    ru: 'Заказы, столики и кухонный экран для ресторанов и кафе',
    ar: 'الطلبات والطاولات وشاشة المطبخ للمطاعم والمقاهي',
    hi: 'रेस्तराँ और कैफ़े के लिए ऑर्डर, टेबल और किचन स्क्रीन',
    ja: 'レストランやカフェ向けの注文・テーブル管理とキッチン画面',
    ko: '레스토랑과 카페를 위한 주문, 테이블, 주방 화면',
    zh: '面向餐厅和咖啡馆的点单、桌台与后厨屏幕',
  },
};

function dilSec(doc = globalThis.document, nav = globalThis.navigator) {
  const ham = doc?.documentElement?.lang?.trim() || nav?.language || '';
  const kod = String(ham).toLowerCase().split(/[-_]/)[0];
  return Object.prototype.hasOwnProperty.call(METINLER, kod) ? kod : YEDEK_DIL;
}

function metinSec(dil) {
  return METINLER[dil] || METINLER[YEDEK_DIL];
}

// Ad, sağdan sola metinde kendi yönünü korur (sondaki "?" başa kaymaz).
function adYerlestir(kalip, ad) {
  return kalip.replace('{ad}', () => `\u2068${ad}\u2069`);
}

function dilYonu(dil) {
  return dil === 'ar' ? 'rtl' : 'ltr';
}

// Türkçe dışındaki dillerde Türkçe açıklama taşıyan mağaza adı yerine kısa marka adı.
function uygulamaAdiSec(uygulama, dil) {
  if (uygulama.durum === 'vitrin') return metinSec(dil).vitrinAd;
  return dil === 'tr' ? uygulama.ad : uygulama.kisaAd || uygulama.ad;
}

function altBaslikSec(uygulama, dil) {
  if (uygulama.durum === 'vitrin') return metinSec(dil).vitrinAlt;
  if (dil === 'tr') return uygulama.altBaslik || '';
  const ceviriler = UYGULAMA_ALT_BASLIKLARI[uygulama.id];
  return ceviriler?.[dil] || ceviriler?.[YEDEK_DIL] || uygulama.altBaslik || '';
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
/* Harf aralığı bitişik yazılan Arapça ve Hintçede harfleri koparır. */
:is([lang="ar"], [lang="hi"]) :is(.bant-rozet, .ana-etiket) { letter-spacing: 0; }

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
  padding-block: 9px;
  padding-inline: 14px 44px;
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
  inset-inline-end: 8px;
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
  inset-inline-end: 14px;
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
  padding-inline-end: 34px;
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
  text-align: start;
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
  text-align: start;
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
  .bant-ic { padding-block: 8px; padding-inline: 10px 38px; gap: 6px; }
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

function ustBantOlustur({ katalog, aktifUygulama, dil, onAc, onKapat }) {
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

// Modal ve çapraz tanıtım DOM oluşturucusu (XSS güvenli, saf createElement/textContent).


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

function modalIcerikDoldur(modal, { katalog, secili, katildi, dil, onKapat, onGrubaTikla, onUygulamaSec }) {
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

  baslat(VARSAYILAN_KATALOG);

})();

