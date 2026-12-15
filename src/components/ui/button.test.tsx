import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button, ButtonLink } from "./button";

describe("Button", () => {
  it("bertipe button secara bawaan agar tidak mengirim form", () => {
    render(<Button>Simpan</Button>);

    expect(screen.getByRole("button", { name: "Simpan" })).toHaveAttribute("type", "button");
  });

  it("memanggil onClick saat diklik", async () => {
    const klik = vi.fn();
    render(<Button onClick={klik}>Simpan</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Simpan" }));

    expect(klik).toHaveBeenCalledOnce();
  });

  it("tidak bisa diklik saat nonaktif", async () => {
    const klik = vi.fn();
    render(
      <Button disabled onClick={klik}>
        Simpan
      </Button>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Simpan" }));

    expect(klik).not.toHaveBeenCalled();
  });

  it("saat memuat: nonaktif, aria-busy, dan label memuat", async () => {
    const klik = vi.fn();
    render(
      <Button memuat onClick={klik}>
        Simpan
      </Button>,
    );

    const tombol = screen.getByRole("button", { name: "Memproses…" });
    expect(tombol).toBeDisabled();
    expect(tombol).toHaveAttribute("aria-busy", "true");
    await userEvent.click(tombol);
    expect(klik).not.toHaveBeenCalled();
  });

  it("ikon bersifat dekoratif", () => {
    render(<Button ikon={<svg data-testid="ikon" />}>Tambah ke kalender</Button>);

    expect(screen.getByRole("button", { name: "Tambah ke kalender" })).toBeInTheDocument();
    expect(screen.getByTestId("ikon").parentElement).toHaveAttribute("aria-hidden", "true");
  });
});

describe("ButtonLink", () => {
  it("menjadi tautan internal", () => {
    render(<ButtonLink href="/kunjungi">Rencanakan kunjungan</ButtonLink>);

    const tautan = screen.getByRole("link", { name: "Rencanakan kunjungan" });
    expect(tautan).toHaveAttribute("href", "/kunjungi");
    expect(tautan).not.toHaveAttribute("target");
  });

  it("tautan eksternal membuka tab baru dengan aman dan diberi keterangan", () => {
    render(
      <ButtonLink href="https://sabbath-school.adventech.io/in" eksternal>
        Baca di Sabbath School
      </ButtonLink>,
    );

    const tautan = screen.getByRole("link", {
      name: "Baca di Sabbath School (membuka situs lain)",
    });
    expect(tautan).toHaveAttribute("target", "_blank");
    expect(tautan).toHaveAttribute("rel", "noopener noreferrer");
  });
});
