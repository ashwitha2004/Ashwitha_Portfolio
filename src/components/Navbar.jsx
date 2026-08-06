import { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Seeded from the actual scroll position, not hard-coded false: loading a
  // deep link like /#projects jumps down the page without firing a scroll
  // event, which would otherwise leave the bar stuck in its transparent state.
  const [isScrolled, setIsScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 50
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  const hireMeMailto = `mailto:${personalInfo.emails.primary}?subject=Hiring Inquiry – Portfolio&body=Hello ${personalInfo.name},%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,`;

  // Over the hero photo the bar is transparent with light type; once scrolled
  // onto paper it becomes an opaque paper bar with ink type.
  const onPaper = isScrolled && !isOpen;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isOpen
          ? 'bg-ink py-4'
          : isScrolled
            ? 'bg-paper/95 backdrop-blur-md border-b border-rule py-3'
            : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex justify-between items-center">

        {/* Wordmark */}
        <a
          href="#home"
          className={`font-display text-2xl md:text-[1.7rem] tracking-tight transition-colors duration-500 ${
            onPaper ? 'text-ink' : 'text-paper'
          }`}
        >
          {personalInfo.brandName}
          <span className="text-accent">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`relative group text-[0.82rem] font-semibold tracking-wide transition-colors duration-300 ${
                onPaper ? 'text-ink-soft hover:text-ink' : 'text-paper/75 hover:text-paper'
              }`}
            >
              {link}
              <span
                className={`absolute -bottom-1.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${
                  onPaper ? 'bg-accent' : 'bg-paper'
                }`}
              />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href={hireMeMailto}
            className={`px-5 py-2 text-[0.82rem] font-semibold tracking-wide border transition-all duration-300 ${
              onPaper
                ? 'border-ink text-ink hover:bg-ink hover:text-paper'
                : 'border-paper/60 text-paper hover:bg-paper hover:text-ink'
            }`}
          >
            Get in touch
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className={`md:hidden p-2 focus:outline-none transition-colors ${
            isOpen ? 'text-paper' : onPaper ? 'text-ink' : 'text-paper'
          }`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-400 ${
          isOpen ? 'max-h-96 py-6 opacity-100 bg-ink' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col px-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="font-display text-2xl text-paper py-3 border-b border-rule-dark"
            >
              {link}
            </a>
          ))}
          <a
            href={hireMeMailto}
            onClick={() => setIsOpen(false)}
            className="mt-6 border border-paper px-6 py-3 text-center text-sm font-semibold tracking-wide text-paper"
          >
            Get in touch
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
