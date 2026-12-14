import SectionHeader from "./SectionHeader";
import Reveal from "./motion/Reveal";
import KinethixLogo from "../images/Kinethix_White.png";
import { profile } from "../data/content";

function Contact() {
  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="page-x pb-24">
        <SectionHeader titleId="contact-title" index="07" title="Contact" aside="Open for freelance & collaboration" />
        <Reveal as="p"
          className="max-w-[10em] pt-14 text-[56px] font-extrabold leading-[0.95] tracking-[-0.045em] md:text-[112px]"
        >
          Have a problem that needs to ship<span className="text-accent">?</span>
        </Reveal>
        <Reveal className="flex flex-col gap-10 pt-14 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="label">Email</p>
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-[28px] font-semibold leading-tight tracking-[-0.03em] underline underline-offset-[6px] hover:text-accent md:text-[48px]"
            >
              {profile.email} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ul className="flex flex-wrap gap-8">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="label text-sm text-ink hover:text-accent">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
            <li>
              <a href={profile.cvUrl} download className="label text-sm text-ink hover:text-accent">
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </li>
          </ul>
        </Reveal>
      </section>

      <footer className="page-x pb-10">
        <div className="h-px w-full bg-line" />
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <div className="flex items-center gap-3.5">
            <img src={KinethixLogo} alt="" className="h-6 w-auto" />
            <p className="label">© {new Date().getFullYear()} {profile.name}</p>
          </div>
          <p className="label hidden md:block">{profile.location}</p>
          <a href="#top" className="label text-ink hover:text-accent">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}

export default Contact;
