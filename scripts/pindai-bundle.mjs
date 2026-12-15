// Gagal bila bundle klien (.next/static) memuat pola rahasia.
// Dijalankan setelah `npm run build` (docs/04-delivery/GIT-WORKFLOW-DAN-CI.md §4,
// docs/03-arsitektur/KEAMANAN-DAN-PRIVASI.md §2 "Rahasia bocor ke bundle").
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const akar = join(import.meta.dirname, "..", ".next", "static");

// Nama variabel server-only (ARSITEKTUR §13) dan pola kunci yang dikenal.
const namaRahasia = [
  "SUPABASE_SECRET_KEY",
  "TURNSTILE_SECRET_KEY",
  "FORM_HMAC_SECRET",
  "REVALIDATE_SECRET",
  "RESEND_API_KEY",
  "VAPID_PRIVATE_KEY",
];
const pola = [
  ...namaRahasia.map((nama) => ({ label: `nama variabel ${nama}`, re: new RegExp(nama) })),
  { label: "secret key Supabase (sb_secret_)", re: /sb_secret_[A-Za-z0-9_-]{8,}/ },
  { label: "JWT service_role Supabase", re: /service_role|c2VydmljZV9yb2xl/ },
  { label: "kunci privat PEM", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
];
// Nilai rahasia sungguhan bila tersedia di lingkungan (mis. CI dengan secret).
for (const nama of namaRahasia) {
  const nilai = process.env[nama];
  if (nilai && nilai.length >= 8) {
    pola.push({ label: `nilai ${nama}`, cocok: (teks) => teks.includes(nilai) });
  }
}

if (!existsSync(akar)) {
  console.error("Folder .next/static tidak ada. Jalankan `npm run build` dulu.");
  process.exit(1);
}

function telusuri(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entri) => {
    const jalur = join(folder, entri.name);
    if (entri.isDirectory()) return telusuri(jalur);
    return /\.(js|mjs|css|json|html|txt|map)$/.test(entri.name) ? [jalur] : [];
  });
}

const temuan = [];
const berkas = telusuri(akar);
for (const jalur of berkas) {
  const teks = readFileSync(jalur, "utf8");
  for (const p of pola) {
    const kena = p.cocok ? p.cocok(teks) : p.re.test(teks);
    if (kena) temuan.push(`${relative(process.cwd(), jalur)}: ${p.label}`);
  }
}

if (temuan.length > 0) {
  console.error("Pola rahasia ditemukan di bundle klien:");
  for (const t of temuan) console.error(`  - ${t}`);
  process.exit(1);
}
console.log(`Bundle klien bersih (${berkas.length} berkas dipindai).`);
