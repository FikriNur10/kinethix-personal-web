import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import KinethixLogo from "../images/Kinethix_White.png";
import { EASE } from "./motion/easing";
import { navLinks, profile } from "../data/content";

const menuList = {
  open: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
  closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};
const menuItem = {
  open: { y: "0%", opacity: 1, transition: { duration: 0.6, ease: EASE } },
  closed: { y: "100%", opacity: 0, transition: { duration: 0.3, ease: EASE } },
};

function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // While the full-screen menu is open: freeze page scroll behind it and let
  // Escape close it, like a dialog.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* The blur lives on its own layer: backdrop-filter on the header itself
          would make it the containing block for the fixed mobile menu and clip
          the menu to the 72px bar. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 border-b border-line/60 bg-bg/80 backdrop-blur-md" />

      {/* Three-column grid on desktop keeps the links truly centered regardless of
          how wide the logo or status blocks are; flex space-between would not. */}
      <div className="page-x flex h-[72px] items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Logo-only brand: the name is already the hero h1, so the link label
            carries it for screen readers instead of repeating it visually. */}
        <a href="#top" onClick={close} aria-label={`${profile.name} — back to top`} className="flex items-center justify-self-start">
          <img src={KinethixLogo} alt="" className="h-8 w-auto" />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="label text-[13px] text-ink transition-colors hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="label hidden items-center gap-2 justify-self-end text-[13px] text-ink md:flex">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-available" />
          {profile.status}
        </p>

        <button
          type="button"
          className="label text-[13px] text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="fixed inset-x-0 bottom-0 top-[72px] flex flex-col justify-between bg-bg md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.55, ease: EASE } }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.4, ease: EASE, delay: 0.1 } }}
          >
            <m.ul className="page-x flex flex-col pt-6" variants={menuList} initial="closed" animate="open" exit="closed">
              {navLinks.map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b border-line">
                  <m.a
                    href={l.href}
                    onClick={close}
                    variants={menuItem}
                    className="flex items-baseline justify-between py-4 text-[44px] font-extrabold leading-none tracking-[-0.04em]"
                  >
                    {l.label}
                    <span aria-hidden="true" className="label text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </m.a>
                </li>
              ))}
            </m.ul>
            <m.div
              className="page-x flex flex-col gap-3 pb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.45 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <p className="label flex items-center gap-2 text-ink">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-available" />
                {profile.status}
              </p>
              <a href={`mailto:${profile.email}`} className="text-[18px] font-medium underline underline-offset-4">
                {profile.email}
              </a>
            </m.div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Nav;
