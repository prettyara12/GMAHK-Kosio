/**
 * Tautan "Lewati ke isi utama" (WCAG 2.4.1): elemen pertama yang dijangkau Tab, tersembunyi
 * sampai mendapat fokus, lalu tampil di atas header. Sasarannya `<main id="utama">`.
 */
export function TautanLewati({ sasaran = "utama" }: { sasaran?: string }) {
  return (
    <a
      href={`#${sasaran}`}
      className="fixed top-2 left-3 z-[60] -translate-y-[200%] rounded-panel bg-bg px-4 py-2.5 font-bold text-primary underline shadow-menu ring-1 ring-line focus:translate-y-0"
    >
      Lewati ke isi utama
    </a>
  );
}
