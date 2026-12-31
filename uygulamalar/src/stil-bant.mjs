// Shadow DOM içi üst duyuru bandı stilleri ve animasyonları.

export function bantStilOlustur(renk1, renk2) {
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
