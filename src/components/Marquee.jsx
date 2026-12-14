import { marqueeWords } from "../data/content";

function Track({ hidden }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-9 pr-9">
      {marqueeWords.map((w) => (
        <span key={w} className="flex items-center gap-9">
          <span className="whitespace-nowrap text-[26px] font-extrabold uppercase leading-none tracking-[-0.02em] md:text-[34px]">
            {w}
          </span>
          <span aria-hidden="true" className="text-[26px] font-extrabold text-accent md:text-[30px]">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

function Marquee() {
  return (
    <div className="overflow-hidden bg-ink py-5 text-bg">
      {/* Second copy is decorative: it only fills the gap while the first scrolls out */}
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        <Track />
        <Track hidden />
      </div>
    </div>
  );
}

export default Marquee;
