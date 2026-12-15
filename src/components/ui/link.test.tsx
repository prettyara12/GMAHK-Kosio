import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Link } from "./link";

describe("Link", () => {
  it("tautan internal tanpa tab baru", () => {
    render(<Link href="/warta">Warta Jemaat</Link>);

    const tautan = screen.getByRole("link", { name: "Warta Jemaat" });
    expect(tautan).toHaveAttribute("href", "/warta");
    expect(tautan).not.toHaveAttribute("target");
  });

  it("tautan eksternal: tab baru, rel aman, ikon dekoratif, keterangan pembaca layar", () => {
    render(
      <Link href="https://sabbath-school.adventech.io/in" eksternal>
        Sabbath School
      </Link>,
    );

    const tautan = screen.getByRole("link", { name: "Sabbath School (membuka situs lain)" });
    expect(tautan).toHaveAttribute("target", "_blank");
    expect(tautan).toHaveAttribute("rel", "noopener noreferrer");
    expect(tautan.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});
