import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { LazyMotion, domAnimation } from "motion/react";
import Nav from "./Nav";
import { navLinks } from "../data/content";

// Nav uses `m` components, which need the LazyMotion features App provides
const renderNav = () =>
  render(
    <LazyMotion features={domAnimation} strict>
      <Nav />
    </LazyMotion>
  );

// The mobile menu animates out, so it leaves the DOM only after its exit transition
const menuGone = () => waitFor(() => expect(screen.queryByRole("navigation", { name: "Mobile" })).toBeNull());

describe("Nav", () => {
  afterEach(() => {
    cleanup();
    document.body.style.overflow = "";
  });

  it("renders every primary link with its section anchor", () => {
    renderNav();
    const primary = screen.getByRole("navigation", { name: "Primary" });
    for (const l of navLinks) {
      expect(within(primary).getByRole("link", { name: l.label }).getAttribute("href")).toBe(l.href);
    }
  });

  it("shows the logo as the brand link with an accessible name", () => {
    renderNav();
    const brand = screen.getByRole("link", { name: /Fikri Nur Diega/ });

    expect(brand.getAttribute("href")).toBe("#top");
    expect(brand.querySelector("img")).not.toBeNull();
    expect(brand.textContent.trim()).toBe("");
  });

  it("keeps the mobile menu closed until the toggle is pressed", () => {
    renderNav();
    const toggle = screen.getByRole("button", { name: "Menu" });

    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("navigation", { name: "Mobile" })).toBeNull();
  });

  it("opens the mobile menu, reflects it in aria-expanded and locks page scroll", () => {
    renderNav();
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));

    expect(screen.getByRole("button", { name: "Close" }).getAttribute("aria-expanded")).toBe("true");
    const mobile = screen.getByRole("navigation", { name: "Mobile" });
    for (const l of navLinks) expect(within(mobile).getByRole("link", { name: new RegExp(`^${l.label}`) })).toBeTruthy();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("closes the mobile menu after a link is chosen and restores scroll", async () => {
    renderNav();
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));

    const mobile = screen.getByRole("navigation", { name: "Mobile" });
    fireEvent.click(within(mobile).getByRole("link", { name: /^Experience/ }));

    expect(screen.getByRole("button", { name: "Menu" }).getAttribute("aria-expanded")).toBe("false");
    await menuGone();
    expect(document.body.style.overflow).toBe("");
  });

  it("closes the mobile menu on Escape", async () => {
    renderNav();
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    fireEvent.keyDown(window, { key: "Escape" });

    await menuGone();
  });

  it("ignores other keys while the menu is open", () => {
    renderNav();
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    fireEvent.keyDown(window, { key: "Enter" });

    expect(screen.getByRole("button", { name: "Close" }).getAttribute("aria-expanded")).toBe("true");
  });

  it("closes the mobile menu when toggled twice", async () => {
    renderNav();
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));

    await menuGone();
  });
});
