import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { skillsContent } from '../data/portfolioData';

// One step of the process. Becomes "active" as the scroll-driven rule
// reaches it, which reads as the sequence being walked rather than decorated.
const Step = ({ number, title, text, index, pathLength, containerRef }) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!ref.current || !containerRef.current) return;

    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const triggerY = cardRect.top - containerRect.top + 40;
    const lineTipY = latest * containerRect.height;

    setIsActive(lineTipY >= triggerY);
  });

  return (
    <div
      ref={ref}
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className="relative grid grid-cols-[auto_1fr] gap-6 md:gap-12 pb-14 last:pb-0"
    >
      {/* Number in the margin, with its own marker on the rule */}
      <div className="relative w-14 md:w-24 shrink-0">
        <span
          className={`font-display text-3xl md:text-5xl leading-none transition-colors duration-500 ${
            isActive ? 'text-accent' : 'text-ink-mute/45'
          }`}
        >
          {number}
        </span>
      </div>

      <div className="max-w-xl pt-1">
        <h3
          className={`font-display text-2xl md:text-3xl mb-3 transition-colors duration-500 ${
            isActive ? 'text-ink' : 'text-ink/55'
          }`}
        >
          {title}
        </h3>
        <p className="text-ink-soft text-[0.95rem] md:text-base leading-[1.75]">{text}</p>
      </div>
    </div>
  );
};

const Services = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="bg-paper pt-24 pb-24 px-6 md:px-12 w-full font-sans border-b border-rule"
    >
      <div className="max-w-6xl mx-auto">

        <div data-aos="fade-up" className="mb-14 flex items-center gap-5">
          <span className="eyebrow text-ink-mute whitespace-nowrap">03 — {skillsContent.badge}</span>
          <span className="h-px flex-1 bg-rule" />
        </div>

        <div data-aos="fade-up" className="mb-20 max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] mb-6">
            {skillsContent.heading}
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed max-w-xl">
            {skillsContent.description}
          </p>
        </div>

        {/* Steps, tracked by a rule that fills as you scroll */}
        <div ref={containerRef} className="relative pl-2">
          {/* Static track */}
          <span className="absolute left-[calc(1.75rem)] md:left-[calc(3rem)] top-2 bottom-2 w-px bg-rule" />
          {/* Progress fill */}
          <motion.span
            style={{ scaleY: pathLength }}
            className="absolute left-[calc(1.75rem)] md:left-[calc(3rem)] top-2 bottom-2 w-px origin-top bg-accent"
          />

          <div className="relative">
            {skillsContent.cards.map((card, index) => (
              <Step
                key={card.number}
                number={card.number}
                title={card.title}
                text={card.text}
                index={index}
                pathLength={pathLength}
                containerRef={containerRef}
              />
            ))}
          </div>
        </div>

        <p data-aos="fade-up" className="mt-14 pl-2 font-display italic text-2xl text-accent">
          {skillsContent.endText}
        </p>
      </div>
    </section>
  );
};

export default Services;
