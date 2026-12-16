import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Input, Textarea } from "./input";

describe("Input", () => {
  it("terhubung dengan labelnya dan bisa diisi", async () => {
    render(<Input label="Nama lengkap" name="nama" />);

    const kotak = screen.getByLabelText("Nama lengkap");
    await userEvent.type(kotak, "Contoh");
    expect(kotak).toHaveValue("Contoh");
  });

  it("medan wajib ditandai di label dan di atribut", () => {
    render(<Input label="Surel" type="email" wajib />);

    const kotak = screen.getByRole("textbox", { name: "Surel (wajib)" });
    expect(kotak).toBeRequired();
    expect(kotak).toHaveAttribute("type", "email");
  });

  it("keterangan dibacakan bersama kotak isian", () => {
    render(<Input label="Nomor WhatsApp" deskripsi="Contoh: 0812 3456 7890" />);

    expect(screen.getByRole("textbox")).toHaveAccessibleDescription("Contoh: 0812 3456 7890");
    expect(screen.getByRole("textbox")).not.toHaveAttribute("aria-invalid");
  });

  it("galat menandai kotak tidak valid dan masuk ke wilayah aria-live", () => {
    render(
      <Input
        label="Surel"
        deskripsi="Kami tidak membagikannya."
        galat="Alamat surel belum lengkap. Periksa tanda @."
      />,
    );

    const kotak = screen.getByRole("textbox");
    expect(kotak).toBeInvalid();
    expect(kotak).toHaveAccessibleDescription(
      "Kami tidak membagikannya. Alamat surel belum lengkap. Periksa tanda @.",
    );
    const galat = screen.getByText("Alamat surel belum lengkap. Periksa tanda @.");
    expect(galat.closest("[aria-live]")).toHaveAttribute("aria-live", "polite");
  });

  it("nonaktif tidak bisa diisi", async () => {
    render(<Input label="Kode" disabled />);

    const kotak = screen.getByLabelText("Kode");
    await userEvent.type(kotak, "abc");
    expect(kotak).toBeDisabled();
    expect(kotak).toHaveValue("");
  });
});

describe("Textarea", () => {
  it("terhubung dengan labelnya dan menerima beberapa baris", async () => {
    render(<Textarea label="Pokok doa" />);

    const kotak = screen.getByRole("textbox", { name: "Pokok doa" });
    await userEvent.type(kotak, "baris satu{enter}baris dua");
    expect(kotak).toHaveValue("baris satu\nbaris dua");
  });
});
