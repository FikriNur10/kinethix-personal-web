import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import CountUp from "./CountUp";
import { parseStat } from "./parseStat";

const visible = (container) => container.querySelector('[aria-hidden="true"]').textContent;

describe("parseStat", () => {
  it.each([
    ["1,900+", { prefix: "", target: 1900, suffix: "+", grouped: true }],
    ["10+", { prefix: "", target: 10, suffix: "+", grouped: false }],
    ["4", { prefix: "", target: 4, suffix: "", grouped: false }],
    ["~50 repos", { prefix: "~", target: 50, suffix: " repos", grouped: false }],
  ])("splits %s into number and fixed text", (input, expected) => {
    expect(parseStat(input)).toEqual(expected);
  });

  it.each(["v2.0", "24/7", ",,+", "Many", ""])("leaves %j as plain text", (input) => {
    expect(parseStat(input)).toBeNull();
  });
});

describe("CountUp", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("counts up to the final value once in view", async () => {
    const { container } = render(
      <LazyMotion features={domAnimation}>
        <CountUp value="1,900+" />
      </LazyMotion>
    );

    await waitFor(() => expect(visible(container)).toBe("1,900+"), { timeout: 3000 });
  });

  it("starts from zero before it has been seen", () => {
    // An observer that never fires keeps the element "off screen"
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
    );
    const { container } = render(<CountUp value="1,900+" />);

    expect(visible(container)).toBe("0+");
  });

  it("shows the final value immediately when reduced motion is on", () => {
    const { container } = render(
      <MotionConfig reducedMotion="always">
        <CountUp value="50+" />
      </MotionConfig>
    );

    expect(visible(container)).toBe("50+");
  });

  it("still animates when reduced motion is explicitly off", () => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
    );
    const { container } = render(
      <MotionConfig reducedMotion="never">
        <CountUp value="50+" />
      </MotionConfig>
    );

    expect(visible(container)).toBe("0+");
  });

  it("renders non-numeric values unchanged", () => {
    const { container } = render(<CountUp value="24/7" />);
    expect(visible(container)).toBe("24/7");
  });

  it("gives screen readers the final value only once", () => {
    render(<CountUp value="10+" />);
    expect(screen.getByText("10+", { selector: ".sr-only" })).toBeTruthy();
  });
});
