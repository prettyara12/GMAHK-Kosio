// Konsistensi Adventech (docs/05-kualitas §3): tidak ada hex/rgb di luar token
// dan tidak ada font selain Lato/PT Serif. Hanya tokens.css dan fonts.css yang
// boleh memuat nilai warna dan nama font.
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const akar = join(import.meta.dirname, "..", "src");
const DIKECUALIKAN = new Set(["styles/tokens.css", "styles/fonts.css"]);

const ATURAN = [
  { label: "warna hex di luar token", re: /#[0-9a-fA-F]{3,8}\b/ },
  { label: "warna rgb()/hsl() di luar token", re: /\b(?:rgba?|hsla?|oklch)\(/ },
  { label: "font-family di luar token", re: /font-family\s*:(?!\s*var\()/ },
  { label: "kelas font arbitrer", re: /font-\[/ },
];

function telusuri(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entri) => {
    const jalur = join(folder, entri.name);
    if (entri.isDirectory()) return telusuri(jalur);
    return /\.(ts|tsx|css)$/.test(entri.name) ? [jalur] : [];
  });
}

const temuan = [];
for (const jalur of telusuri(akar)) {
  const rel = relative(akar, jalur).replaceAll("\\", "/");
  if (DIKECUALIKAN.has(rel)) continue;
  readFileSync(jalur, "utf8")
    .split("\n")
    .forEach((baris, i) => {
      for (const a of ATURAN) {
        if (a.re.test(baris)) temuan.push(`src/${rel}:${i + 1}: ${a.label}`);
      }
    });
}

if (temuan.length > 0) {
  console.error("Pelanggaran konsistensi Adventech:");
  for (const t of temuan) console.error(`  - ${t}`);
  process.exit(1);
}
console.log("Token konsisten: tidak ada warna atau font di luar token.");
