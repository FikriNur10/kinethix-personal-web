import { m } from "motion/react";
import CountUp from "./motion/CountUp";
import { EASE } from "./motion/easing";
import { profile, stats } from "../data/content";

const LETTER_STAGGER = 0.035;

// One clipped line of the name; each letter rises out of the clip in turn.
// Letters are aria-hidden because the h1 carries the full name as its label —
// otherwise screen readers would spell the name out letter by letter.
function NameLine({ text, startIndex, accent }) {
  return (
    <span className="-mb-[0.16em] block overflow-hidden pb-[0.16em] md:inline-block">
      {[...text].map((ch, i) => (
        <m.span
          key={i}
          aria-hidden="true"
          className="inline-block whitespace-pre"
          initial={{ y: "105%", opacity: 0, filter: "blur(10px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 + (startIndex + i) * LETTER_STAGGER }}
        >
          {ch}
        </m.span>
      ))}
      {accent && (
        <m.span
          aria-hidden="true"
          className="inline-block text-accent"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 14, delay: 0.15 + (startIndex + text.length) * LETTER_STAGGER + 0.15 }}
        >
          {accent}
        </m.span>
      )}
    </span>
  );
}

// Supporting hero blocks fade in after the name has mostly landed
function FadeIn({ order, className, children, as = "div" }) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.55 + order * 0.08 }}
    >
      {children}
    </Tag>
  );
}

function Hero() {
  const first = "Fikri Nur";
  const last = "Diega";

  return (
    <section id="top" aria-labelledby="hero-name" className="page-x flex flex-col gap-12 pb-14 pt-[120px] md:gap-14 md:pt-36">
      <FadeIn order={0} className="flex flex-wrap items-center justify-between gap-3">
        <p className="label flex gap-4">
          <span className="text-accent">(01)</span>
          {profile.role}
        </p>
        <p className="label">
          {profile.location} · {profile.timezone}
        </p>
      </FadeIn>

      {/* Sized in vw so the name always spans the grid: one line from md up,
          two larger lines on phones where one line would get too small to read.
          Each line is clipped for the rise-in; the bottom padding keeps the "g"
          descender inside the clip and the negative margin cancels it out so
          line spacing stays at 0.88. */}
      <h1
        id="hero-name"
        aria-label={profile.name}
        className="font-extrabold leading-[0.88] tracking-[-0.04em] text-[21vw] md:whitespace-nowrap md:text-[min(12.6vw,184px)]"
      >
        <NameLine text={first} startIndex={0} />{" "}
        <NameLine text={last} startIndex={first.length} accent="." />
      </h1>

      <div className="grid gap-12 md:grid-cols-12 md:items-end md:gap-6">
        <FadeIn order={1} className="flex flex-col gap-9 md:col-span-7">
          <p className="text-[26px] font-medium leading-[1.18] tracking-[-0.02em] md:text-[36px]">{profile.statement}</p>
          <div className="flex flex-wrap items-center gap-7">
            <m.a
              href="#work"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="inline-flex items-center gap-2.5 bg-accent px-6 py-4 font-semibold text-bg transition-colors hover:bg-ink"
            >
              See selected work <span aria-hidden="true">↓</span>
            </m.a>
            <a href={`mailto:${profile.email}`} className="font-medium underline underline-offset-4 hover:text-accent">
              {profile.email} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </FadeIn>

        <FadeIn as="dl" order={2} className="grid grid-cols-2 md:col-span-4 md:col-start-9">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col gap-1.5 py-5 ${i % 2 ? "pl-6" : ""}`}>
              <dt className="label order-2">{s.label}</dt>
              <dd className="order-1 text-[44px] font-extrabold leading-none tracking-[-0.035em] md:text-[56px]">
                {/* Starts as the stats block finishes fading in (FadeIn order 2 ≈ 0.71s) */}
                <CountUp value={s.value} delay={0.75} />
              </dd>
            </div>
          ))}
        </FadeIn>
      </div>

      <FadeIn order={3} className="flex flex-col gap-4">
        <div className="h-px w-full bg-line" />
        <div className="flex flex-wrap justify-between gap-3">
          <p className="label flex gap-3">
            <span className="text-accent">Currently</span>
            <span className="text-ink">{profile.current}</span>
          </p>
          <p className="label hidden md:block">
            Scroll <span aria-hidden="true">↓</span>
          </p>
        </div>
      </FadeIn>
    </section>
  );
}

export default Hero;
