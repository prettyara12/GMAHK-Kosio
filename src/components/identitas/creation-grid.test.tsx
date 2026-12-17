import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CreationGrid, KolomHari, memuatTeks } from "./creation-grid";

const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

function enamHari(aktif?: string) {
  return HARI.map((h) => <KolomHari key={h} nama={h} aktif={h === aktif} />);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("CreationGrid", () => {
  it("enam hari dibacakan sebagai daftar, kolom Sabat tersembunyi dari pembaca layar", () => {
    const { container } = render(
      <CreationGrid label="Jadwal Minggu sampai Jumat" sabat={<span data-cahaya />}>
        {enamHari()}
      </CreationGrid>,
    );

    const daftar = screen.getByRole("list", { name: "Jadwal Minggu sampai Jumat" });
    expect(within(daftar).getAllByRole("listitem")).toHaveLength(6);
    const sabat = container.querySelector("[data-kolom-sabat]");
    expect(sabat).toHaveAttribute("aria-hidden", "true");
    expect(sabat?.querySelector("[data-cahaya]")).not.toBeNull();
  });

  it("menolak teks di kolom Sabat dan memperingatkan di mode pengembangan", () => {
    const galat = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(
      <CreationGrid
        label="Jadwal"
        sabat={
          <div>
            <p>09.00 Sekolah Sabat</p>
          </div>
        }
      >
        {enamHari()}
      </CreationGrid>,
    );

    expect(galat).toHaveBeenCalledWith(
      expect.stringContaining("kolom Sabat tidak boleh berisi teks"),
    );
    expect(container.querySelector("[data-kolom-sabat]")).toBeEmptyDOMElement();
    expect(screen.queryByText("09.00 Sekolah Sabat")).not.toBeInTheDocument();
  });

  it("memperingatkan bila jumlah kolom hari bukan enam", () => {
    const galat = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<CreationGrid label="Jadwal">{enamHari().slice(0, 5)}</CreationGrid>);

    expect(galat).toHaveBeenCalledWith(expect.stringContaining("tepat 6 kolom hari"));
  });

  it("hari ini ditandai aria-current dan dibacakan", () => {
    render(<CreationGrid label="Jadwal">{enamHari("Rabu")}</CreationGrid>);

    expect(screen.getByRole("heading", { name: "Rabu (hari ini)" }).parentElement).toHaveAttribute(
      "aria-current",
      "date",
    );
    expect(screen.getAllByText("Tidak ada acara")).toHaveLength(6);
  });
});

describe("memuatTeks", () => {
  it.each([
    ["string", "Sabat", true],
    ["spasi saja", "  ", false],
    ["angka", 7, true],
    ["kosong", null, false],
    ["elemen tanpa teks", <span key="a" />, false],
    [
      "teks bersarang",
      <div key="b">
        <b>Sabat</b>
      </div>,
      true,
    ],
    ["larik", [<i key="c" />, "x"], true],
  ])("%s", (_n, simpul, harapan) => {
    expect(memuatTeks(simpul)).toBe(harapan);
  });
});
