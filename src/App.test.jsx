import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import App from "./App";
import { navLinks, profile, stats } from "./data/content";

describe("App", () => {
  afterEach(cleanup);

  it("has a target element for every nav anchor", () => {
    render(<App />);
    for (const l of navLinks) expect(document.getElementById(l.href.slice(1))).not.toBeNull();
  });

  it("anchors nav targets on static sections, not on animated headings", () => {
    // Headings fade up on scroll; jumping to a moving element lands under the fixed nav
    render(<App />);
    for (const l of navLinks) {
      const target = document.getElementById(l.href.slice(1));
      expect(target.tagName).toBe("SECTION");
      expect(target.style.transform).toBe("");
    }
  });

  it("has the #top target used by the logo and back-to-top links", () => {
    render(<App />);
    expect(document.getElementById("top")).not.toBeNull();
  });

  it("renders the name as the only h1", () => {
    render(<App />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("uses mailto links for the email address", () => {
    render(<App />);
    const mails = screen.getAllByRole("link", { name: (n) => n.includes(profile.email) });
    expect(mails.length).toBeGreaterThan(0);
    mails.forEach((a) => expect(a.getAttribute("href")).toBe(`mailto:${profile.email}`));
  });

  it("offers the CV as a download", () => {
    render(<App />);
    const cv = screen.getByRole("link", { name: /Download CV/ });
    expect(cv.getAttribute("href")).toBe(profile.cvUrl);
    expect(cv.hasAttribute("download")).toBe(true);
  });

  it("opens every external link in a new tab without leaking the opener", () => {
    render(<App />);
    const external = screen.getAllByRole("link").filter((a) => /^https?:/.test(a.getAttribute("href")));
    expect(external.length).toBeGreaterThan(0);
    for (const a of external) {
      expect(a.getAttribute("target")).toBe("_blank");
      expect(a.getAttribute("rel")).toContain("noopener");
    }
  });

  it("exposes the full name to assistive tech even though letters animate separately", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Fikri Nur Diega" })).toBeTruthy();
  });

  it("announces each stat once with its final value", () => {
    render(<App />);
    for (const s of stats) expect(screen.getByText(s.value, { selector: ".sr-only" })).toBeTruthy();
  });
});
