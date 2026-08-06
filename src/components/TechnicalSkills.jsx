import { technicalSkills } from '../data/portfolioData';

const SkillProgress = ({ name, level }) => (
  <div className="mb-3.5">
    <div className="flex justify-between items-baseline mb-1.5">
      <span className="text-ink text-[0.85rem] font-medium">{name}</span>
      <span className="text-ink-mute text-[0.7rem] font-mono tabular-nums">{level}</span>
    </div>
    <div className="w-full h-px bg-rule relative overflow-hidden">
      <div
        className="absolute inset-y-0 left-0 bg-accent transition-all duration-1000 ease-out"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
);

const SkillCard = ({ category, index }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={index * 90}
    className="border-t border-ink pt-6"
  >
    <h3 className="font-display text-2xl text-ink mb-6">{category.title}</h3>
    <div>
      {category.skills.map((skill) => (
        <SkillProgress key={skill.name} name={skill.name} level={skill.level} />
      ))}
    </div>
  </div>
);

const TechnicalSkills = () => {
  return (
    <section id="skills" className="bg-paper-alt pt-24 pb-24 px-6 md:px-12 w-full font-sans border-b border-rule">
      <div className="max-w-6xl mx-auto">

        <div data-aos="fade-up" className="mb-14 flex items-center gap-5">
          <span className="eyebrow text-ink-mute whitespace-nowrap">02 — Technical stack</span>
          <span className="h-px flex-1 bg-rule" />
        </div>

        <div data-aos="fade-up" className="mb-16 max-w-2xl">
          <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] mb-5">
            What I build with
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed">
            Languages, frameworks and infrastructure I&apos;ve shipped real work in — rated on
            what I&apos;d be comfortable being interviewed about.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
          {technicalSkills.categories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechnicalSkills;
