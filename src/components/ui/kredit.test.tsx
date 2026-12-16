import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Kredit } from "./kredit";

describe("Kredit", () => {
  it("memasangkan setiap peran dengan namanya", () => {
    render(
      <Kredit
        orang={[
          { nama: "Nama Contoh", peran: "Penulis" },
          { nama: "Nama Lain", peran: "Penyunting" },
        ]}
      />,
    );

    const peran = screen.getAllByRole("term").map((el) => el.textContent);
    const nama = screen.getAllByRole("definition").map((el) => el.textContent);
    expect(peran).toEqual(["Penulis", "Penyunting"]);
    expect(nama).toEqual(["Nama Contoh", "Nama Lain"]);
  });
});
