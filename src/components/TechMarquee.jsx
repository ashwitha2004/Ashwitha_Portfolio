import { marqueeTech } from '../data/portfolioData';

// Two identical halves side by side; the CSS animation translates the track
// exactly -50%, so the second half lands where the first began — no visible seam.
const Row = ({ items, duration, reverse = false }) => (
  <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
    <div
      className={`marquee-track flex shrink-0 items-center gap-3 pr-3 ${reverse ? 'reverse' : ''}`}
      style={{ '--marquee-duration': duration }}
    >
      {[...items, ...items].map((tech, i) => (
        <span
          key={`${tech}-${i}`}
          className="shrink-0 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-bold tracking-wide text-white/70 whitespace-nowrap transition-colors duration-300 hover:border-[#ff2a2a]/60 hover:bg-[#ff2a2a]/15 hover:text-white"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
);

const TechMarquee = () => {
  const mid = Math.ceil(marqueeTech.length / 2);
  const topRow = marqueeTech.slice(0, mid);
  const bottomRow = marqueeTech.slice(mid);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#0a0a0a] py-10 md:py-14"
      aria-label="Technologies I work with"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="relative z-10 flex flex-col gap-3">
        <p className="mb-2 text-center text-[0.65rem] font-black uppercase tracking-[0.25em] text-white/30">
          The stack I reach for
        </p>
        <Row items={topRow} duration="38s" />
        <Row items={bottomRow} duration="46s" reverse />
      </div>
    </section>
  );
};

export default TechMarquee;
