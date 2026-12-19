import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import type { Contribution } from "../data/contributions";

export interface OgCardOptions {
  titleLines: [string, string];
  summary: string;
  rows: Contribution[];
}

const FONT_DIR = path.resolve(process.cwd(), "src/assets/fonts");
const FONT_FILES = [
  path.join(FONT_DIR, "Lato-Regular.ttf"),
  path.join(FONT_DIR, "LiberationMono-Regular.ttf"),
  path.join(FONT_DIR, "LiberationMono-Bold.ttf"),
];

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function truncate(value: string, maxChars: number): string {
  if (value.length <= maxChars) return value;
  return `${value.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

function formatWin(value: string, maxChars: number): string {
  if (value.length <= maxChars) return value;
  // Prefer dropping trailing parenthetical detail (e.g. "(0–12 B)" or "(9.5k → 76.5k ops/s)")
  const withoutParen = value.replace(/\s*\([^)]*\)\s*$/, "").trim();
  if (withoutParen.length <= maxChars) return withoutParen;
  // Otherwise, if split by " / ", use the headline first metric if it fits cleanly
  const firstSegment = withoutParen.split(" / ")[0]?.trim();
  if (firstSegment && firstSegment.length <= maxChars) return firstSegment;
  return truncate(withoutParen, maxChars);
}

export function renderOgPng({
  titleLines,
  summary,
  rows,
}: OgCardOptions): Uint8Array {
  const displayRows = rows.slice(0, 3);
  const rowHeight = 62;
  const rowsStartY = 392;

  const rowsMarkup = displayRows
    .map((item, index) => {
      const y = rowsStartY + index * rowHeight;
      const winText = formatWin(item.win, 34);
      const maxLeftChars = Math.max(
        30,
        Math.floor((1040 - winText.length * 12.8 - 44) / 9.8),
      );
      const leftText = truncate(
        `${item.repo}#${item.prNumber} — ${item.title}`,
        maxLeftChars,
      );
      const divider =
        index < displayRows.length - 1
          ? `<line x1="80" y1="${y + 42}" x2="1120" y2="${y + 42}" stroke="#e0e0e0" stroke-width="1" />`
          : "";

      return `
        <text x="80" y="${y + 18}" font-family="Lato" font-size="22" fill="#060606">${escapeXml(leftText)}</text>
        <text x="1120" y="${y + 18}" text-anchor="end" font-family="Liberation Mono" font-weight="700" font-size="21" fill="#263fa9">${escapeXml(winText)}</text>
        ${divider}
      `;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fefefe" />

  <!-- Top bar -->
  <g transform="translate(80, 68)">
    <rect width="24" height="24" fill="#263fa9" />
    <path d="M3.75 17.25L9 12L12.75 14.25L18.75 6.75" fill="none" stroke="#fefefe" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter" />
    <rect x="17.25" y="5.25" width="3" height="3" fill="#fefefe" />
  </g>
  <text x="116" y="88" font-family="Liberation Mono" font-size="22" fill="#060606">ossperf.com</text>
  <text x="1120" y="88" text-anchor="end" font-family="Liberation Mono" font-size="21" fill="#525252">Daniel Lockyer</text>
  <line x1="80" y1="116" x2="1120" y2="116" stroke="#e0e0e0" stroke-width="1" />

  <!-- Headline -->
  <text x="80" y="212" font-family="Lato" font-size="64" letter-spacing="-1.6" fill="#060606">${escapeXml(titleLines[0])}</text>
  <text x="80" y="282" font-family="Lato" font-size="64" letter-spacing="-1.6" fill="#060606">${escapeXml(titleLines[1])}</text>

  <!-- Summary -->
  <text x="80" y="334" font-family="Liberation Mono" font-size="22" fill="#525252">${escapeXml(summary)}</text>

  <!-- Strong rule -->
  <line x1="80" y1="366" x2="1120" y2="366" stroke="#060606" stroke-width="1.5" />

  <!-- Highlight rows -->
  ${rowsMarkup}
</svg>`;

  const resvg = new Resvg(svg, {
    fitTo: {
      mode: "width",
      value: 1200,
    },
    font: {
      fontFiles: FONT_FILES,
      loadSystemFonts: false,
      defaultFontFamily: "Lato",
    },
  });

  return resvg.render().asPng();
}
