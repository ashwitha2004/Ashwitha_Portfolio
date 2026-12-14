import { projects, socialLinks, sectionCopy } from '../data/portfolioData';

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const ProjectCard = ({ project, aosDelay }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={aosDelay}
    className="group border-t border-rule-dark pt-8 transition-colors duration-500 hover:border-accent-lt"
  >
    <div>
      {/* Badge */}
      {project.badge && (
        <span className="eyebrow mb-5 inline-block text-accent-lt">
          {project.badge}
        </span>
      )}

      {/* Number + Title */}
      <div className="mb-5 flex items-baseline gap-5">
        <span className="figure-num text-paper/30">{project.number}</span>
        <h3 className="font-display text-3xl md:text-[2.6rem] leading-tight text-paper">
          {project.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-paper/60 text-[0.95rem] md:text-base leading-[1.75] mb-7 max-w-3xl">
        {project.description}
      </p>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8">
        {project.techTags.map((tag) => (
          <span
            key={tag}
            className="text-[0.72rem] font-medium tracking-wide text-paper/45 transition-colors duration-300 group-hover:text-paper/70"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        {/* GitHub */}
        {project.links.github && (
          <a 
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-paper/30 px-5 py-2.5 text-[0.78rem] font-semibold tracking-wide text-paper hover:bg-paper hover:text-ink transition-colors duration-300"
          >
            <GitHubIcon />
            GitHub
          </a>
        )}

        {/* Case study */}
        {project.links.caseStudy && (
          <a
            href={project.links.caseStudy}
            className="flex items-center gap-2 border border-accent-lt px-5 py-2.5 text-[0.78rem] font-semibold tracking-wide text-accent-lt hover:bg-accent-lt hover:text-ink transition-colors duration-300"
          >
            Read Case Study →
          </a>
        )}

        {/* Live Demo (single) */}
        {project.links.demo !== undefined && (
          <a 
            href={project.links.demo || '#'}
            target={project.links.demo ? "_blank" : undefined}
            rel={project.links.demo ? "noopener noreferrer" : undefined}
            className={`flex items-center gap-2 px-5 py-2.5 text-[0.78rem] font-semibold tracking-wide transition-colors duration-300 ${
              project.links.demo
                ? 'bg-accent text-paper hover:bg-accent-lt'
                : 'border border-paper/12 text-paper/30 cursor-not-allowed'
            }`}
          >
            <ExternalLinkIcon />
            {project.links.demo ? 'Live Demo' : 'Demo Coming Soon'}
          </a>
        )}

        {/* Frontend Demo (Karigar) */}
        {project.links.frontendDemo && (
          <a 
            href={project.links.frontendDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-accent text-paper text-[0.78rem] font-semibold tracking-wide hover:bg-accent-lt transition-colors duration-300"
          >
            <ExternalLinkIcon />
            Frontend Demo
          </a>
        )}

        {/* Backend API (Karigar) */}
        {project.links.backendApi && (
          <a 
            href={project.links.backendApi}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-paper/30 px-5 py-2.5 text-[0.78rem] font-semibold tracking-wide text-paper hover:bg-paper hover:text-ink transition-colors duration-300"
          >
            <ExternalLinkIcon />
            Backend API
          </a>
        )}
      </div>
    </div>
  </div>
);

const Projects = () => {
  return (
    <section id="projects" className="bg-ink pt-24 pb-28 px-6 md:px-12 w-full relative font-sans">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div data-aos="fade-up" className="mb-14 flex items-center gap-5">
          <span className="eyebrow text-paper/40 whitespace-nowrap">05 — {sectionCopy.projects.badge}</span>
          <span className="h-px flex-1 bg-rule-dark" />
        </div>

        <div data-aos="fade-up" className="mb-20 max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl text-paper leading-[1.05] mb-6">
            {sectionCopy.projects.heading}{' '}
            <span className="italic text-accent-lt">{sectionCopy.projects.headingBreak}</span>
          </h2>
          <p className="text-paper/55 text-base md:text-lg max-w-xl leading-relaxed">
            {sectionCopy.projects.description}
          </p>
        </div>

        {/* Project Cards */}
        <div className="flex flex-col gap-14">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              aosDelay={String((index + 1) * 100)}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <div data-aos="fade-up" className="mt-20 flex justify-center">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 border-b border-paper/30 pb-2 font-display text-2xl text-paper transition-colors duration-300 hover:border-accent-lt hover:text-accent-lt"
          >
            Explore all repositories
            <svg className="w-5 h-5 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
