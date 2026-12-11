// ============ EDITA TUS DATOS AQUÍ ============
const projects = [
    { title: "ApexDrive Core", art: "apex", img: "",
      live: "https://apex-drive-core.vercel.app",
      repo: "https://github.com/jeraychavesx/ApexDrive-Core" },          // ← cambia por el repo exacto
    { title: "UrbanBarber", art: "barber", img: "",
      live: "https://urban-barber-peach.vercel.app",
      repo: "https://github.com/jeraychavesx/Urban_Barber" },          // ← cambia por el repo exacto
    { title: "Sakura CSS", art: "sakura", img: "",
      live: "https://jeraychavesx.github.io/bootstrap-css/",
      repo: "https://github.com/jeraychavesx/bootstrap-css" },
    { title: "Nuevo Proyecto", art: "nuevo", img: "",
      live: "#", repo: "#" }                              // "#" = botón apagado
];

const skills = ["HTML", "CSS", "JavaScript", "Bootstrap", "C++", "Python", "SQL", "MongoDB", "JSON", "Git", "Ciberseguridad básica", "Mantenimiento"];

// URL que codifica el QR (vacío = la dirección de esta misma página)
const PORTFOLIO_URL = "https://jeraychavesx.github.io/portafolio_jeray_chaves/";
// ==============================================

// ---- Pósters de los proyectos (mismo estilo que el portafolio) ----
const spark = (x, y, s) => `<use href="#spark" transform="translate(${x} ${y}) scale(${s})" fill="#fff"/>`;

const poster = (word, w, icon, label) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<rect width="400" height="250" fill="#070708"/>
<g fill="none" stroke="#ff1a2e" stroke-width="1" opacity=".45" transform="rotate(-20 70 80)"><ellipse cx="70" cy="80" rx="55" ry="30"/><ellipse cx="70" cy="80" rx="90" ry="50"/><ellipse cx="70" cy="80" rx="130" ry="72"/></g>
<path d="M250 0H400V250H170Z" fill="#ff1a2e"/>
<path d="M232 0H246L166 250H152Z" fill="#fff" opacity=".85"/>
<g transform="translate(8 214) skewX(-10)"><text font-family="Anton,Impact,sans-serif" font-size="92" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="none" stroke="#fff" stroke-width="2">${word}</text></g>
<g fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)">${icon}</g>
<g fill="#fff"><circle cx="16" cy="16" r="3"/><circle cx="27" cy="16" r="3"/><circle cx="38" cy="16" r="3"/></g>
<rect x="372" y="206" width="12" height="12" transform="rotate(45 378 212)" fill="#050505" stroke="#fff" stroke-width="2"/>
${spark(372, 34, 1.3)}${spark(214, 124, .8)}${spark(30, 120, .7)}
<text x="12" y="241" fill="#fff" font-family="monospace" font-size="8" letter-spacing="3" opacity=".85">${label}</text></svg>`;

const icons = {
    apex: `<g transform="translate(60 62)"><path d="M0 62Q6 48 30 44L60 30Q74 18 96 18L128 18Q150 28 162 46Q182 48 188 60L188 66L0 66Z"/><path d="M66 40L84 26L124 26L142 44Z"/><circle cx="40" cy="66" r="13"/><circle cx="150" cy="66" r="13"/><path d="M-28 28H-4M-40 44H-12M-22 58H-2"/></g><circle cx="335" cy="64" r="26" stroke-dasharray="100 164" transform="rotate(135 335 64)"/><path d="M335 64L353 46"/>`,
    barber: `<g transform="translate(120 98)"><g transform="rotate(-22)"><path d="M0 -6L96 -1L96 1L0 6Z"/><circle cx="-30" cy="0" r="16"/></g><g transform="rotate(22)"><path d="M0 -6L96 -1L96 1L0 6Z"/><circle cx="-30" cy="0" r="16"/></g><circle r="4" fill="#fff"/></g><clipPath id="bp"><rect x="312" y="28" width="36" height="96" rx="17"/></clipPath><rect x="312" y="28" width="36" height="96" rx="17"/><g clip-path="url(#bp)" stroke-width="5"><path d="M306 50l48-18M306 72l48-18M306 94l48-18M306 116l48-18M306 138l48-18"/></g>`,
    sakura: `<g transform="translate(70 50)"><path d="M-10 14Q80 -6 170 14L164 26L-4 26Z"/><path d="M18 26V92M142 26V92M6 52H154"/><circle cx="80" cy="70" r="22"/></g><path d="M300 40l5 8-5 8-5-8zM345 90l4 7-4 7-4-7zM275 120l4 7-4 7-4-7z" fill="#fff"/>`,
    nuevo: `<rect x="86" y="52" width="148" height="86" rx="8"/><path d="M86 74H234"/><path d="M160 90v34M143 107h34"/><circle cx="100" cy="63" r="2.5" fill="#fff"/><circle cx="111" cy="63" r="2.5" fill="#fff"/><circle cx="122" cy="63" r="2.5" fill="#fff"/><path d="M320 70l5 8-5 8-5-8zM350 110l4 7-4 7-4-7z" fill="#fff"/>`
};

const arts = {
    apex: poster("APEX", 250, icons.apex, "FPV · TELEMETRÍA · ZERO-1"),
    barber: poster("URBAN", 300, icons.barber, "THE CRAFT OF THE CUT"),
    sakura: poster("SAKURA", 350, icons.sakura, "桜 · BOOTSTRAP CSS"),
    nuevo: poster("NEXT", 250, icons.nuevo, "PRÓXIMO UNIVERSO")
};

// ---- Proyectos ----
const on = url => url && url !== "#";
document.getElementById("grid").innerHTML = projects.map((p, i) => {
    const art = p.img ? `<img src="${p.img}" alt="Vista de ${p.title}">` : arts[p.art];
    return `
    <article class="tile" style="--i:${i}">
        <a class="thumb ${on(p.live) ? "" : "off"}" href="${p.live}" target="_blank" rel="noopener" aria-label="Abrir ${p.title}">${art}</a>
        <h3>${p.title}</h3>
        <div class="links">
            <a class="${on(p.live) ? "" : "off"}" href="${p.live}" target="_blank" rel="noopener">Live</a>
            <a class="${on(p.repo) ? "" : "off"}" href="${p.repo}" target="_blank" rel="noopener">Repo</a>
        </div>
    </article>`;
}).join("");

// ---- Habilidades ----
document.getElementById("chips").innerHTML = skills.map(s => `<span>${s}</span>`).join("");

// ---- QR (se genera en el navegador con ./js/qrcode.js) ----
const target = PORTFOLIO_URL || location.href;
document.getElementById("qrLink").href = target;
try {
    const q = qrcode(0, "M");
    q.addData(target);
    q.make();
    const n = q.getModuleCount();
    let d = "";
    for (let r = 0; r < n; r++)
        for (let c = 0; c < n; c++)
            if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
    const svg = document.getElementById("qr");
    svg.setAttribute("viewBox", `0 0 ${n} ${n}`);
    svg.innerHTML = `<path d="${d}" fill="#0a0203"/>`;
} catch (e) {
    document.getElementById("qrLink").hidden = true;
}

// ---- Curvas de nivel de fondo ----
const blob = "M-200 -40C-180 -160 40 -200 160 -120C260 -50 240 100 120 150C0 200 -220 150 -200 -40Z";
document.getElementById("contours").innerHTML = [.35, .65, .95, 1.25, 1.55, 1.85, 2.15].map((k, i) =>
    `<path d="${blob}" transform="translate(600 420) scale(${k})" fill="none" stroke="${i % 2 ? "#fff" : "#ff1a2e"}" stroke-width="1" vector-effect="non-scaling-stroke"/>`
).join("");