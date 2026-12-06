import { mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";

const outDir = "public/images/bikes";
mkdirSync(outDir, { recursive: true });

function wheel(x, accent, dark) {
  return `
    <g>
      <circle cx="${x}" cy="335" r="72" fill="#0B0C0E"/>
      <circle cx="${x}" cy="335" r="29" fill="#262B34"/>
      <g stroke="#3A4049" stroke-width="5" stroke-linecap="round">
        <line x1="${x}" y1="305" x2="${x}" y2="365" />
        <line x1="${x - 29}" y1="335" x2="${x + 29}" y2="335" />
        <line x1="${x - 18}" y1="316" x2="${x + 18}" y2="354" />
        <line x1="${x + 18}" y1="316" x2="${x - 18}" y2="354" />
      </g>
      <circle cx="${x}" cy="335" r="7" fill="${accent}" />
    </g>`;
}

function bikeSvg({ body, accent, dark, frame, bg1, bg2 }) {
  const rearX = 185;
  const frontX = 615;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 460" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${bg1}" />
      <stop offset="1" stop-color="${bg2}" />
    </linearGradient>
  </defs>
  <rect width="800" height="460" fill="url(#bg)" />
  <circle cx="400" cy="222" r="158" fill="#1B1D22" />
  <circle cx="400" cy="222" r="116" fill="#22252B" />
  <ellipse cx="400" cy="372" rx="275" ry="13" fill="#000000" opacity="0.45" />
  <rect y="400" width="800" height="60" fill="#0B0C0E" />
  ${wheel(rearX, accent, dark)}
  ${wheel(frontX, accent, dark)}
  <path d="M252 302 Q185 294 152 272" stroke="${frame}" stroke-width="9" fill="none" stroke-linecap="round" />
  <path d="M556 252 Q615 242 690 252" stroke="${frame}" stroke-width="10" fill="none" stroke-linecap="round" />
  <rect x="256" y="214" width="186" height="40" rx="19" fill="${dark}" />
  <rect x="256" y="214" width="186" height="13" rx="6.5" fill="#23262D" />
  <path d="M294 152 C330 106 402 96 460 126 C494 148 500 190 472 222 C442 252 352 256 306 222 C282 196 280 168 294 152 Z" fill="${body}" />
  <path d="M318 138 C344 112 380 104 408 110 C440 118 466 144 456 176 C446 210 366 218 318 186 C296 168 294 148 318 138 Z" fill="none" stroke="${accent}" stroke-width="9" stroke-linecap="round" />
  <rect x="350" y="228" width="120" height="76" rx="13" fill="${dark}" />
  <rect x="350" y="228" width="120" height="34" rx="10" fill="${frame}" />
  <path d="M430 290 L300 352" stroke="#33373F" stroke-width="9" fill="none" stroke-linecap="round" />
  <path d="M430 290 L300 352" stroke="#5A6270" stroke-width="3.5" fill="none" stroke-linecap="round" />
  <path d="M556 302 L570 150" stroke="#262B34" stroke-width="11" stroke-linecap="round" />
  <path d="M582 302 L590 150" stroke="#262B34" stroke-width="11" stroke-linecap="round" />
  <rect x="540" y="114" width="96" height="16" rx="8" fill="${dark}" />
  <rect x="616" y="106" width="26" height="32" rx="8" fill="${dark}" />
  <circle cx="586" cy="168" r="20" fill="${accent}" opacity="0.25" />
  <circle cx="586" cy="168" r="12" fill="${accent}" />
  <rect x="484" y="176" width="18" height="10" rx="5" fill="${dark}" />
</svg>`;
}

const bikes = [
  { slug: "royal-enfield-hunter-350", body: "#E07B26", accent: "#F5A623", dark: "#17191E", frame: "#2B2F38", bg1: "#171A20", bg2: "#0D0E11" },
  { slug: "royal-enfield-classic-350", body: "#4B4B52", accent: "#D6D3D1", dark: "#141519", frame: "#33373F", bg1: "#191A1F", bg2: "#0C0D10" },
  { slug: "royal-enfield-himalayan", body: "#75805F", accent: "#F5A623", dark: "#16181D", frame: "#2B2F38", bg1: "#15181D", bg2: "#0C0D10" },
  { slug: "ktm-duke-200", body: "#1A1A1C", accent: "#DC2626", dark: "#121316", frame: "#33373F", bg1: "#171A20", bg2: "#0D0E11" },
  { slug: "yamaha-mt-15", body: "#1E3A5F", accent: "#FACC15", dark: "#151924", frame: "#2B2F38", bg1: "#171A20", bg2: "#0D0E11" },
  { slug: "tvs-apache-rtr-160", body: "#15803D", accent: "#84CC16", dark: "#121A14", frame: "#2B2F38", bg1: "#141A16", bg2: "#0C0E0B" },
  { slug: "honda-activa-6g", body: "#0F766E", accent: "#22D3EE", dark: "#0E1615", frame: "#2B2F38", bg1: "#121A19", bg2: "#0B0D0C" },
  { slug: "ather-450x", body: "#1E40AF", accent: "#60A5FA", dark: "#111A33", frame: "#2B2F38", bg1: "#141A2E", bg2: "#0C0F1A" },
  { slug: "ola-s1-pro", body: "#374151", accent: "#FBBF24", dark: "#181B21", frame: "#2B2F38", bg1: "#181B21", bg2: "#0E1014" },
  { slug: "tvs-iqube", body: "#65A30D", accent: "#BEF264", dark: "#141A0E", frame: "#2B2F38", bg1: "#161B10", bg2: "#0D1008" },
];

for (const b of bikes) {
  const svg = bikeSvg(b);
  writeFileSync(join(outDir, `${b.slug}.svg`), svg);
  const alt = bikeSvg({
    ...b,
    bg1: "#0A0B0E",
    bg2: "#050507",
    accent: b.accent === "#F5A623" ? "#FFB84D" : "#ffffff",
  });
  writeFileSync(join(outDir, `${b.slug}-alt.svg`), alt);
}

console.log("Generated", bikes.length * 2, "bike images");
