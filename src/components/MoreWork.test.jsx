import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { LazyMotion, domAnimation } from "motion/react";
import MoreWork from "./MoreWork";
import { archive, moreWork } from "../data/content";

// MoreWork uses `m` components, which need the LazyMotion features App provides
const renderMoreWork = () =>
  render(
    <LazyMotion features={domAnimation} strict>
      <MoreWork />
    </LazyMotion>
  );

describe("MoreWork", () => {
  afterEach(cleanup);

  it("lists every project row", () => {
    renderMoreWork();
    for (const p of moreWork) expect(screen.getByRole("heading", { name: p.title })).toBeTruthy();
  });

  it("hides the archive by default", () => {
    renderMoreWork();
    const toggle = screen.getByRole("button", { name: `View archive (${archive.length}) ↓` });

    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.getElementById("archive-list")).toBeNull();
  });

  it("expands the archive with one card per project", () => {
    renderMoreWork();
    fireEvent.click(screen.getByRole("button", { name: /View archive/ }));

    const list = document.getElementById("archive-list");
    expect(list).not.toBeNull();
    expect(within(list).getAllByRole("listitem")).toHaveLength(archive.length);
    expect(screen.getByRole("button", { name: "Hide archive ↑" }).getAttribute("aria-expanded")).toBe("true");
  });

  it("links only archive items that have a destination, opening them safely", () => {
    renderMoreWork();
    fireEvent.click(screen.getByRole("button", { name: /View archive/ }));

    const links = within(document.getElementById("archive-list")).getAllByRole("link");
    expect(links).toHaveLength(archive.filter((a) => a.href).length);
    for (const a of links) {
      expect(a.getAttribute("target")).toBe("_blank");
      expect(a.getAttribute("rel")).toContain("noopener");
    }
  });

  it("collapses the archive again once its exit animation finishes", async () => {
    renderMoreWork();
    fireEvent.click(screen.getByRole("button", { name: /View archive/ }));
    fireEvent.click(screen.getByRole("button", { name: "Hide archive ↑" }));

    expect(screen.getByRole("button", { name: /View archive/ }).getAttribute("aria-expanded")).toBe("false");
    await waitFor(() => expect(document.getElementById("archive-list")).toBeNull());
  });
});
