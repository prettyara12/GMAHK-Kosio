import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Sampul } from "./sampul";

describe("Sampul", () => {
  it("menampilkan judul sebagai heading dan meta", () => {
    render(<Sampul judul="Karunia Nubuat" meta="Okt · Nov · Des 2026" level={2} />);

    expect(screen.getByRole("heading", { level: 2, name: "Karunia Nubuat" })).toBeInTheDocument();
    const meta = screen
      .getAllByText("Okt · Nov · Des 2026")
      .filter((el) => !el.closest('[aria-hidden="true"]'));
    expect(meta).toHaveLength(1);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("tanpa gambar memakai panel pengganti yang disembunyikan dari pembaca layar", () => {
    const { container } = render(<Sampul judul="Seri Daniel" />);

    const panel = container.querySelector('[aria-hidden="true"]');
    expect(panel).toHaveTextContent("Seri Daniel");
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });

  it("seluruh sampul menjadi satu tautan bila diberi href", () => {
    render(<Sampul judul="Karunia Nubuat" href="/sekolah-sabat" />);

    const tautan = screen.getByRole("link", { name: /Karunia Nubuat/ });
    expect(tautan).toHaveAttribute("href", "/sekolah-sabat");
    expect(tautan).toContainElement(screen.getByRole("heading"));
  });

  it("tautan eksternal membuka tab baru dengan rel aman", () => {
    render(
      <Sampul judul="Karunia Nubuat" href="https://sabbath-school.adventech.io/in" eksternal />,
    );

    const tautan = screen.getByRole("link", { name: "Karunia Nubuat (membuka situs lain)" });
    expect(tautan).toHaveAttribute("target", "_blank");
    expect(tautan).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("gambar yang gagal dimuat diganti panel berwarna", () => {
    render(
      <Sampul
        judul="Karunia Nubuat"
        gambar={{ src: "https://contoh.invalid/sampul.png", alt: "Sampul Karunia Nubuat" }}
      />,
    );

    const gambar = screen.getByRole("img", { name: "Sampul Karunia Nubuat" });
    fireEvent.error(gambar);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getAllByText("Karunia Nubuat")).toHaveLength(2);
  });
});
