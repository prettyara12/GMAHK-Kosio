import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EntityLockup } from "./entity-lockup";

describe("EntityLockup", () => {
  it("tautan beranda dibacakan dengan nama lengkap jemaat", () => {
    render(<EntityLockup href="/" />);

    const tautan = screen.getByRole("link", {
      name: "Gereja Masehi Advent Hari Ketujuh Jemaat Kosio",
    });
    expect(tautan).toHaveAttribute("href", "/");
  });

  it("simbol di dalam lockup dekoratif karena nama sudah tertulis", () => {
    const { container } = render(
      <EntityLockup
        berkasSimbol={{ src: "/uji/simbol.svg", srcGelap: null, lebar: 36, tinggi: 36 }}
      />,
    );

    expect(container.querySelector("img")).toHaveAttribute("alt", "");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
