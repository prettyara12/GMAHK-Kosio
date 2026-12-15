// Gagal bila ada berkas .js/.jsx/.mjs/.cjs di src/ (ADR-001: src/ hanya TypeScript).
import { readdirSync } from "node:fs";
import { join, relative } from "node:path";

const akar = join(import.meta.dirname, "..", "src");
const dilarang = /\.(js|jsx|mjs|cjs)$/;

function telusuri(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entri) => {
    const jalur = join(folder, entri.name);
    if (entri.isDirectory()) return telusuri(jalur);
    return dilarang.test(entri.name) ? [jalur] : [];
  });
}

const pelanggaran = telusuri(akar);
if (pelanggaran.length > 0) {
  console.error("Berkas JavaScript tidak boleh ada di src/ (ADR-001):");
  for (const jalur of pelanggaran) console.error(`  - ${relative(process.cwd(), jalur)}`);
  process.exit(1);
}
console.log("src/ bebas berkas JavaScript.");
