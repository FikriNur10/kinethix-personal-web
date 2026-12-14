import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotionConfig } from "motion/react";
import { parseStat } from "./parseStat";

function format(n, grouped) {
  const rounded = Math.round(n);
  return grouped ? rounded.toLocaleString("en-US") : String(rounded);
}

function CountUp({ value, className, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  // Follows <MotionConfig reducedMotion> (App sets "user", i.e. the OS setting),
  // so this stays consistent with every other animation on the page.
  const reduce = useReducedMotionConfig();
  const parsed = parseStat(value);
  const [shown, setShown] = useState(() => (parsed && !reduce ? format(0, parsed.grouped) : null));

  useEffect(() => {
    if (!parsed || reduce || !inView) return undefined;
    const controls = animate(0, parsed.target, {
      duration: 1.8,
      delay,
      ease: [0.25, 1, 0.5, 1],
      onUpdate: (v) => setShown(format(v, parsed.grouped)),
    });
    return () => controls.stop();
    // parsed is derived from value; depending on value avoids re-running on every render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);

  // Non-numeric values and reduced-motion users get the final value straight away
  const text = parsed && shown !== null ? `${parsed.prefix}${shown}${parsed.suffix}` : value;

  return (
    <span ref={ref} className={className}>
      {/* Screen readers get the real value once, not every intermediate frame */}
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}

export default CountUp;
