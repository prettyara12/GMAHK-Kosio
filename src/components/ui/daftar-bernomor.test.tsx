import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DaftarBernomor } from "./daftar-bernomor";

const BUTIR = [
  { nomor: 12, judul: "Wahyu nubuat akhir zaman", href: "/pelajaran/12", keterangan: "12–18 Des" },
  { nomor: 13, judul: "Berkat dari Firman", keterangan: "19–25 Des", aktif: true },
];

describe("DaftarBernomor", () => {
  it("menjadi daftar dengan satu butir per entri", () => {
    render(<DaftarBernomor butir={BUTIR} />);

    expect(within(screen.getByRole("list")).getAllByRole("listitem")).toHaveLength(2);
  });

  it("nomor bersifat dekoratif", () => {
    render(<DaftarBernomor butir={BUTIR} />);

    expect(screen.getByText("12")).toHaveAttribute("aria-hidden", "true");
  });

  it("judul bertautan hanya bila punya href", () => {
    render(<DaftarBernomor butir={BUTIR} />);

    expect(screen.getByRole("link", { name: "Wahyu nubuat akhir zaman" })).toHaveAttribute(
      "href",
      "/pelajaran/12",
    );
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("butir aktif diumumkan ke pembaca layar", () => {
    render(<DaftarBernomor butir={BUTIR} labelAktif="minggu ini" />);

    const [, aktif] = screen.getAllByRole("listitem");
    expect(aktif).toHaveTextContent("Berkat dari Firman (minggu ini)");
    expect(screen.getAllByText(/minggu ini/)).toHaveLength(1);
  });
});
