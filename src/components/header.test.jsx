import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Header from "./header";

describe("Header", () => {
  let scrollTo;

  beforeEach(() => {
    scrollTo = vi.fn();
    vi.stubGlobal("scrollTo", scrollTo);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it.each([
    ["Home", 0],
    ["About Me", 950],
    ["Projects", 2700],
    ["Contact", 5200],
  ])("smooth-scrolls to the %s section offset", (label, top) => {
    render(<Header />);

    fireEvent.click(screen.getByText(label));

    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(scrollTo).toHaveBeenCalledWith({ top, behavior: "smooth" });
  });

  it("prevents the default anchor jump so it cannot race the smooth scroll", () => {
    render(<Header />);

    // fireEvent.click returns false when the handler called preventDefault
    const notPrevented = fireEvent.click(screen.getByText("Projects"));

    expect(notPrevented).toBe(false);
  });

  it("keeps real hrefs on the links as a no-JS fallback", () => {
    render(<Header />);

    expect(screen.getByText("About Me").getAttribute("href")).toBe("#introSection");
    expect(screen.getByText("Home").getAttribute("href")).toBe("#");
  });

  it("does not scroll before any link is clicked", () => {
    render(<Header />);

    expect(screen.getByAltText("Kinethix Logo")).toBeTruthy();
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
