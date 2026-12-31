// Shadow DOM içi modal, 2 adımlı katılım ve çapraz tanıtım kartları stilleri.

export function modalStilOlustur() {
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
