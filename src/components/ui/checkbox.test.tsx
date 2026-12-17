import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  it("mengklik label mencentang kotak", async () => {
    render(<Checkbox label="Ingatkan saya lewat WhatsApp" />);

    const kotak = screen.getByRole("checkbox", { name: "Ingatkan saya lewat WhatsApp" });
    expect(kotak).not.toBeChecked();
    await userEvent.click(screen.getByText("Ingatkan saya lewat WhatsApp"));
    expect(kotak).toBeChecked();
  });

  it("bisa dicentang dengan tombol spasi", async () => {
    render(<Checkbox label="Setuju" />);

    const kotak = screen.getByRole("checkbox");
    kotak.focus();
    await userEvent.keyboard(" ");
    expect(kotak).toBeChecked();
  });

  it("keadaan sebagian diumumkan sebagai mixed", () => {
    render(<Checkbox label="Semua acara" checked="indeterminate" />);

    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "mixed");
  });

  it("galat dan keterangan dibacakan bersama kotak", () => {
    render(
      <Checkbox
        label="Saya setuju data dipakai untuk kunjungan"
        deskripsi="Data tidak dibagikan."
        galat="Centang persetujuan untuk melanjutkan."
        wajib
      />,
    );

    const kotak = screen.getByRole("checkbox", {
      name: "Saya setuju data dipakai untuk kunjungan (wajib)",
    });
    expect(kotak).toHaveAttribute("aria-invalid", "true");
    expect(kotak).toHaveAccessibleDescription(
      "Data tidak dibagikan. Centang persetujuan untuk melanjutkan.",
    );
  });

  it("nonaktif tidak bisa dicentang", async () => {
    render(<Checkbox label="Terkunci" disabled />);

    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });
});
