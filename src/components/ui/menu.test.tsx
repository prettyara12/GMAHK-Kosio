import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "./button";
import { Menu } from "./menu";

function MenuContoh({ salin = vi.fn() }: { salin?: () => void }) {
  return (
    <Menu
      pemicu={<Button varian="garis">Bagikan</Button>}
      butir={[
        { label: "Salin tautan", onSelect: salin },
        { label: "Cetak", onSelect: () => {}, nonaktif: true },
        { jenis: "pemisah" },
        {
          jenis: "tautan",
          label: "Buka di Adventech",
          href: "https://sabbath-school.adventech.io",
          eksternal: true,
        },
      ]}
    />
  );
}

describe("Menu", () => {
  it("pemicu memberi tahu bahwa ia membuka menu", () => {
    render(<MenuContoh />);

    const pemicu = screen.getByRole("button", { name: "Bagikan" });
    expect(pemicu).toHaveAttribute("aria-haspopup", "menu");
    expect(pemicu).toHaveAttribute("aria-expanded", "false");
  });

  it("dibuka dengan keyboard, fokus ke butir pertama, dan Enter menjalankan aksinya", async () => {
    const salin = vi.fn();
    const user = userEvent.setup();
    render(<MenuContoh salin={salin} />);

    screen.getByRole("button", { name: "Bagikan" }).focus();
    await user.keyboard("{Enter}");

    const salinTautan = await screen.findByRole("menuitem", { name: "Salin tautan" });
    expect(salinTautan).toHaveFocus();
    await user.keyboard("{Enter}");

    expect(salin).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bagikan" })).toHaveFocus();
  });

  it("butir nonaktif ditandai dan tautan eksternal diberi keterangan", async () => {
    const user = userEvent.setup();
    render(<MenuContoh />);

    screen.getByRole("button", { name: "Bagikan" }).focus();
    await user.keyboard("{Enter}");

    expect(await screen.findByRole("menuitem", { name: "Cetak" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    const tautan = screen.getByRole("menuitem", {
      name: "Buka di Adventech (membuka situs lain)",
    });
    expect(tautan).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });

  it("Esc menutup menu dan mengembalikan fokus ke pemicu", async () => {
    const user = userEvent.setup();
    render(<MenuContoh />);

    screen.getByRole("button", { name: "Bagikan" }).focus();
    await user.keyboard("{Enter}");
    await screen.findByRole("menu");
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bagikan" })).toHaveFocus();
  });
});
