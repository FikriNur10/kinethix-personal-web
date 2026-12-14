import { describe, expect, it } from "vitest";
import * as content from "./content";

describe("content", () => {
  it("gives every selected-work case a title, description, meta rows and panel items", () => {
    expect(content.selectedWork.length).toBeGreaterThan(0);
    for (const c of content.selectedWork) {
      expect(c.title).toBeTruthy();
      expect(c.desc).toBeTruthy();
      expect(c.meta.length).toBeGreaterThan(0);
      c.meta.forEach(([k, v]) => {
        expect(k).toBeTruthy();
        expect(v).toBeTruthy();
      });
      expect(c.panel.length).toBeGreaterThan(0);
    }
  });

  it("uses unique titles so list keys never collide", () => {
    for (const list of [content.selectedWork, content.moreWork, content.archive, content.stack]) {
      const titles = list.map((i) => i.title);
      expect(new Set(titles).size).toBe(titles.length);
    }
    const jobs = content.experience.map((e) => `${e.period}-${e.role}`);
    expect(new Set(jobs).size).toBe(jobs.length);
  });

  it("only links archive projects over https or leaves them unlinked", () => {
    for (const a of content.archive) {
      if (a.href !== null) expect(a.href).toMatch(/^https:\/\//);
      expect(a.cover).toBeTruthy();
    }
  });

  it("marks exactly one experience entry as current", () => {
    expect(content.experience.filter((e) => e.current)).toHaveLength(1);
  });

  it("keeps the phone number out of the page copy", () => {
    // The phone number lives only in the downloadable CV, never in rendered text
    const serialized = JSON.stringify(content);
    expect(serialized).not.toMatch(/\+62|822[-\s]?4610/);
  });

  it("points nav links at in-page anchors", () => {
    content.navLinks.forEach((l) => expect(l.href).toMatch(/^#[a-z-]+$/));
  });
});
