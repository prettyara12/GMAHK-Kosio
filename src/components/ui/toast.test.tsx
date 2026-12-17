import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PenyediaToast, useToast } from "./toast";

import type { IsiToast } from "./toast";

function Pemicu({ isi }: { isi: IsiToast }) {
  const tampilkan = useToast();
  return (
    <button type="button" onClick={() => tampilkan(isi)}>
      Kirim
    </button>
  );
}

function pasang(isi: IsiToast) {
  return render(
    <PenyediaToast>
      <Pemicu isi={isi} />
    </PenyediaToast>,
  );
}

afterEach(() => {
  vi.useRealTimers();
});

describe("Toast", () => {
  it("menampilkan judul dan keterangan di daftar notifikasi", async () => {
    const user = userEvent.setup();
    pasang({
      judul: "Pokok doa terkirim",
      deskripsi: "Tim doa akan mendoakannya.",
      jenis: "sukses",
    });

    await user.click(screen.getByRole("button", { name: "Kirim" }));

    const daftar = screen.getByRole("region", { name: /Notifikasi/ });
    expect(daftar).toHaveTextContent("Pokok doa terkirim");
    expect(daftar).toHaveTextContent("Tim doa akan mendoakannya.");
  });

  it("hilang sendiri setelah 5 detik", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    pasang({ judul: "Tersimpan" });

    await user.click(screen.getByRole("button", { name: "Kirim" }));
    expect(screen.getAllByText("Tersimpan").length).toBeGreaterThan(0);

    act(() => {
      vi.advanceTimersByTime(5400);
    });
    expect(screen.queryAllByText("Tersimpan")).toHaveLength(0);
  });

  it("tombol Tutup menutup toast dan aksi menjalankan fungsinya", async () => {
    const urungkan = vi.fn();
    const user = userEvent.setup();
    pasang({
      judul: "Pengumuman diarsipkan",
      aksi: { label: "Urungkan", alt: "Buka arsip untuk mengembalikan", onClick: urungkan },
    });

    await user.click(screen.getByRole("button", { name: "Kirim" }));
    await user.click(screen.getByRole("button", { name: "Urungkan" }));
    expect(urungkan).toHaveBeenCalledOnce();

    await user.click(screen.getByRole("button", { name: "Kirim" }));
    await user.click(screen.getByRole("button", { name: "Tutup" }));
    expect(screen.queryByRole("button", { name: "Tutup" })).not.toBeInTheDocument();
  });

  it("useToast di luar penyedia memberi galat yang jelas", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Pemicu isi={{ judul: "x" }} />)).toThrow(/PenyediaToast/);
  });
});
