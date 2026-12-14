// Merkezi uygulama kataloğu yükleyicisi, güvenlik doğrulayıcıları ve durum yardımcıları.

export const ONBELLEK_ANAHTAR = 'pingel.uygulama_katalog.v1';
export const KATILIM_ANAHTAR = 'pingel.test_grubu_katildi.v1';
export const KAPATMA_ANAHTAR = 'pingel.duyuru_kapali_ts.v1';
export const ONBELLEK_SURESI_MS = 60 * 60 * 1000; // 1 saat (durum değişiklikleri hızla yansısın)
export const KAPATMA_SURESI_MS = 24 * 60 * 60 * 1000; // 24 saat

// Security: Yalnızca güvenli https:// adreslerine izin ver (javascript: / data: XSS koruması).
export function guvenliHttpsUrl(deger) {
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
export function gecerliPaketAdi(paket) {
  return typeof paket === 'string' && /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/.test(paket);
}

// Security: Renk değerinin yalnızca güvenli hex kodu olmasını doğrula.
export function guvenliRenk(renk, varsayilan) {
  return typeof renk === 'string' && /^#[0-9a-fA-F]{6}$/.test(renk) ? renk : varsayilan;
}

export function playIndirmeUrl(uygulama) {
  if (!uygulama || !gecerliPaketAdi(uygulama.paket)) return null;
  if (uygulama.durum === 'uretim') {
    return `https://play.google.com/store/apps/details?id=${encodeURIComponent(uygulama.paket)}`;
  }
  if (uygulama.durum === 'kapali_test') {
    return `https://play.google.com/apps/testing/${encodeURIComponent(uygulama.paket)}`;
  }
  return null;
}

export function ikonUrlOlustur(katalog, yol) {
  if (typeof yol !== 'string' || !yol) return null;
  if (/^https:\/\//.test(yol)) return guvenliHttpsUrl(yol);
  const kok = guvenliHttpsUrl(katalog?.cdnKok) || 'https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main';
  const temiz = yol.replace(/^\/+/, '');
  if (temiz.includes('..')) return null;
  return guvenliHttpsUrl(`${kok.replace(/\/+$/, '')}/${temiz}`);
}

export function yerelUygulamaIciMi(win = globalThis) {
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

export function depoOku(anahtar, depo = globalThis.localStorage) {
  try {
    return depo?.getItem(anahtar) ?? null;
  } catch {
    return null;
  }
}

export function depoYaz(anahtar, deger, depo = globalThis.localStorage) {
  try {
    depo?.setItem(anahtar, String(deger));
  } catch {
    // Gizli mod / kota hatası sessizce geçilir
  }
}

export function duyuruKapaliMi(siteId, simdi = Date.now(), depo = globalThis.localStorage) {
  const ham = depoOku(`${KAPATMA_ANAHTAR}.${siteId}`, depo);
  if (!ham) return false;
  const ts = Number(ham);
  return Number.isFinite(ts) && simdi - ts < KAPATMA_SURESI_MS;
}

export function duyuruKapatildiKaydet(siteId, simdi = Date.now(), depo = globalThis.localStorage) {
  depoYaz(`${KAPATMA_ANAHTAR}.${siteId}`, String(simdi), depo);
}

export function grubaKatildiMi(depo = globalThis.localStorage) {
  return depoOku(KATILIM_ANAHTAR, depo) === '1';
}

export function grubaKatildiKaydet(depo = globalThis.localStorage) {
  depoYaz(KATILIM_ANAHTAR, '1', depo);
}

export function siteKimliginiBul(betikEtiketi, doc = globalThis.document, loc = globalThis.location, katalog = null) {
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

export function katalogGecerliMi(veri) {
  return Boolean(
    veri &&
    typeof veri === 'object' &&
    veri.grup &&
    guvenliHttpsUrl(veri.grup.url) &&
    Array.isArray(veri.uygulamalar) &&
    veri.uygulamalar.length > 0
  );
}

export async function guncelKatalogYukle(varsayilanKatalog, fetchFn = globalThis.fetch, depo = globalThis.localStorage) {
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
