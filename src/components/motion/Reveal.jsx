import { m } from "motion/react";
import { EASE } from "./easing";

// Fades an element up the first time it scrolls into view. `as` picks the
// rendered tag (li, div, p…) so lists keep valid markup.
function Reveal({ as = "div", delay = 0, children, ...rest }) {
  const Tag = m[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      // Trigger a little before the element is fully on screen, and only once
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
