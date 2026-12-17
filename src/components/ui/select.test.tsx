import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Select } from "./select";

const PILIHAN = [
  { nilai: "sekolah-sabat", label: "Sekolah Sabat" },
  { nilai: "khotbah", label: "Ibadah khotbah" },
  { nilai: "pa", label: "Pendalaman Alkitab", nonaktif: true },
];

describe("Select", () => {
  it("pemicu terhubung dengan label dan menampilkan placeholder", () => {
    render(<Select label="Acara" pilihan={PILIHAN} />);

    const pemicu = screen.getByRole("combobox", { name: "Acara" });
    expect(pemicu).toHaveTextContent("Pilih…");
  });

  it("memilih dengan klik mengubah nilai", async () => {
    const ubah = vi.fn();
    render(<Select label="Acara" pilihan={PILIHAN} onValueChange={ubah} />);

    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(screen.getByRole("option", { name: "Ibadah khotbah" }));

    expect(ubah).toHaveBeenCalledWith("khotbah");
    expect(screen.getByRole("combobox")).toHaveTextContent("Ibadah khotbah");
  });

  it("pilihan nonaktif tidak bisa dipilih", async () => {
    render(<Select label="Acara" pilihan={PILIHAN} />);

    await userEvent.click(screen.getByRole("combobox"));

    expect(screen.getByRole("option", { name: "Pendalaman Alkitab" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("galat menandai pemicu tidak valid dan dibacakan", () => {
    render(<Select label="Acara" pilihan={PILIHAN} galat="Pilih salah satu acara." />);

    const pemicu = screen.getByRole("combobox");
    expect(pemicu).toHaveAttribute("aria-invalid", "true");
    expect(pemicu).toHaveAccessibleDescription("Pilih salah satu acara.");
  });
});
