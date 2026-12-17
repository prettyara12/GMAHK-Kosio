import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AMBANG_SOLID, KulitHeader } from "./kulit-header";

function gulirKe(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  window.dispatchEvent(new Event("scroll"));
}

describe("KulitHeader", () => {
  beforeEach(() => {
    // rAF dijalankan segera agar perubahan gulir bisa diperiksa langsung.
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      cb(0);
      return 0;
    });
    gulirKe(0);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("bawaan: solid dan menempel", () => {
    render(<KulitHeader>isi</KulitHeader>);

    const header = screen.getByRole("banner");
    expect(header).toHaveAttribute("data-solid");
    expect(header).toHaveClass("sticky", "bg-bg", "border-line");
  });

  it("transparan: tanpa latar di atas langit, solid setelah lewat ambang gulir", () => {
    render(<KulitHeader transparan>isi</KulitHeader>);
    const header = screen.getByRole("banner");

    expect(header).not.toHaveAttribute("data-solid");
    expect(header).toHaveClass("fixed", "skema-langit", "bg-transparent");

    act(() => gulirKe(AMBANG_SOLID));
    expect(header).not.toHaveAttribute("data-solid");

    act(() => gulirKe(AMBANG_SOLID + 1));
    expect(header).toHaveAttribute("data-solid");
    expect(header).toHaveClass("bg-bg", "border-line");
    expect(header).not.toHaveClass("skema-langit");

    act(() => gulirKe(0));
    expect(header).not.toHaveAttribute("data-solid");
  });

  it("transparan yang dimuat di tengah halaman langsung solid", () => {
    gulirKe(400);
    render(<KulitHeader transparan>isi</KulitHeader>);

    expect(screen.getByRole("banner")).toHaveAttribute("data-solid");
  });
});
