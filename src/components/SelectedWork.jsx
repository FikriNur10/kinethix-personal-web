import SectionHeader from "./SectionHeader";
import Reveal from "./motion/Reveal";
import { selectedWork } from "../data/content";

// Internal products have no public screenshots, so the visual slot is a
// typographic panel built from facts (modules, flows, signals) instead of an
// image placeholder that would read as unfinished.
function Panel({ index, title, items }) {
  return (
    <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden border border-line bg-surface p-7 md:aspect-[16/10.5] md:min-h-0">
      <p className="label">({title})</p>
      <ol className="relative z-10 mt-6 flex flex-col">
        {items.map((item, i) => (
          <li key={item} className="flex gap-4 border-t border-line py-2.5 text-[15px] md:text-base">
            <span className="label w-6 shrink-0 pt-0.5 text-accent">{String(i + 1).padStart(2, "0")}</span>
            {item}
          </li>
        ))}
      </ol>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-4 select-none text-[160px] font-extrabold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_#2B2B29]"
      >
        {index}
      </span>
    </div>
  );
}

function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="page-x mt-24 pb-24 md:mt-32 md:pb-32">
      <SectionHeader titleId="work-title" index="02" title="Selected work" aside={`${selectedWork.length} of 10+ production apps`} />
      <ol>
        {selectedWork.map((c, i) => {
          const index = String(i + 1).padStart(2, "0");
          return (
            <Reveal as="li" key={c.title} className="grid gap-8 border-b border-line py-12 md:grid-cols-12 md:gap-6">
              <div className="flex flex-col gap-2.5 md:col-span-2">
                <span className="text-[48px] font-extrabold leading-none tracking-[-0.04em] text-accent md:text-[64px]">{index}</span>
                <span className="label">{c.context}</span>
              </div>
              <div className="flex flex-col gap-6 md:col-span-5">
                <h3 className="text-[32px] font-bold leading-[1.05] tracking-[-0.035em] md:text-[40px]">{c.title}</h3>
                <p className="text-[17px] leading-[1.55] text-muted">{c.desc}</p>
                <dl className="flex flex-col">
                  {c.meta.map(([k, v]) => (
                    <div key={k} className="flex gap-4 border-t border-line py-3">
                      <dt className="label w-24 shrink-0">{k}</dt>
                      <dd className="font-mono text-[13px] leading-[1.45]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="md:col-span-5">
                <Panel index={index} title={c.panelTitle} items={c.panel} />
              </div>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}

export default SelectedWork;
