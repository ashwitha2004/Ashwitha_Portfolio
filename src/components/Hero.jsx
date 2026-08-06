import { useEffect, useState, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import heroPortrait from '../assets/about/ashwitha-portrait.png';
import { heroContent, personalInfo, socialLinks } from '../data/portfolioData';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Types a role out, holds it, deletes it, moves to the next.
const useTypedRoles = (roles, { typeMs = 55, deleteMs = 28, holdMs = 1900 } = {}) => {
  // Seeded lazily so reduced-motion users get the final string on first paint,
  // without a setState-in-effect cascade.
  const [text, setText] = useState(() =>
    prefersReducedMotion() && roles?.length ? roles[0] : ''
  );
  const indexRef = useRef(0);
  const timer = useRef(null);

  useEffect(() => {
    if (!roles?.length || prefersReducedMotion()) return;

    let charCount = 0;
    let deleting = false;

    const tick = () => {
      const current = roles[indexRef.current];
      charCount += deleting ? -1 : 1;
      setText(current.slice(0, charCount));

      let delay = deleting ? deleteMs : typeMs;
      if (!deleting && charCount === current.length) {
        deleting = true;
        delay = holdMs;
      } else if (deleting && charCount === 0) {
        deleting = false;
        indexRef.current = (indexRef.current + 1) % roles.length;
        delay = 420;
      }
      timer.current = setTimeout(tick, delay);
    };

    timer.current = setTimeout(tick, 700);
    return () => clearTimeout(timer.current);
  }, [roles, typeMs, deleteMs, holdMs]);

  return text;
};

const Hero = () => {
  const typedRole = useTypedRoles(heroContent.roles);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden bg-ink">
      {/* Faint editorial grid, so the flat ink ground isn't dead space */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:96px_96px]" />


      {/* Left Floating Social Bar for Large Screens */}
      <div className="hidden lg:flex flex-col gap-6 fixed left-6 top-1/2 -translate-y-1/2 z-50 mix-blend-difference">
        <a 
          href={socialLinks.github} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-paper/60 hover:text-paper transition-all duration-300 transform hover:scale-125"
          aria-label="GitHub"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
          </svg>
        </a>
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-paper/60 hover:text-paper transition-all duration-300 transform hover:scale-125"
          aria-label="LinkedIn"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </a>
      </div>

      {/* Content Container */}
      <div className="relative z-20 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 pt-28 pb-0 text-left md:px-12 md:pt-24">

        {/* Left Side: Text and Buttons — reserved width so it never runs under the portrait */}
        <div className="flex w-full flex-col items-start text-left md:max-w-[52%]">
          {/* Mobile / Hero inline socials */}
          <div 
            data-aos="fade-up"
            data-aos-delay="100"
            className="flex items-center gap-4 mb-4 lg:hidden"
          >
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-paper/60 hover:text-paper" aria-label="GitHub">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-paper/60 hover:text-paper" aria-label="LinkedIn">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </a>
          </div>

          {/* Eyebrow rule + role, magazine masthead style */}
          <div
            data-aos="fade-up"
            className="mb-5 flex items-center gap-4 text-paper/70"
          >
            <span className="h-px w-10 bg-paper/50" />
            <span className="eyebrow">{personalInfo.location}</span>
          </div>

          {/* Main Heading */}
          <h1
            data-aos="fade-up"
            className="font-display text-paper text-5xl md:text-7xl leading-[1.02] mb-5"
          >
            {heroContent.greeting}
            <span className="text-accent-lt">.</span>
            <br />
            {/* Reserved height keeps the buttons from shifting as the role types */}
            <span className="block min-h-[2.2em] md:min-h-[1.15em] italic text-paper/85">
              {typedRole}
              <span
                className="caret ml-1 inline-block h-[0.78em] w-[2px] translate-y-[0.05em] bg-accent-lt align-middle"
                aria-hidden="true"
              />
            </span>
            {/* Screen readers get the stable title, not the animation */}
            <span className="sr-only">{heroContent.titleHighlight}</span>
          </h1>

          {/* Subheading */}
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-paper/85 text-[0.95rem] md:text-lg font-normal leading-relaxed mb-9 max-w-lg"
          >
            {heroContent.subtitle}
          </p>

          {/* Buttons — squared, bordered, no pills */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex flex-row flex-wrap items-center gap-3 w-full"
          >
            <a
              href={heroContent.ctaPrimary.href}
              className="px-6 py-3 text-[0.82rem] font-semibold tracking-wide bg-paper text-ink hover:bg-accent hover:text-paper transition-colors duration-300"
            >
              {heroContent.ctaPrimary.text}
            </a>

            <a
              href={heroContent.ctaSecondary.href}
              className="px-6 py-3 text-[0.82rem] font-semibold tracking-wide border border-paper/60 text-paper hover:bg-paper hover:text-ink transition-colors duration-300"
            >
              {heroContent.ctaSecondary.text}
            </a>

            <a
              href={heroContent.ctaResume.href}
              download
              className="px-6 py-3 text-[0.82rem] font-semibold tracking-wide border border-paper/25 text-paper/80 hover:border-paper hover:text-paper transition-colors duration-300 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {heroContent.ctaResume.text}
            </a>
          </div>
        </div>

        {/* Cut-out portrait. In normal flow on mobile (below the copy), pinned
            to the section baseline on the right from md up. */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="pointer-events-none relative mt-8 flex w-full items-end justify-center md:absolute md:bottom-[9%] md:right-0 md:mt-0 md:h-full md:w-[46%] md:px-12 lg:w-[42%]"
        >
          {/* Sized to the image, not the column, so the plate sits behind her
              rather than jutting out to one side. */}
          <div className="relative flex items-end justify-center">
            <span className="absolute inset-x-[10%] bottom-0 -z-10 h-[58%] bg-accent/20" />
            <span className="absolute -inset-x-[6%] bottom-0 -z-10 h-px bg-paper/20" />
            <img
              src={heroPortrait}
              alt="Kavvam Ashwitha — AI Full Stack Developer"
              className="relative block h-auto w-auto max-w-[70%] object-contain md:max-h-[76vh] md:max-w-full"
            />
          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div 
        data-aos="fade-up"
        data-aos-delay="800"
        className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="animate-bounce">
          <svg 
            className="w-6 h-6 text-paper/70"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
