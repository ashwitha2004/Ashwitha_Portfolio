import { internshipsList, sectionCopy, education } from '../data/portfolioData';

const InternshipCard = ({ intern, index }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={index * 120}
    className="group border-t border-rule pt-7 transition-colors duration-500 hover:border-accent"
  >
    <div className="flex items-baseline justify-between gap-4 mb-5">
      <span className="text-[0.7rem] font-mono tracking-wide text-ink-mute">
        {intern.duration}
      </span>
      <span className="eyebrow text-accent">{intern.type}</span>
    </div>

    <h3 className="font-display text-2xl md:text-[1.75rem] leading-tight text-ink mb-1">
      {intern.role}
    </h3>
    <p className={`text-[0.78rem] font-semibold tracking-wide text-ink-soft ${intern.about ? 'mb-3' : 'mb-6'}`}>
      {intern.url ? (
        <a
          href={intern.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 decoration-1 hover:text-accent transition-colors"
        >
          {intern.organization} ↗
        </a>
      ) : (
        intern.organization
      )}
    </p>
    {intern.about && (
      <p className="text-[0.85rem] italic leading-relaxed text-ink-mute mb-6">{intern.about}</p>
    )}

    <ul className="mb-7 space-y-1.5">
      {intern.skills.map((skill, i) => (
        <li key={i} className="flex gap-3 text-[0.9rem] leading-relaxed text-ink-soft">
          <span className="mt-[0.55em] h-px w-3 shrink-0 bg-ink-mute" />
          {skill}
        </li>
      ))}
    </ul>

    <div className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-rule pt-4">
      {intern.tech.map((t) => (
        <span key={t} className="text-[0.7rem] font-medium tracking-wide text-ink-mute">
          {t}
        </span>
      ))}
    </div>
  </div>
);

const Internships = () => {
  return (
    <section
      id="experience"
      className="bg-paper-alt pt-24 pb-24 px-6 md:px-12 w-full font-sans border-b border-rule"
    >
      <div className="max-w-6xl mx-auto">

        <div data-aos="fade-up" className="mb-14 flex items-center gap-5">
          <span className="eyebrow text-ink-mute whitespace-nowrap">06 — Experience</span>
          <span className="h-px flex-1 bg-rule" />
        </div>

        <div data-aos="fade-up" className="mb-16 max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] mb-6">
            {sectionCopy.experience.heading}
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed max-w-xl">
            {sectionCopy.experience.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
          {internshipsList.map((intern, index) => (
            <InternshipCard key={intern.organization} intern={intern} index={index} />
          ))}
        </div>

        {/* Education */}
        <div id="education" data-aos="fade-up" className="mt-20 pt-10 border-t border-ink">
          <p className="eyebrow text-ink-mute mb-8">Education</p>
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-3 mb-3">
            <h3 className="font-display text-2xl md:text-3xl text-ink">
              {education.degree}
            </h3>
            <span className="text-[0.7rem] font-mono tracking-wide text-ink-mute shrink-0">
              {education.duration}
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 mb-4">
            <p className="text-[0.85rem] font-semibold tracking-wide text-ink-soft">
              {education.institution}
            </p>
            <p className="text-[0.8rem] text-ink-mute">
              CGPA <span className="text-accent font-semibold">{education.cgpa}</span>
            </p>
          </div>
          <p className="text-ink-soft text-[0.9rem] leading-relaxed max-w-xl">
            {education.note}
          </p>
        </div>

      </div>
    </section>
  );
};

export default Internships;
