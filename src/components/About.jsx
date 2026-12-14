import SectionHeader from "./SectionHeader";
import Reveal from "./motion/Reveal";
import Portrait from "../images/Profile picture_2.jpg";
import { about, profile } from "../data/content";

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="page-x pb-24 md:pb-32">
      <SectionHeader titleId="about-title" index="04" title="About" aside={profile.location} />
      <div className="grid gap-10 pt-14 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-4">
          <img src={Portrait} alt={profile.name} loading="lazy" className="aspect-[4/5] w-full object-cover" />
        </Reveal>
        <Reveal className="flex flex-col gap-10 md:col-span-7 md:col-start-6">
          <p className="text-[32px] font-bold leading-[1.08] tracking-[-0.035em] md:text-[44px]">{about.headline}</p>
          <p className="max-w-[62ch] text-[17px] leading-[1.6] text-muted md:text-[19px]">{about.body}</p>
          <ol>
            {about.principles.map((p, i) => (
              <li key={p.title} className="grid gap-2 border-t border-line py-5 md:grid-cols-[40px_1fr_1.4fr] md:gap-6">
                <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[20px] font-semibold leading-tight">{p.title}</h3>
                <p className="text-base leading-[1.55] text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
