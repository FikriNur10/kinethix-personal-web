import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import SectionHeader from "./SectionHeader";
import Reveal from "./motion/Reveal";
import { EASE } from "./motion/easing";
import { archive, moreWork } from "../data/content";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function ArchiveCard({ item }) {
  const body = (
    <>
      <div className="aspect-[16/10] overflow-hidden border border-line bg-surface">
        <img
          src={item.cover}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
        />
      </div>
      <div className="flex items-start justify-between gap-4 pt-3">
        <h4 className="text-[17px] font-semibold leading-snug">{item.title}</h4>
        {item.href && (
          <span aria-hidden="true" className="text-muted group-hover:text-accent">
            ↗
          </span>
        )}
      </div>
      <p className="label pt-1">{item.type}</p>
    </>
  );

  return (
    <m.li variants={cardVariants}>
      {item.href ? (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className="group block">
          {body}
        </a>
      ) : (
        <div className="group">{body}</div>
      )}
    </m.li>
  );
}

function MoreWork() {
  const [archiveOpen, setArchiveOpen] = useState(false);

  return (
    <section id="more-work" aria-labelledby="more-work-title" className="page-x pb-24 md:pb-32">
      <SectionHeader titleId="more-work-title" index="03" title="More work" aside="Product · freelance · personal" />

      <div className="hidden gap-6 border-b border-line py-4 md:grid md:grid-cols-12">
        <span className="label md:col-span-6">Project</span>
        <span className="label md:col-span-2">Context</span>
        <span className="label md:col-span-4">Stack</span>
      </div>
      <ul>
        {moreWork.map((p) => (
          <Reveal as="li" key={p.title} className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-6">
            <div className="flex flex-col gap-1.5 md:col-span-6">
              <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.02em]">{p.title}</h3>
              <p className="max-w-[60ch] text-[15px] leading-[1.5] text-muted">{p.desc}</p>
            </div>
            <p className="label text-ink md:col-span-2 md:pt-1.5">{p.context}</p>
            <p className="font-mono text-[13px] leading-[1.45] md:col-span-4 md:pt-1">{p.stack}</p>
          </Reveal>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
        <p className="text-[18px] font-medium text-muted">Earlier web &amp; UI/UX projects — archive</p>
        <button
          type="button"
          aria-expanded={archiveOpen}
          aria-controls="archive-list"
          onClick={() => setArchiveOpen((v) => !v)}
          className="label text-ink hover:text-accent"
        >
          {archiveOpen ? "Hide archive ↑" : `View archive (${archive.length}) ↓`}
        </button>
      </div>

      {/* Height animates to "auto" so the page below slides instead of jumping;
          overflow is clipped only during the transition. */}
      <AnimatePresence initial={false}>
        {archiveOpen && (
          <m.div
            key="archive"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1, transition: { duration: 0.6, ease: EASE } }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.45, ease: EASE } }}
          >
            <m.ul
              id="archive-list"
              className="grid gap-x-6 gap-y-10 pt-10 sm:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              animate="shown"
              variants={{ shown: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
            >
              {archive.map((item) => (
                <ArchiveCard key={item.title} item={item} />
              ))}
            </m.ul>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default MoreWork;
