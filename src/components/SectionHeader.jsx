import { m } from "motion/react";
import Reveal from "./motion/Reveal";
import { EASE } from "./motion/easing";

function SectionHeader({ titleId, index, title, aside }) {
  return (
    <div className="flex flex-col gap-5">
      <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex items-center gap-4">
          <span className="label text-[13px] text-accent">({index})</span>
          <h2 id={titleId} className="text-[40px] font-bold leading-none tracking-[-0.035em] md:text-[56px]">
            {title}
          </h2>
        </div>
        {aside && <p className="label">{aside}</p>}
      </Reveal>
      {/* The rule draws left to right as the section arrives */}
      <m.div
        aria-hidden="true"
        className="h-px w-full origin-left bg-ink"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
      />
    </div>
  );
}

export default SectionHeader;
