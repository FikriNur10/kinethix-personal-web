import SectionHeader from "./SectionHeader";
import Reveal from "./motion/Reveal";
import { certifications, education, experience } from "../data/content";

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="page-x pb-24 md:pb-32">
      <SectionHeader titleId="experience-title" index="05" title="Experience" aside="2019 — Present" />
      <ol>
        {experience.map((e) => (
          <Reveal as="li"
            key={`${e.period}-${e.role}`}
            className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-6"
          >
            <p className={`label md:col-span-3 md:pt-1.5 ${e.current ? "text-accent" : ""}`}>{e.period}</p>
            <div className="flex flex-col gap-1 md:col-span-6">
              <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.02em] md:text-[22px]">{e.role}</h3>
              <p className="text-[15px] text-muted">{e.org}</p>
            </div>
            <p className="label md:col-span-3 md:pt-1.5 md:text-right">{e.location}</p>
          </Reveal>
        ))}
      </ol>
      <Reveal className="grid gap-10 pt-12 md:grid-cols-2 md:gap-6">
        <div className="flex flex-col gap-2.5">
          <h3 className="label text-accent">Education</h3>
          <p className="text-[18px] font-medium leading-snug">{education.school}</p>
          <p className="label">{education.detail}</p>
        </div>
        <div className="flex flex-col gap-2.5">
          <h3 className="label text-accent">Certifications &amp; awards</h3>
          <ul className="flex flex-col gap-2.5">
            {certifications.map((c) => (
              <li key={c} className="text-[18px] font-medium leading-snug">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

export default Experience;
