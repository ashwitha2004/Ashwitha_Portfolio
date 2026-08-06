import { softSkillsList, sectionCopy } from '../data/portfolioData';

const SoftSkillCard = ({ skill, index }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={index * 70}
    className="group border-t border-rule pt-5 transition-colors duration-500 hover:border-accent"
  >
    <div className="mb-3 text-xl grayscale-[45%] transition-all duration-300 group-hover:grayscale-0">
      {skill.icon}
    </div>
    <h3 className="font-display text-xl text-ink mb-2">{skill.name}</h3>
    <p className="text-ink-soft text-[0.85rem] leading-relaxed">{skill.desc}</p>
  </div>
);

const SoftSkills = () => {
  return (
    <section
      id="strengths"
      className="bg-paper pt-24 pb-24 px-6 md:px-12 w-full font-sans border-b border-rule"
    >
      <div className="max-w-6xl mx-auto">

        <div data-aos="fade-up" className="mb-14 flex items-center gap-5">
          <span className="eyebrow text-ink-mute whitespace-nowrap">07 — Working style</span>
          <span className="h-px flex-1 bg-rule" />
        </div>

        <div data-aos="fade-up" className="mb-16 max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] mb-6">
            {sectionCopy.strengths.heading}
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed max-w-xl">
            {sectionCopy.strengths.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {softSkillsList.map((skill, index) => (
            <SoftSkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default SoftSkills;
