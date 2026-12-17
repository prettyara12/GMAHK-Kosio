import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Footer } from "./footer";

describe("Footer", () => {
  it("landmark contentinfo berbidang aksen-900 dengan kolom navigasi", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveClass("skema-aksen-900");
    for (const nama of ["Ibadah", "Jemaat", "Lainnya"]) {
      expect(within(footer).getByRole("navigation", { name: nama })).toBeInTheDocument();
    }
    expect(within(footer).getByRole("link", { name: "Privasi" })).toHaveAttribute(
      "href",
      "/privasi",
    );
    expect(within(footer).getByRole("link", { name: "Portal pengurus" })).toHaveAttribute(
      "href",
      "/pengurus",
    );
  });

  it("alamat yang belum diisi ditandai menyusul; kontak dan media sosial kosong tidak tampil", () => {
    render(<Footer />);

    expect(screen.getByText("Alamat lengkap menyusul")).toBeInTheDocument();
    expect(screen.queryByText("Kontak", { selector: "p" })).not.toBeInTheDocument();
    expect(screen.queryByText("Media sosial")).not.toBeInTheDocument();
  });

  it("menampilkan alamat, kontak, dan media sosial dari pengaturan", () => {
    render(
      <Footer
        info={{
          alamat: ["Jl. Contoh 1", "Kosio"],
          kontak: [{ label: "Telepon sekretariat", href: "tel:+620000000" }],
          mediaSosial: [{ label: "YouTube", href: "https://example.com/kanal" }],
        }}
        catatan="Isi contoh."
      />,
    );

    expect(screen.getByText("Jl. Contoh 1")).toBeInTheDocument();
    expect(screen.queryByText("Alamat lengkap menyusul")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Telepon sekretariat" })).toHaveAttribute(
      "href",
      "tel:+620000000",
    );
    const youtube = screen.getByRole("link", { name: "YouTube (membuka situs lain)" });
    expect(youtube).toHaveAttribute("target", "_blank");
    expect(youtube).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByText(/Isi contoh\./)).toBeInTheDocument();
  });
});
