import SectionHeader from "./SectionHeader";
import Reveal from "./motion/Reveal";
import { stack } from "../data/content";

function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="page-x pb-24 md:pb-32">
      <SectionHeader titleId="stack-title" index="06" title="Stack" aside="Tools I ship with" />
      <ul className="grid gap-x-6 gap-y-12 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((s) => (
          <Reveal as="li" key={s.title} className="flex flex-col gap-3.5 border-t border-ink pt-4">
            <h3 className="label text-[13px] text-ink">{s.title}</h3>
            <p className="text-[17px] leading-[1.6] text-muted">{s.items}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export default Stack;
