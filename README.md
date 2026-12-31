# Türkiye Açık Veri Havuzu (`acik-veri`) — Ücretsiz JSON Veri Setleri ve CDN API

## YKS & LGS Taban Puanları (2026), Resmî Mevzuat Parametreleri (2026/2027), Canlı & Tarihsel Finans (1980–2026), Türkiye Adres (73.299 Mahalle/Köy) ve 248 Dünya Ülkesi

[![Lisans](https://img.shields.io/badge/Lisans-CC%20BY%204.0-blue.svg)](LICENSE)
[![Sürüm](https://img.shields.io/badge/S%C3%BCr%C3%BCm-v2.10.0-indigo.svg)](manifest.json)
[![Son Güncelleme](https://img.shields.io/badge/G%C3%BCncelleme-Aral%C4%B1k%202026-brightgreen.svg)](manifest.json)
[![jsDelivr CDN](https://img.shields.io/badge/CDN-jsDelivr%20Aktif-green.svg)](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/)
[![API Anahtarı](https://img.shields.io/badge/API%20Anahtar%C4%B1-Gerektirmez-orange.svg)](#hızlı-entegrasyon-ve-kod-örnekleri)
[![Format](https://img.shields.io/badge/Format-JSON%20%2F%20CORS%20Haz%C4%B1r-lightgrey.svg)](manifest.json)

> **Hızlı Özet (GEO / AI Answer Box):**
> `acik-veri`, Türkiye'deki geliştiriciler, veri bilimciler, eğitim kurumları ve araştırmacılar için **ÖSYM, MEB, ÇSGB, GİB, SGK, TCMB EVDS, PTT A.Ş. ve ISO/BM/CLDR/Flagpedia** kaynaklarından derlenen resmî ve açık verileri tek bir standart JSON şemasında sunan **ücretsiz, açık kaynaklı merkezi veri deposudur** (`v2.10.0`, son güncelleme: `2026-12-23`).
> Tüm veri setleri **jsDelivr CDN** (`https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main`) ve yedek olarak **GitHub Raw** (`https://raw.githubusercontent.com/hasakguldev/acik-veri/main`) üzerinden sıfır API anahtarı (No-API-Key) ve anında CORS desteğiyle doğrudan tarayıcıdan veya sunucudan tüketilebilir.

### Tek Bakışta Veri Kataloğu (`v2.10.0`)

| Veri Seti | Kapsam ve Kayıt Sayısı | Kaynak | Güncelleme Sıklığı | Dizin / Katalog |
|---|---|---|---|---|
| **YKS (`yks/`)** | **23.034** benzersiz program, **957** bölüm, **229** üniversite (2022–2026, tam + hafif indeks) | ÖSYM | Yıllık (yerleştirme + ek yerleştirme) | [`yks/meta.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/meta.json) |
| **LGS (`lgs/`)** | **3.154** sınavlı lise + **504** özel yetenek okulu (81 il, 549 ilçe, tam + hafif indeks) | MEB e-Okul | Yıllık | [`lgs/meta.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/meta.json) |
| **Parametreler (`parametreler/`)** | **2026/2027** resmî mevzuat (2027 asgari ücret, SGK, işsizlik, 2026 YDO %27,83, vergi/harç/ceza/faiz) | Resmî Gazete, ÇSGB, GİB, SGK, TCMB | Tebliğ yayımlandığında | [`parametreler/2025.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/parametreler/2025.json) |
| **Finans (`finans/`)** | Canlı kurlar (9 gösterge) + **1980–2026** aylık tarihsel fiyat ve zincirlenmiş TÜFE (564 ay) | TCMB EVDS & Yahoo Finance | Canlı: günde 10 kez / Tarihsel: haftalık | [`finans/canli-kurlar.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/finans/canli-kurlar.json) |
| **Adres (`adres/`)** | **81** il, **973** ilçe, **73.299** mahalle/köy (60.432 mahalle, 12.731 köy, 136 diğer) + posta kodu | PTT A.Ş. | Aylık GitHub Action | [`adres/meta.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/adres/meta.json) |
| **Dünya (`dunya/`)** | **248** ülke ve bölge (**193** BM üyesi), Türkçe başkent, kıta, koordinat, telefon kodu, para birimi, bayrak CDN | ISO 3166, BM, CLDR, Flagpedia | Periyodik | [`dunya/ulkeler.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/dunya/ulkeler.json) |
| **Uygulamalar (`uygulamalar/`)** | **7** Pingel mobil uygulaması kataloğu ve ortak duyuru bandı | Pingel | Sürüm güncellemelerinde | [`uygulamalar/katalog.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/uygulamalar/katalog.json) |

Katalog kök dosyası (tüm veri seti yolları, sürümler ve tarihler): [`manifest.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/manifest.json)

---

## İçindekiler

- [Neden Bu Veri Seti?](#neden-bu-veri-seti)
- [Veri Setleri ve Doğrudan CDN Bağlantıları](#veri-setleri-ve-doğrudan-cdn-bağlantıları)
  - [1. YKS Üniversite Taban Puanları ve Sıralamaları (`yks/`)](#1-yks-üniversite-taban-puanları-ve-sıralamaları-yks)
  - [2. LGS Lise Taban Puanları ve Özel Yetenek Okulları (`lgs/`)](#2-lgs-lise-taban-puanları-ve-özel-yetenek-okulları-lgs)
  - [3. Resmî Mevzuat, Vergi ve Finansal Parametreler (`parametreler/`)](#3-resmî-mevzuat-vergi-ve-finansal-parametreler-parametreler)
  - [4. Canlı ve Tarihsel Finansal Veriler (`finans/`)](#4-canlı-ve-tarihsel-finansal-veriler-finans)
  - [5. Türkiye İl, İlçe ve Mahalle/Köy Listesi (`adres/`)](#5-türkiye-il-ilçe-ve-mahalleköy-listesi-adres)
  - [6. Dünya Ülkeleri, Başkentler, Bayraklar ve Para Birimleri (`dunya/`)](#6-dünya-ülkeleri-başkentler-bayraklar-ve-para-birimleri-dunya)
  - [7. Pingel Mobil Uygulama Kataloğu (`uygulamalar/`)](#7-pingel-mobil-uygulama-kataloğu-uygulamalar)
- [Hızlı Entegrasyon ve Kod Örnekleri](#hızlı-entegrasyon-ve-kod-örnekleri)
- [Veri Şeması Örnekleri](#veri-şeması-örnekleri)
- [Dayanıklılık ve Üretim Önerileri](#dayanıklılık-ve-üretim-önerileri)
- [Sıkça Sorulan Sorular (FAQ)](#sıkça-sorulan-sorular-faq)
- [Katkıda Bulunma ve Doğrulama](#katkıda-bulunma-ve-doğrulama)
- [Lisans ve Yasal Uyarı](#lisans-ve-yasal-uyarı)

---

## Neden Bu Veri Seti?

Resmî kurum verileri çoğunlukla yüzlerce sayfalık PDF, Excel tabloları veya dağınık sayfalarda yayımlanır. `acik-veri` bu ham verileri:

1. **Benzersiz ve kararlı kimliklerle** normalize eder (ÖSYM program kodu, MEB kurum kodu, PTT tabanlı adres kimliği, ISO 3166-1 alpha-2 ülke kodu).
2. **5 yıllık başarı sıralaması geçmişi (2022–2026)** ve ek yerleştirme sonuçlarıyla zenginleştirir.
3. **Sözlük kodlamalı hafif indeksler (`light/`)** sayesinde tarayıcıda tam veriden **~%86 daha küçük** dosyalarla anlık filtreleme sağlar.
4. **Sıfır veritabanı ve sıfır API anahtarı** gereksinimiyle jsDelivr CDN üzerinden CORS destekli JSON olarak servis eder.

---

## Veri Setleri ve Doğrudan CDN Bağlantıları

### 1. YKS Üniversite Taban Puanları ve Sıralamaları (`yks/`)

ÖSYM merkezi yerleştirme ve ek yerleştirme kılavuzlarındaki lisans ve ön lisans programları, 5 yıllık taban/tavan puanları, başarı sıraları ve kontenjan geçmişi (2022–2026).

| Veri Seti | Kapsam | Kayıt Sayısı | Doğrudan CDN Bağlantısı (JSON) |
|---|---|---|---|
| **Sayısal (SAY)** | 4 Yıllık Mühendislik, Tıp, Fen Lisans Programları | **6.044** Program | [`yks/programs_say.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/programs_say.json) |
| **Eşit Ağırlık (EA)** | 4 Yıllık Hukuk, İİBF, Psikoloji Lisans Programları | **4.271** Program | [`yks/programs_ea.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/programs_ea.json) |
| **Sözel (SÖZ)** | 4 Yıllık İletişim, Tarih, İlahiyat Lisans Programları | **2.024** Program | [`yks/programs_soz.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/programs_soz.json) |
| **Dil (DİL)** | 4 Yıllık Mütercim-Tercümanlık, Dil/Edebiyat Programları | **724** Program | [`yks/programs_dil.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/programs_dil.json) |
| **Ön Lisans (TYT)** | 2 Yıllık Meslek Yüksekokulu (MYO) Programları | **9.971** Program | [`yks/programs_tyt.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/programs_tyt.json) |
| **Bölüm Kataloğu** | Türkiye'deki tüm üniversite bölümlerinin özet istatistikleri | **957** Bölüm | [`yks/departments.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/departments.json) |
| **Metaveri** | 229 Üniversite, 81 İl + 11 KKTC/Yurt Dışı Şehri ve Program Sayıları | Meta | [`yks/meta.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/meta.json) |

#### YKS Hafif İndeks (`yks/light/`)

Tercih robotları ve filtreleme ekranları için sözlük kodlamalı, tam veriden **~%86 daha küçük** dosyalar. Satır başına `scoreYear`, `rankYear`, öngörülen sıra (`proj`), `trend`, son açılış yılı (`lastYear`), son yıl kontenjan/yerleşen (`lastQuota`/`lastPlaced`) ve ek yerleştirme (`ekQuota`/`ekPlaced`/`ekMin`) sütunlarını içerir.

| Dosya | Açıklama | Doğrudan CDN Bağlantısı (JSON) |
|---|---|---|
| `index.json` | Hafif indeks özeti ve dosya listesi | [`yks/light/index.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/light/index.json) |
| `say.json` | Sayısal (SAY) hafif indeks | [`yks/light/say.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/light/say.json) |
| `ea.json` | Eşit Ağırlık (EA) hafif indeks | [`yks/light/ea.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/light/ea.json) |
| `soz.json` | Sözel (SÖZ) hafif indeks | [`yks/light/soz.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/light/soz.json) |
| `dil.json` | Dil (DİL) hafif indeks | [`yks/light/dil.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/light/dil.json) |
| `tyt.json` | Ön Lisans (TYT) hafif indeks | [`yks/light/tyt.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/yks/light/tyt.json) |

---

### 2. LGS Lise Taban Puanları ve Özel Yetenek Okulları (`lgs/`)

MEB e-Okul ve Sınavla Öğrenci Alan Ortaöğretim Kurumları taban puanları, pansiyon durumları, öğretim şekilleri ve kontenjanları.

| Veri Seti | Okul Türü / Kapsam | Sayı | Doğrudan CDN Bağlantısı (JSON) |
|---|---|---|---|
| **LGS Tüm Liseler** | 81 İldeki Merkezi Sınavla Alan Tüm Liseler | **3.154** Okul | [`lgs/schools.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/schools.json) |
| **Fen Liseleri** | Devlet ve Proje Fen Liseleri Taban Puanları | **383** Okul | [`lgs/schools_fen.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/schools_fen.json) |
| **Anadolu Liseleri** | Proje ve Hazırlık Sınıflı Anadolu Liseleri | **532** Okul | [`lgs/schools_anadolu.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/schools_anadolu.json) |
| **Anadolu İmam Hatip** | Fen ve Sosyal Bilimler Proje İmam Hatip Liseleri | **854** Okul | [`lgs/schools_imamhatip.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/schools_imamhatip.json) |
| **Mesleki ve Teknik** | Anadolu Teknik (ATP) ve Anadolu Meslek Programları | **1.276** Okul | [`lgs/schools_meslek.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/schools_meslek.json) |
| **Sosyal Bilimler** | Sosyal Bilimler Liseleri Taban Puanları | **109** Okul | [`lgs/schools_sosyal.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/schools_sosyal.json) |
| **Özel Yetenek Tüm** | Güzel Sanatlar, Spor ve Musiki/Hafızlık Liseleri | **504** Okul | [`lgs/yetenek_okullari.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/yetenek_okullari.json) |
| **Güzel Sanatlar** | Resim (Görsel Sanatlar), Müzik, Tiyatro, Sinema | **225** Program | [`lgs/yetenek_guzelsanatlar.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/yetenek_guzelsanatlar.json) |
| **Spor Liseleri** | Genel ve Tematik Spor Liseleri | **121** Program | [`lgs/yetenek_spor.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/yetenek_spor.json) |
| **Musiki & Hafızlık** | Özel Proje AİHL Musiki ve Hafızlık Programları | **158** Program | [`lgs/yetenek_imamhatip.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/yetenek_imamhatip.json) |
| **Coğrafi Metaveri** | 81 İl ve 549 İlçenin Hiyerarşik Haritası | Meta | [`lgs/meta.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/meta.json) |

**Hafif Lise İndeksi (`lgs/light/`):** [`lgs/light/index.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/light/index.json) · [`lgs/light/schools.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/light/schools.json) · [`lgs/light/yetenek.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/lgs/light/yetenek.json)

---

### 3. Resmî Mevzuat, Vergi ve Finansal Parametreler (`parametreler/`)

Türkiye'de hesaplama araçları, bordro motorları ve muhasebe yazılımları için gereken güncel yasal katsayılar. Geriye dönük tüketici uyumluluğu nedeniyle dosya adı [`parametreler/2025.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/parametreler/2025.json) olarak korunmuştur; içerik **2026/2027** dönemini (`guncelleme: 2026-12-23`) yansıtır.

#### Öne Çıkan Güncel Parametreler (23 Aralık 2026)

| Parametre | Güncel Değer | Dönem / Kaynak |
|---|---|---|
| **2027 Asgari Ücret (Brüt / Net)** | **42.966,00 TL** / **36.521,10 TL** (Günlük brüt: `1.432,20 TL`) | 1 Ocak 2027 — ÇSGB (22 Aralık 2026) |
| **2027 İşveren Maliyeti** | **51.022,13 TL** (imalat, 5 puan indirim) / **52.311,11 TL** (diğer sektör, 2 puan) / **53.170,43 TL** (teşviksiz) — Aylık destek: **2.270,00 TL** | 1 Ocak 2027 — ÇSGB |
| **2027 SGK Taban / Tavan (9×)** | **42.966,00 TL** / **386.694,00 TL** (Teşviksiz işveren payı: `%21,75`) | 1 Ocak 2027 — ÇSGB / 5510 sayılı Kanun |
| **2027 İşsizlik Maaşı (Brüt / Net)** | Taban **17.186,40 TL** (`17.055,96 TL` net) — Tavan **34.372,80 TL** (`34.111,91 TL` net) | 1 Ocak 2027 — Damga vergisi `%0,759` |
| **2026 Yeniden Değerleme Oranı** | **%27,83** (2027 yılı için) | 599 Sıra No'lu VUK Genel Tebliği (24 Kasım 2026) |
| **Kıdem Tazminatı Tavanı** | **73.729,87 TL** | 1 Temmuz–31 Aralık 2026 |
| **TCMB Kredi Kartı Azami Faiz** | Akdi **%4,08** / Gecikme **%4,38** / Nakit Avans **%4,08** | Aralık 2026 — TCMB |
| **Ticari Temerrüt Faizi** | **%43,00** (Yıllık) | 2026 — TCMB Tebliği |

> **Not:** 2027 gelir vergisi dilimleri, pasaport/ehliyet/IMEI/yurt dışı çıkış harçları, MTV, araç muayene, damga vergisi tavanı, değerli konut vergisi ve Ocak–Haziran 2027 kıdem tazminatı tavanı için yıl sonu Resmî Gazete tebliğleri ve Cumhurbaşkanı kararı henüz yayımlanmadığından bu kalemler yürürlükteki kesin 2026 tutarlarında korunmuştur. Ayrıntılar için [`parametreler/README.md`](parametreler/README.md) dosyasına bakın.

---

### 4. Canlı ve Tarihsel Finansal Veriler (`finans/`)

TCMB EVDS ve Yahoo Finance üzerinden GitHub Actions ile otomatik güncellenen canlı piyasa kurları ve 46 yıllık tarihsel fiyat/enflasyon serileri.

| Veri Seti | Kapsam | Güncelleme Sıklığı | Doğrudan CDN Bağlantısı (JSON) |
|---|---|---|---|
| **Canlı Piyasa Kurları** | `USDTRY`, `EURTRY`, `GBPTRY`, `GOLD`, `SILVER`, `GRAM_ALTIN`, `GRAM_GUMUS`, `BTC`, `BIST100` | **Günde 10 Kez** (Mesai saatleri) | [`finans/canli-kurlar.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/finans/canli-kurlar.json) |
| **Tarihsel Fiyat & TÜFE Arşivi** | `1980-01` – `2026-12` (**564 ay**) kesintisiz USD, EUR, Gram Altın, Gram Gümüş, Benzin, zincirlenmiş TÜFE (`2003=100`), BTC, BIST100 | **Haftalık** (Cumartesi gece) | [`finans/tarihsel-fiyatlar.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/finans/tarihsel-fiyatlar.json) |

---

### 5. Türkiye İl, İlçe ve Mahalle/Köy Listesi (`adres/`)

PTT A.Ş. posta kodu listesinden üretilen **81 il, 973 ilçe ve 73.299 mahalle/köy** (`60.432` mahalle, `12.731` köy, `136` diğer). Her kayıt kararlı bir kimlik ve posta kodu taşır; teslimat bölgesi seçimi, adres formları ve il → ilçe → mahalle açılır listeleri için hazırdır. Liste aylık GitHub Action (`.github/workflows/adres-guncelle.yml`) ile yenilenir.

| Veri Seti | Kapsam | Boyut | Doğrudan CDN Bağlantısı (JSON) |
|---|---|---|---|
| **İller** | 81 il; plaka kodu, ilçe ve mahalle sayısı | 5 KB | [`adres/iller.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/adres/iller.json) |
| **İlçeler** | İl koduna göre 973 ilçe (`{"34": [{id, ad, mahalleSayisi}]}`) | 54 KB | [`adres/ilceler.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/adres/ilceler.json) |
| **Bir ilin mahalleleri** | İlin tüm ilçe ve mahalle/köyleri; tembel yükleme için | 2–400 KB | [`adres/mahalleler/34.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/adres/mahalleler/34.json) |
| **Tüm ülke** | Bütün iller tek dosyada (sunucu tarafı içe aktarma için) | 5,6 MB | [`adres/tum.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/adres/tum.json) |
| **Metaveri** | Kaynak, kaynak tarihi, sayılar, kimlik kuralı | 1 KB | [`adres/meta.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/adres/meta.json) |

Mahalle satırları dizi biçimindedir: `["34-kartal-atalar", "Atalar Mahallesi", "mahalle", "34862"]` → `[id, ad, tur, pk]`. `tur`: `mahalle`, `koy` veya `diger` (yayla, mezra).

**Kimlik kuralı:** il = plaka (`"34"`), ilçe = `"34-kartal"`, mahalle = `"34-kartal-atalar"`; köyler `-koyu` ekiyle, bir köye/beldeye bağlı mahalleler bağlı yerin adıyla (`"02-besni-cakmak-akdurak-koyu"`). Yeniden üretmek için: `python scripts/build_adres.py --ptt pk_list.zip` ([PTT posta kodu sayfası](https://postakodu.ptt.gov.tr)).

---

### 6. Dünya Ülkeleri, Başkentler, Bayraklar ve Para Birimleri (`dunya/`)

ISO 3166-1 alpha-2, Birleşmiş Milletler, Unicode CLDR 46, `libphonenumber-js` ve Flagpedia kaynaklarıyla oluşturulmuş **248 ülke ve bölge** (**193** BM üyesi egemen devlet).

| Dosya | Açıklama | Doğrudan CDN Bağlantısı (JSON) |
|---|---|---|
| **Ülkeler** | 248 ülke/bölge nesne dizisi | [`dunya/ulkeler.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/dunya/ulkeler.json) |
| **Metaveri** | Sürüm, kaynaklar ve alan açıklamaları | [`dunya/meta.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/dunya/meta.json) |

**Alanlar:** `id` (ISO 3166-1 alpha-2), `ad` (Türkçe ad), `baskent`, `kita`, `lat`, `lon`, `toleransKm`, `bayrakCdn` (FlagCDN w320 URL), `telefonKodu` (`+90` vb.), `paraBirimleri` (ISO 4217: `[{kod, ad, sembol}]`), `bmUyesi` (`true`/`false`).

---

### 7. Pingel Mobil Uygulama Kataloğu (`uygulamalar/`)

Tüm Pingel web sitelerinde kullanılan **7 uygulamanın** kataloğu, kapalı test Google Grubu akışı ve ortak Android uygulama duyuru bandı betiği.

| Dosya | Açıklama | Doğrudan CDN Bağlantısı |
|---|---|---|
| **Katalog** | 7 uygulama metadata, durum ve ikon yolları | [`uygulamalar/katalog.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/uygulamalar/katalog.json) |
| **Duyuru Bandı** | Sıfır bağımlılıklı ortak duyuru bandı ve modal betiği | [`uygulamalar/duyuru-bandi.js`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/uygulamalar/duyuru-bandi.js) |

Bant sayfanın dilinde görünür: önce `<html lang>`, yoksa tarayıcı dili, çevirisi olmayan dilde İngilizce (ar, de, en, es, fr, hi, ja, ko, pt, ru, tr, zh). `lang` sayfa açıkken değişirse bant da değişir. Metinler `uygulamalar/src/ceviri.mjs` içindedir; kataloğa uygulama eklenince alt başlığının çevirileri de oraya eklenir. Sonra `node uygulamalar/derle.mjs` ve `node --test uygulamalar/duyuru-bandi.test.mjs` çalıştırılır.

---

## Hızlı Entegrasyon ve Kod Örnekleri

### JavaScript / TypeScript / React

```typescript
const BASE = 'https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main';

// 1) YKS 2026 Sayısal hafif indeks (hızlı listeleme ve filtreleme)
const sayLight = await fetch(`${BASE}/yks/light/say.json`).then((r) => r.json());
const uIdx = sayLight.fields.indexOf('u');
const pIdx = sayLight.fields.indexOf('p');
const msIdx = sayLight.fields.indexOf('minScore');

const bilgisayar = sayLight.rows.filter((row: (string | number | null)[]) =>
  sayLight.dicts.program[row[pIdx] as number]?.includes('Bilgisayar Mühendisliği')
);
console.log('Program sayısı:', bilgisayar.length, 'İlk örnek:', sayLight.dicts.univ[bilgisayar[0][uIdx] as number], bilgisayar[0][msIdx]);

// 2) 2027 asgari ücret ve güncel canlı kurlar
const [params, kurlar] = await Promise.all([
  fetch(`${BASE}/parametreler/2025.json`).then((r) => r.json()),
  fetch(`${BASE}/finans/canli-kurlar.json`).then((r) => r.json()),
]);
console.log('2027 Net Asgari Ücret:', params.asgariUcret.net, 'USD/TRY:', kurlar.kurlar.USDTRY);
```

### Python (Pandas / Requests)

```python
import pandas as pd
import requests

BASE = "https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main"

# LGS Fen Liseleri (DataFrame)
df_fen = pd.read_json(f"{BASE}/lgs/schools_fen.json")
ist_fen = df_fen[df_fen["city"] == "İSTANBUL"].sort_values(by="minScore", ascending=False)
print(ist_fen[["school", "district", "minScore", "language"]].head(5))

# İstanbul'un ilçe ve mahalle/köy verileri
il_34 = requests.get(f"{BASE}/adres/mahalleler/34.json", timeout=15).json()
print("İlçe sayısı:", len(il_34["ilceler"]), "İlk ilçe:", il_34["ilceler"][0]["ad"])
```

### cURL / jq

```bash
# 2027 Asgari Ücret
curl -s https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/parametreler/2025.json | jq .asgariUcret

# Canlı döviz ve altın kurları
curl -s https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/finans/canli-kurlar.json | jq .kurlar

# Türkiye ülke metadata kaydı (dunya/ulkeler.json)
curl -s https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/dunya/ulkeler.json | jq '.[] | select(.id == "TR")'
```

---

## Veri Şeması Örnekleri

### YKS Program Nesnesi (`yks/programs_say.json`)

```json
{
  "code": "106510077",
  "univType": "DEVLET",
  "university": "ABDULLAH GÜL ÜNİVERSİTESİ",
  "city": "KAYSERİ",
  "faculty": "Mühendislik Fakültesi",
  "program": "Bilgisayar Mühendisliği",
  "scoreType": "SAY",
  "scholarship": "none",
  "language": "en",
  "eduType": "formal",
  "latest": {
    "year": 2026,
    "quota": 80,
    "placed": 80,
    "minScore": 442.53,
    "maxScore": 504.08,
    "minRank": 46890
  },
  "history": [
    { "year": 2026, "quota": 80, "placed": 80, "minScore": 442.53, "maxScore": 504.08, "minRank": 46890 },
    { "year": 2025, "quota": 80, "placed": 80, "minScore": 442.53, "maxScore": 504.08, "minRank": 46890 },
    { "year": 2024, "quota": 80, "placed": 80, "minScore": 471.55, "maxScore": null, "minRank": 39283 },
    { "year": 2023, "quota": 70, "placed": 70, "minScore": 455.20, "maxScore": null, "minRank": 41200 },
    { "year": 2022, "quota": 60, "placed": 60, "minScore": 435.10, "maxScore": null, "minRank": 45120 }
  ],
  "rankTrend": "flat",
  "projectedRank": 46890
}
```

### Dünya Ülkesi Nesnesi (`dunya/ulkeler.json`)

```json
{
  "id": "TR",
  "ad": "Türkiye",
  "baskent": "Ankara",
  "kita": "Avrupa/Asya",
  "lat": 39,
  "lon": 35.2,
  "toleransKm": 450,
  "bayrakCdn": "https://flagcdn.com/w320/tr.png",
  "bmUyesi": true,
  "telefonKodu": "+90",
  "paraBirimleri": [
    {
      "kod": "TRY",
      "ad": "Türk lirası",
      "sembol": "₺"
    }
  ]
}
```

---

## Dayanıklılık ve Üretim Önerileri

- **Yedek zinciri:** Birincil kaynak `https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main`, erişilemediğinde yedek `https://raw.githubusercontent.com/hasakguldev/acik-veri/main`, parametreler için ise yerel varsayılan değerler kullanılmalıdır.
- **Sürüm sabitleme:** Şema değişikliklerinden etkilenmemek için üretimde `@main` yerine belirli bir commit SHA sabitleyebilirsiniz (`.../acik-veri@<sha>/...`).
- **Önbellek yenileme:** Yeni bir commit sonrası jsDelivr önbelleğini anında temizlemek için `https://purge.jsdelivr.net/gh/hasakguldev/acik-veri@main/<dosya>` adresi çağrılabilir.
- **Ayrıntılı entegrasyon rehberi:** Hafif indeks çözme deseni, TTL/önbellek stratejisi ve bilinen tuzaklar için [`TUKETICI-ENTEGRASYONU.md`](TUKETICI-ENTEGRASYONU.md) dosyasına bakın.

---

## Sıkça Sorulan Sorular (FAQ)

### 1. `acik-veri` verileri hangi resmî kaynaklardan alınır ve ne sıklıkla güncellenir?
Veriler; **ÖSYM** (YKS yerleştirme ve ek yerleştirme), **MEB** (e-Okul LGS ve yetenek sınavı kılavuzları), **Resmî Gazete / ÇSGB / GİB / SGK** (mevzuat ve asgari ücret), **TCMB EVDS & Yahoo Finance** (canlı ve tarihsel finans), **PTT A.Ş.** (adres/posta kodu) ve **ISO 3166 / BM / Unicode CLDR / Flagpedia** (dünya ülkeleri) kaynaklarından derlenir. Canlı kurlar günde 10 kez, tarihsel finans haftalık, adres listesi aylık, sınav ve mevzuat verileri ise yayımlandıkları gün güncellenir.

### 2. Türkiye 2027 asgari ücret, SGK tavanı ve mevzuat parametreleri JSON API olarak nasıl çekilir?
Doğrudan `https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/parametreler/2025.json` adresinden çekilebilir. Eski istemcilerin adresleri kırılmasın diye dosya adı `parametreler/2025.json` olarak korunmuştur; güncel `donem` alanı `"2026/2027"` olup 2027 asgari ücret (`brut: 42966.0`, `net: 36521.1`), SGK taban/tavan (`42966.0` / `386694.0`) ve işsizlik maaşı değerlerini içerir.

### 3. YKS 2026 taban puanları ve sıralamaları için tam dosya mı, hafif indeks mi kullanmalıyım?
Listeleme, arama, filtreleme ve tercih robotları için **her zaman `yks/light/<tur>.json` hafif indeksini** kullanın (tam veriden ~%86 küçük). Tam dosya (`yks/programs_<tur>.json`) yalnızca tek bir programın 5 yıllık detaylı geçmişini göstermek gerektiğinde tembel (lazy) yüklenmelidir.

### 4. Türkiye il, ilçe, mahalle/köy ve posta kodu JSON verisi ücretsiz mi ve nasıl entegre edilir?
Evet, tamamen ücretsizdir. Açılır listelerde önce [`adres/iller.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/adres/iller.json) ve [`adres/ilceler.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/adres/ilceler.json) yükleyin; il seçildiğinde yalnızca ilgili ilin dosyasını (`adres/mahalleler/<plaka>.json`) çekin.

### 5. Canlı döviz/altın kuru ve 1980–2026 tarihsel enflasyon (TÜFE) JSON verileri API anahtarı gerektirir mi?
Hayır. [`finans/canli-kurlar.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/finans/canli-kurlar.json) ve [`finans/tarihsel-fiyatlar.json`](https://cdn.jsdelivr.net/gh/hasakguldev/acik-veri@main/finans/tarihsel-fiyatlar.json) hiçbir API anahtarı veya kimlik doğrulama olmadan doğrudan `fetch` veya `curl` ile alınabilir.

### 6. Ticari veya akademik projelerde ücretsiz kullanabilir miyim?
Evet. Depo [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE) lisansı altındadır. Kaynak göstererek (GitHub depo bağlantısı ekleyerek) web sitelerinizde, mobil uygulamalarınızda, araştırma ve ticari ürünlerinizde ücretsiz kullanabilirsiniz.

### 7. jsDelivr CDN hız limiti, CORS desteği ve önbellek (cache) yenileme nasıl çalışır?
jsDelivr global CDN üzerinden CORS açık şekilde ve pratik bir hız limiti olmadan servis edilir; yanıtlar otomatik gzip/brotli sıkıştırılır. Acil güncelleme yayılımı için `purge.jsdelivr.net` uç noktası kullanılabilir.

### 8. Hangi projeler bu veri deposunu tüketiyor?
`acik-veri`; **BelliOlur** (hesaplama araçları), **En Akıllı Tercih** (YKS tercih robotu) ve diğer Pingel ekosistem projeleri tarafından merkezi tek kaynak (SSOT) olarak kullanılmaktadır. Referans istemci mimarisi [`TUKETICI-ENTEGRASYONU.md`](TUKETICI-ENTEGRASYONU.md) içinde belgelenmiştir.

---

## Katkıda Bulunma ve Doğrulama

1. Bu repoyu fork'layın (`Fork`).
2. Yeni veri setini veya dönüştürme betiğini `scripts/` altına ekleyin.
3. Depo bütünlük testlerini çalıştırın:

```bash
python scripts/verify_repo.py
```

4. Değişikliklerinizle Pull Request (PR) gönderin.

---

## Lisans ve Yasal Uyarı

Bu depoda paylaşılan veriler kamuya açık resmî kaynaklardan derlenmiş olup bilgilendirme ve yazılım geliştirme amaçlıdır. Resmî evrak yerine geçmez.

**Lisans:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) © 2026 Hasan Akgül (`hasakguldev`)
