# Riset Desain Web Modern untuk GMAHK Kosio

> Disusun 14 Desember 2026.
> **Keterbatasan:** lingkungan kerja ini tidak dapat membuka situs referensi secara langsung karena jaringannya dibatasi. Riset ini disusun dari hasil mesin pencari (sumber dicantumkan di §8) ditambah pengetahuan praktik desain. Sebelum desain final, buka sendiri situs di §3 di HP dan laptop. Catat apa yang terasa baik dan apa yang mengganggu.

## 1. Pertanyaan riset

1. Apa yang membuat website terasa *modern dan profesional* di tahun 2026, bukan sekadar "rapi"?
2. Pola apa yang terbukti membantu **pengunjung baru** dan **jemaat** di situs gereja?
3. Apa ciri "AI slop" (tampilan generik hasil template/AI) dan bagaimana menghindarinya?
4. Teknologi animasi apa yang sudah matang, ringan, dan aksesibel?

## 2. Tren 2026 yang relevan

| Tren | Temuan | Penerapan di Kosio |
| --- | --- | --- |
| **Tipografi sebagai panggung** | Judul besar, font variabel, dan tipografi yang bercerita menjadi tema utama berbagai laporan tren 2026 (Webflow, Figma, DesignRush) | **Lato 900** besar dan rapat untuk judul, sama seperti adventech.io. Tipografi menjadi "gambar" utama tanpa menambah huruf baru (lihat [Analisis Adventech](ANALISIS-DESAIN-ADVENTECH.md)) |
| **Animasi scroll yang matang** | *CSS Scroll-Driven Animations* sudah menjadi praktik standar. Menurut InfoQ (Des 2026), Firefox 159 melengkapi dukungan lintas browser. Animasi `transform`/`opacity` tidak lagi menjadi masalah performa | Reveal ringan memakai CSS murni (tanpa JS) sebagai *progressive enhancement*. JS hanya untuk 1–2 "adegan" khas |
| **Gerak yang bermakna** | Laporan tren menekankan animasi yang "terasa niscaya", bukan pamer. Micro-interaction sebaiknya menjadi umpan balik | Setiap animasi harus menjawab "apa yang dijelaskan gerak ini?" Lihat [Panduan Gerak](../02-desain/MOTION.md) |
| **Scrollytelling** | Narasi berbasis scroll dipakai untuk membangun imersi | Satu adegan khas: **"Seminggu di Kosio"**, yaitu 7 kolom hari yang dipin saat di-scroll (desktop). Gerak lainnya tenang ala Adventech |
| **View Transitions** | Kedua mode (dalam dokumen dan antar dokumen) didukung tiga browser utama sejak 2026 | Kartu kegiatan "berubah bentuk" menjadi hero halaman detail |
| **Foto autentik** | Situs gereja terbaik menghindari foto stok dan menampilkan jemaat sendiri (ChurchTrac 2025) | Wajib foto asli jemaat (dengan consent). Foto stok dilarang di produksi |
| **Performa dan aksesibilitas sebagai dasar** | Dianggap syarat minimum, bukan nilai tambah | Anggaran performa ketat karena banyak jemaat memakai data seluler. Lihat [Strategi Kualitas](../05-kualitas/STRATEGI-PENGUJIAN-DAN-KUALITAS.md) |

## 3. Situs referensi dan apa yang dipelajari

| Situs | Yang dipelajari | Yang **tidak** ditiru |
| --- | --- | --- |
| adventist.org | Hero foto *full-bleed*, header transparan yang menjadi solid saat scroll, tiga kartu aksi utama | Warna biru dan layout identik (Rinegetan sudah mengambil arah ini) |
| Mariners Church | Pemakaian multimedia (video, khotbah) sebagai pintu masuk | Video autoplay berat |
| NewSpring Church | Tipografi kuat dan foto beresolusi tinggi | — |
| Passion City, Hillsong | Pengalaman "tonton dulu sebelum datang", identitas visual yang konsisten | Skala megachurch dan e-commerce |
| Halaman produk Apple | Adegan *pinned scroll* yang membawa satu ide per layar | Sekuens gambar ratusan frame (boros data) |
| Linear, Vercel | Presisi micro-interaction, kecepatan, ritme spasi | Estetika *dark mode* + glow yang kini klise |
| Pemenang Awwwards SOTY 2025 (misalnya Lando Norris oleh OFF+BRAND) | Keberanian ekspresif dan detail transisi | WebGL/3D berat, karena tidak sesuai untuk HP kelas menengah dan koneksi pedesaan |

## 4. Pola situs gereja yang efektif

Dirangkum dari Pushpay, Tithe.ly, Subsplash, dan ChurchTrac. Sumber vendor, jadi dibaca sebagai praktik, bukan data riset.

1. **Uji 3 detik.** Pengunjung baru harus langsung tahu **kapan** ibadah, **di mana** lokasinya, dan **apa yang diharapkan**, tanpa klik tambahan.
2. **Halaman "Rencanakan Kunjungan".** Halaman ini menjawab soal parkir, pakaian, anak-anak, durasi, dan siapa yang menyambut, lengkap dengan foto pintu masuk dan penyambut.
3. **"Tonton dulu".** Banyak orang menonton siaran sebelum datang, jadi tautan live dan arsip khotbah diletakkan di dekat jadwal ibadah.
4. **Persembahan yang jelas.** Satu halaman yang menjelaskan cara memberi secara resmi.
5. **Kegiatan dan formulir interaktif**, ditambah foto autentik dan layout bersih.
6. **Mobile lebih dulu.** Mayoritas kunjungan datang dari HP.

## 5. Ciri "AI slop" dan aturan anti-slop

Ciri yang sering muncul pada situs generik (dirangkum dari daftar anti-slop komunitas desain, §8):

| Ciri generik | Aturan Kosio |
| --- | --- |
| Gradien ungu/biru, teks bergradien | Dilarang. Gradien hanya untuk **langit** (hero) di antara dua rona bertetangga |
| Font default (Inter, Roboto) atau font "tren" (Bricolage Grotesque) | **Lato + PT Serif**, huruf Adventech, dipilih karena keputusan berbasis Adventech dan bukan karena tren. Lihat [Design System](../02-desain/DESIGN-SYSTEM.md) |
| Eyebrow monospace huruf kapital renggang, penomoran 01/02/03 | Dilarang monospace dan penomoran. Satu-satunya label kapital adalah **label grup Adventech** (Lato tebal, warna primer), yang dipakai untuk menamai grup konten, bukan sebagai hiasan |
| Satu kata berwarna atau italic serif di judul | Judul satu warna. Penekanan datang dari ukuran dan ritme, bukan warna |
| Krem + serif + karat (rust), atau navy/hitam + amber/neon | Palet **Adventech**: putih, biru `#2E5797`, skala aksen Sabbath School & PM, abu Android, sepia untuk baca. Warna lokal datang dari langit dan sampul triwulan |
| Glassmorphism, glow, blur dekoratif | Dilarang, kecuali kaca header saat scroll bila benar-benar meningkatkan keterbacaan |
| Grid kartu berbingkai + ikon emoji + kalimat slogan | Kartu tanpa garis aksen dan ikon konsisten (Heroicons, set Adventech). Teks harus konkret (jam, tempat, nama), bukan slogan |
| Foto stok "orang tersenyum memegang Alkitab" | Hanya foto jemaat asli dengan consent |
| Testimoni atau angka karangan | Dilarang. Semua angka dan kutipan harus nyata dan terverifikasi |
| Animasi *fade-up* untuk setiap elemen | Maksimal satu pola reveal per seksi. Konten utama tampil tanpa menunggu scroll |

Aturan ini dimasukkan ke checklist review desain dan, bila memungkinkan, ke lint (misalnya melarang kelas `bg-gradient-*` di luar komponen `Langit`).

## 6. Teknologi animasi yang matang (Des 2026)

| Teknologi | Status | Peran di Kosio |
| --- | --- | --- |
| CSS Scroll-Driven Animations (`animation-timeline: view()`) | Baseline baru menurut laporan Firefox 159. Verifikasi di MDN sebelum mengandalkannya | Reveal dan progress bar. Fallback: tanpa animasi |
| View Transitions API | Didukung tiga browser utama (2026) | Transisi antarhalaman dan kartu → detail |
| GSAP 3.15 + ScrollTrigger + SplitText | **Gratis 100%** termasuk plugin bonus sejak 30 April 2025 (lisensi "Standard No Charge" dari Webflow) | Hanya ScrollTrigger untuk adegan pin "Seminggu" di desktop, dimuat *lazy*. SplitText tidak dipakai |
| Motion 15 (`motion/react`, penerus framer-motion) | Stabil | Transisi state UI: menu, dialog, filter, lightbox (`LazyMotion` agar ringan) |
| Lenis 1.3 | Stabil | **Tidak dipakai.** Gerak Adventech tenang, dan scroll bawaan lebih ramah lansia |

## 7. Kesimpulan untuk desain Kosio

1. **Konsep "Langit Kosio".** Hero menampilkan langit yang warnanya mengikuti waktu matahari sebenarnya di Kosio (fajar, siang, senja, malam), lengkap dengan hitung mundur ke matahari terbenam Jumat, saat Sabat dimulai. Interaktivitasnya bermakna, unik, dan berakar pada iman Advent. Bukan dekorasi.
2. **Tujuh kolom hari** dipakai sebagai alat bercerita ("Seminggu di Kosio"), bukan garis dekoratif.
3. **Pengunjung dulu.** Jadwal, lokasi, dan "apa yang diharapkan" ada di layar pertama.
4. **Gerak sedikit tapi berkelas.** Satu adegan khas per halaman, sisanya micro-interaction.
5. **Ringan.** Bekerja baik di HP Android kelas menengah dengan koneksi 4G pedesaan.
6. **Berbasis Adventech (keputusan 14 Des 2026).** Semua token dan komponen mengikuti aplikasi Sabbath School, sehingga situs terasa akrab bagi jemaat. Tren di atas diterapkan **di dalam** batas bahasa visual Adventech ([ADR-013](../03-arsitektur/ADR.md#adr-013-desain-wajib-berdasar-adventech)).

## 8. Sumber

- [Webflow: 8 web design trends to watch in 2026](https://webflow.com/blog/web-design-trends-2026)
- [Figma: Web design trends](https://www.figma.com/resource-library/web-design-trends/)
- [DesignRush: 17 Web Design Trends for 2026](https://www.designrush.com/trends/web-design-trends)
- [InfoQ: Firefox 159 scroll animations](https://infoq.com/news/2026/12/firefox-159-scroll-animations)
- [web.dev: New to the web platform in March 2026](https://web.dev/blog/web-platform-03-2026)
- [Chrome for Developers: View transitions in 2025](https://developer.chrome.com/blog/view-transitions-in-2025.md.txt)
- [Webflow: GSAP becomes 100% free](https://webflow.com/blog/gsap-becomes-free)
- [Next.js 16.4 blog](https://nextjs.org/blog/next-16-4)
- [ChurchTrac: The Best Church Websites of 2025](https://www.churchtrac.com/blog/the-best-church-websites)
- [ChurchTrac: Church website design trends](https://www.churchtrac.com/blog/church-website-design-trends)
- [ChurchTrac: The Perfect Church Plan Your Visit Page](https://www.churchtrac.com/blog/the-perfect-church-plan-your-visit-page)
- [Pushpay: Designing a church website, 2026 guide](https://pushpay.com/blog/designing-a-church-website-a-step-by-step-guide)
- [Tithe.ly: 12 church website musts](https://get.tithe.ly/blog/what-every-church-website-needs-12-church-website-musts)
- [Subsplash: Your website is your digital front door](https://www.subsplash.com/blog/great-church-website-is-your-most-important-digital-front-door)
- [Hostinger: Church website examples](https://www.hostinger.com/tutorials/church-website-examples/)
- [Awwwards annual awards](https://www.awwwards.com/annual-awards/)
- [Anti AI slop ban list (GitHub wiki)](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list)
- [Why your AI keeps building the same purple gradient website](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- [DEV: AI purple problem](https://dev.to/jaainil/ai-purple-problem-make-your-ui-unmistakable-3ono)
- [Adventist identity: Church Symbol](https://identity.adventist.org/?page_id=26)
- [EUD News: Adventist Church adopts new global visual identity system](https://news.eud.adventist.org/all-news/adventist-church-adopts-new-global-visual-identity-system)
- [NAD: Color & Typography](https://www.nadadventist.org/brand-guidelines/color-and-typography)
