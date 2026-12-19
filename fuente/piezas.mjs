// Genera el HTML de cada pieza del perfil (encabezado y tarjetas), en tema claro y oscuro, con los tokens de Floe Ecosystem.
import { writeFileSync } from "node:fs";
const T = {
  claro: { bg: "#fafafa", dot: "#d1d5db", ink: "#111827", ink2: "#374151", muted: "#4b5563", line: "#e5e7eb", card: "#ffffff", accent: "#cc0058", cyan: "#00b8d4", frame: "#ff006e", handleBg: "#ffffff" },
  oscuro: { bg: "#0a0a0a", dot: "#262626", ink: "#ffffff", ink2: "#d1d5db", muted: "#9ca3af", line: "#262626", card: "#141414", accent: "#ff006e", cyan: "#00e5ff", frame: "#ff006e", handleBg: "#0a0a0a" },
};
const fuentes = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500&family=Space+Grotesk:wght@300;500&display=block" rel="stylesheet">`;
const base = (t) => `*{box-sizing:border-box;margin:0}html,body{background:${t.bg}}
.d{font-family:'Space Grotesk',sans-serif;font-weight:500}.s{font-family:Manrope,sans-serif}
.grid{background-color:${t.bg};background-image:radial-gradient(${t.dot} 1.2px,transparent 1.2px);background-size:22px 22px}`;

const encabezado = (t) => `<!doctype html><html><head><meta charset="utf-8">${fuentes}<style>${base(t)}
#p{width:1280px;height:360px;position:relative;overflow:hidden}
.marco{position:absolute;left:64px;top:118px;padding:22px 30px 24px;border:1.5px solid ${t.frame}}
.marco i{position:absolute;width:10px;height:10px;background:${t.handleBg};border:1.5px solid ${t.cyan}}
.capa{position:absolute;left:-1.5px;top:-26px;font:500 13px Manrope;color:${t.frame};letter-spacing:.01em}
.medida{position:absolute;left:50%;bottom:-30px;transform:translateX(-50%);background:${t.frame};color:#fff;font:500 12px Manrope;padding:3px 8px;border-radius:4px;white-space:nowrap}
h1{font-size:64px;line-height:1;letter-spacing:-.04em;color:${t.ink}}
.rol{margin-top:12px;font-size:20px;font-weight:300;color:${t.ink2}}
.nota{position:absolute;width:168px;height:148px;padding:18px 18px;color:#374151;box-shadow:0 2px 4px rgba(10,10,10,.12);font:500 19px/1.3 'Space Grotesk';letter-spacing:-.02em}
.nota small{display:block;font:400 12px Manrope;color:#4b5563;margin-bottom:10px;letter-spacing:0}
svg{position:absolute;left:0;top:0}
</style></head><body><div id="p" class="grid">
<div class="marco"><span class="capa">Frame · florenciaux</span>
<i style="left:-6px;top:-6px"></i><i style="right:-6px;top:-6px"></i><i style="left:-6px;bottom:-6px"></i><i style="right:-6px;bottom:-6px"></i>
<h1 class="d">Florencia Acuña</h1><p class="rol s">Product Designer · Diseño y también construyo</p>
<span class="medida">Remoto · Equipos de distintos países</span></div>
<svg width="1280" height="360"><path d="M580 193 C 640 193, 650 180, 700 180" stroke="${t.muted}" stroke-width="1.5" fill="none"/><circle cx="700" cy="180" r="3.5" fill="${t.cyan}"/></svg>
<div class="nota" style="left:704px;top:108px;background:#fff3a6;transform:rotate(-2deg)"><small>01</small>Productos digitales y MVPs</div>
<div class="nota" style="left:892px;top:116px;background:#ffd6e3;transform:rotate(1.5deg)"><small>02</small>Sistemas de diseño</div>
<div class="nota" style="left:1080px;top:104px;background:#d3f3fa;transform:rotate(-1deg)"><small>03</small>IA aplicada al producto</div>
</div></body></html>`;

const icMcp = (t) => `<svg width="48" height="48" viewBox="0 0 28 28"><rect width="28" height="28" rx="6" fill="#0a0a0a"/><path d="M6.5 19.5 L11.5 14 L15.5 16.5 L21.5 8.5" stroke="#ff006e" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21.5" cy="8.5" r="2.2" fill="#00e5ff"/></svg>`;
const icFloe = () => `<svg width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#0a0a0a"/><rect x="9" y="9" width="13" height="13" fill="#fff3a6"/><rect x="26" y="9" width="13" height="13" fill="#ffd6e3"/><rect x="9" y="26" width="13" height="13" fill="#d3f3fa"/><circle cx="32.5" cy="32.5" r="6.5" fill="#ff006e"/></svg>`;

const tarjeta = (t, { num, ojo, titulo, texto, icono }) => `<!doctype html><html><head><meta charset="utf-8">${fuentes}<style>${base(t)}
html,body{background:transparent!important}#p{width:620px;height:250px;padding:10px}
.c{height:100%;background:${t.card};border:1px solid ${t.line};border-radius:24px;padding:32px 34px;position:relative;box-shadow:0 1px 2px rgba(10,10,10,.04),0 8px 24px rgba(10,10,10,.06)}
.top{display:flex;align-items:center;gap:16px}
.ojo{font:500 12px Manrope;letter-spacing:.08em;text-transform:uppercase;color:${t.accent}}
.n{font:300 15px 'Space Grotesk';color:${t.muted};font-variant-numeric:tabular-nums}
h2{margin-top:22px;font-size:30px;line-height:1.15;letter-spacing:-.03em;color:${t.ink}}
p{margin-top:12px;font:300 16.5px/1.6 Manrope;color:${t.ink2}}
.cue{position:absolute;right:26px;top:26px;width:40px;height:40px;border-radius:999px;border:1px solid ${t.line};display:grid;place-items:center;color:${t.ink}}
</style></head><body><div id="p"><div class="c">
<div class="top">${icono}<div><div class="n">${num}</div><div class="ojo">${ojo}</div></div></div>
<span class="cue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
<h2 class="d">${titulo}</h2><p>${texto}</p></div></div></body></html>`;

const proyectos = {
  mcp: { num: "01", ojo: "Conector MCP · TypeScript", titulo: "datosgobar-mcp", texto: "Los datos abiertos del Estado argentino en Claude, ChatGPT y otros asistentes, con la fuente de cada número.", icono: icMcp() },
  floe: { num: "02", ojo: "Sistema de diseño", titulo: "Floe Ecosystem", texto: "Mi sistema de diseño, documentado en un DESIGN.md listo para usar con IA.", icono: icFloe() },
};
for (const [tema, t] of Object.entries(T)) {
  writeFileSync(new URL(`./encabezado-${tema}.html`, import.meta.url), encabezado(t));
  for (const [k, p] of Object.entries(proyectos)) writeFileSync(new URL(`./${k}-${tema}.html`, import.meta.url), tarjeta(t, p));
}
console.log("ok");
