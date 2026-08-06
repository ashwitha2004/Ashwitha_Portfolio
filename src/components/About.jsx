import stackImage from '../assets/about/ashwitha-avatar.png';
import { aboutContent, personalInfo } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const PythonIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M63.4 6.1c-31.2 0-29.3 13.5-29.3 13.5v14h29.7v4.2H22.6S8 36.1 8 67.7c0 31.6 12.8 30.5 12.8 30.5h7.6V83.2s-.4-12.8 12.6-12.8h29.5s12.2.2 12.2-11.8V18.2S84.5 6.1 63.4 6.1zm-16.3 9.3a4.7 4.7 0 110 9.4 4.7 4.7 0 010-9.4z"/>
      <path fill="#FFD43B" d="M64.6 121.9c31.2 0 29.3-13.5 29.3-13.5v-14H64.2v-4.2h41.2S120 92 120 60.3c0-31.6-12.8-30.5-12.8-30.5h-7.6v15s.4 12.8-12.6 12.8H57.5s-12.2-.2-12.2 11.8v29.4s-1.9 23.1 19.3 23.1zm16.3-9.3a4.7 4.7 0 110-9.4 4.7 4.7 0 010 9.4z"/>
    </svg>
    <span className="text-[0.68rem] font-bold text-ink-mute uppercase tracking-wider">Python</span>
  </div>
);

const FastAPIIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <circle cx="64" cy="64" r="58" fill="#009485"/>
      <path fill="#FFF" d="M58 18L26 68h24l-6 42 34-52H54l4-40z"/>
    </svg>
    <span className="text-[0.68rem] font-bold text-ink-mute uppercase tracking-wider">FastAPI</span>
  </div>
);

const ReactIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <g stroke="#00d8ff" strokeWidth="5" fill="none" transform="translate(10, 10)">
        <ellipse cx="54" cy="54" rx="18" ry="50" transform="rotate(30 54 54)" />
        <ellipse cx="54" cy="54" rx="18" ry="50" transform="rotate(90 54 54)" />
        <ellipse cx="54" cy="54" rx="18" ry="50" transform="rotate(150 54 54)" />
        <circle cx="54" cy="54" r="8" fill="#00d8ff" />
      </g>
    </svg>
    <span className="text-[0.68rem] font-bold text-ink-mute uppercase tracking-wider">React & Next.js</span>
  </div>
);

const NodeIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path
        fill="#539E43"
        d="M64 8.4a5.6 5.6 0 012.8.75l43.1 24.9a5.6 5.6 0 012.8 4.85v49.8a5.6 5.6 0 01-2.8 4.85l-43.1 24.9a5.6 5.6 0 01-5.6 0l-43.1-24.9a5.6 5.6 0 01-2.8-4.85V38.9a5.6 5.6 0 012.8-4.85l43.1-24.9A5.6 5.6 0 0164 8.4z"
      />
      <path
        fill="#FFF"
        d="M64 96.6c-1.1 0-2.2-.3-3.2-.85L50.6 89.7c-1.5-.85-.77-1.15-.27-1.32 2-.7 2.4-.86 4.55-2.07.22-.13.52-.08.75.06l7.9 4.7c.29.16.7.16.96 0l30.8-17.8c.29-.17.47-.5.47-.84V36.85c0-.35-.18-.68-.48-.85l-30.8-17.77c-.28-.17-.66-.17-.95 0L32.8 36c-.3.17-.48.51-.48.85v35.58c0 .34.18.66.48.83l8.44 4.88c4.58 2.29 7.38-.41 7.38-3.12V39.9c0-.5.4-.89.9-.89h3.9c.49 0 .89.4.89.89V75.02c0 6.11-3.33 9.62-9.13 9.62-1.78 0-3.19 0-7.11-1.93l-8.08-4.65a6.46 6.46 0 01-3.21-5.58V36.85c0-2.3 1.23-4.44 3.21-5.58l30.85-17.8a6.7 6.7 0 016.42 0l30.8 17.8a6.46 6.46 0 013.22 5.58v35.58a6.48 6.48 0 01-3.22 5.58l-30.8 17.8c-.98.55-2.09.79-3.19.79z"
      />
      <path
        fill="#FFF"
        d="M73.5 72.16c-13.48 0-16.3-6.19-16.3-11.38 0-.49.39-.89.89-.89h3.97c.44 0 .81.32.88.75.6 4.04 2.38 6.08 10.55 6.08 6.5 0 9.27-1.47 9.27-4.92 0-1.98-.79-3.46-10.9-4.45-8.45-.84-13.68-2.7-13.68-9.46 0-6.23 5.25-9.94 14.05-9.94 9.89 0 14.78 3.43 15.4 10.8a.9.9 0 01-.89.97h-3.99a.89.89 0 01-.86-.7c-.96-4.25-3.28-5.6-9.67-5.6-7.15 0-7.98 2.49-7.98 4.36 0 2.26 1 2.93 10.58 4.19 9.5 1.26 13.99 3.04 13.99 9.71 0 6.72-5.6 10.58-15.37 10.58z"
      />
    </svg>
    <span className="text-[0.68rem] font-bold text-ink-mute uppercase tracking-wider">Node.js</span>
  </div>
);

// RAG / LLM orchestration — the AI capability that carries the most weight.
const AIIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128" fill="none">
      <g stroke="#1b4fd8" strokeWidth="5" strokeLinecap="round">
        <path d="M64 30v22M64 76v22M43 42l-18 11M103 42l18 11M43 86l-18-11M103 86l18-11" />
      </g>
      <circle cx="64" cy="64" r="15" fill="#1b4fd8" />
      <g fill="#5b86f0">
        <circle cx="64" cy="24" r="9" />
        <circle cx="64" cy="104" r="9" />
        <circle cx="21" cy="39" r="9" />
        <circle cx="107" cy="39" r="9" />
        <circle cx="21" cy="89" r="9" />
        <circle cx="107" cy="89" r="9" />
      </g>
    </svg>
    <span className="text-[0.68rem] font-bold text-ink-mute uppercase tracking-wider">RAG & LangChain</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-paper pt-24 pb-24 px-6 md:px-12 w-full relative font-sans border-b border-rule">
      <div className="max-w-6xl mx-auto">

        {/* Section label + hairline, replacing the pill badge */}
        <div data-aos="fade-up" className="mb-14 flex items-center gap-5">
          <span className="eyebrow text-ink-mute whitespace-nowrap">01 — About</span>
          <span className="h-px flex-1 bg-rule" />
        </div>

        <div className="flex flex-col md:flex-row gap-14 md:gap-20 items-start">

          {/* Left: editorial portrait plate with caption */}
          <figure data-aos="fade-up" className="w-full md:w-[300px] shrink-0 m-0">
            <div className="relative">
              <div className="w-full aspect-[4/5] overflow-hidden bg-paper-alt">
                <img
                  src={stackImage}
                  alt="Kavvam Ashwitha — AI Full Stack Developer"
                  className="w-full h-full object-cover object-top grayscale-[35%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
              {/* Offset rule frame — quiet, printed feel */}
              <span className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full border border-accent/35" />
            </div>
            <figcaption className="mt-5 flex gap-3 text-ink-mute">
              <span className="figure-num text-accent">Fig. 1</span>
              <span className="text-[0.72rem] leading-relaxed">
                {personalInfo.name}, {personalInfo.location}
              </span>
            </figcaption>
          </figure>

          {/* Right: the essay */}
          <div data-aos="fade-up" data-aos-delay="150" className="flex-1">
            <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] mb-8">
              {aboutContent.heading}
            </h2>
            <p
              className="text-ink-soft text-lg md:text-xl leading-[1.75] max-w-2xl [&_span]:font-display [&_span]:text-ink [&_span]:not-italic"
              dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
            />

            {/* Core stack, as a labelled row rather than floating logos */}
            <div className="mt-14 pt-8 border-t border-rule">
              <p className="eyebrow text-ink-mute mb-7">Core stack</p>
              <div className="flex flex-wrap items-start gap-x-10 gap-y-8 md:gap-x-12">
                <div data-aos="fade-up" data-aos-delay="250" className="transition-transform duration-300 hover:-translate-y-1">
                  <PythonIcon />
                </div>
                <div data-aos="fade-up" data-aos-delay="320" className="transition-transform duration-300 hover:-translate-y-1">
                  <FastAPIIcon />
                </div>
                <div data-aos="fade-up" data-aos-delay="390" className="transition-transform duration-300 hover:-translate-y-1">
                  <NodeIcon />
                </div>
                <div data-aos="fade-up" data-aos-delay="460" className="transition-transform duration-300 hover:-translate-y-1">
                  <ReactIcon />
                </div>
                <div data-aos="fade-up" data-aos-delay="530" className="transition-transform duration-300 hover:-translate-y-1">
                  <AIIcon />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
