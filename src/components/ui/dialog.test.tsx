import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Button } from "./button";
import { Dialog, Sheet, TutupPanel } from "./dialog";

describe.each([
  ["Dialog", Dialog],
  ["Sheet", Sheet],
] as const)("%s", (_nama, Panel) => {
  function Contoh() {
    return (
      <Panel
        pemicu={<Button>Opsi baca</Button>}
        judul="Opsi baca"
        deskripsi="Atur tema dan ukuran huruf."
        aksi={
          <TutupPanel>
            <Button varian="teks">Batal</Button>
          </TutupPanel>
        }
      >
        <label>
          Ukuran <input />
        </label>
      </Panel>
    );
  }

  it("terbuka sebagai dialog modal berjudul dan berketerangan", async () => {
    const user = userEvent.setup();
    render(<Contoh />);

    await user.click(screen.getByRole("button", { name: "Opsi baca" }));

    const dialog = screen.getByRole("dialog", { name: "Opsi baca" });
    expect(dialog).toHaveAccessibleDescription("Atur tema dan ukuran huruf.");
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
  });

  it("fokus terkunci: Tab dari tombol terakhir kembali ke dalam panel", async () => {
    const user = userEvent.setup();
    render(<Contoh />);

    await user.click(screen.getByRole("button", { name: "Opsi baca" }));
    const dialog = screen.getByRole("dialog");
    for (let i = 0; i < 5; i++) {
      await user.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
  });

  it("Esc menutup dan fokus kembali ke pemicu", async () => {
    const user = userEvent.setup();
    render(<Contoh />);

    await user.click(screen.getByRole("button", { name: "Opsi baca" }));
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Opsi baca" })).toHaveFocus();
  });

  it("tombol Tutup dan aksi Batal menutup panel", async () => {
    const user = userEvent.setup();
    render(<Contoh />);

    await user.click(screen.getByRole("button", { name: "Opsi baca" }));
    await user.click(screen.getByRole("button", { name: "Tutup" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Opsi baca" }));
    await user.click(screen.getByRole("button", { name: "Batal" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
