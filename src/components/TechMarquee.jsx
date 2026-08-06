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
          className="shrink-0 border border-rule-dark px-5 py-2 text-[0.8rem] font-medium tracking-wide text-paper/65 whitespace-nowrap transition-colors duration-300 hover:border-accent-lt hover:text-paper"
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
      className="relative w-full overflow-hidden bg-ink py-12 md:py-16"
      aria-label="Technologies I work with"
    >
      <div className="relative z-10 flex flex-col gap-3">
        <p className="eyebrow mb-6 text-center text-paper/35">
          The stack I reach for
        </p>
        <Row items={topRow} duration="38s" />
        <Row items={bottomRow} duration="46s" reverse />
      </div>
    </section>
  );
};

export default TechMarquee;
