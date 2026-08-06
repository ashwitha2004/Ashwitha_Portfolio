import { useState, useMemo, useEffect } from 'react';
import AOS from 'aos';
import { certificates, certificateCategories, certificatesList } from '../data/portfolioData';
import { useCountUp } from '../hooks/useCountUp';

const StatTile = ({ value, label }) => {
  const [count, ref] = useCountUp(value);
  return (
    <div ref={ref} className="border-t border-ink pt-4 pr-8">
      <div className="font-display text-4xl md:text-5xl leading-none mb-2 text-ink tabular-nums">
        {count}
      </div>
      <div className="eyebrow text-ink-mute">{label}</div>
    </div>
  );
};

const VerifiedIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 1l3.22 2.28 3.94-.2.9 3.84 3.2 2.3-1.86 3.48 1.86 3.48-3.2 2.3-.9 3.84-3.94-.2L12 23l-3.22-2.28-3.94.2-.9-3.84L.74 14.8 2.6 11.32.74 7.84l3.2-2.3.9-3.84 3.94.2L12 1zm-1.2 14.1l5.66-5.66-1.42-1.42-4.24 4.24-2.12-2.12-1.42 1.42 3.54 3.54z" />
  </svg>
);

const DocIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const ArrowIcon = ({ className = '' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

const CertificateCard = ({ cert }) => (
  <div
    className={`group relative flex flex-col border-t pt-4 transition-colors duration-500 ${
      cert.featured ? 'border-ink hover:border-accent' : 'border-rule hover:border-accent'
    }`}
  >
    {/* Whole card body opens the real certificate file */}
    <a
      href={cert.file}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 flex items-start gap-3.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
      aria-label={`Open certificate: ${cert.name}, issued by ${cert.issuer}`}
    >
      <span className="text-lg mt-0.5 shrink-0 grayscale-[40%] transition-all duration-300 group-hover:grayscale-0">
        {cert.icon}
      </span>

      <div className="min-w-0">
        <h3 className="text-ink font-semibold text-[0.92rem] leading-snug mb-1.5">
          {cert.name}
        </h3>
        <p className="text-ink-soft text-[0.72rem] font-medium tracking-wide mb-2">
          {cert.issuer}
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-ink-mute text-[0.68rem] font-mono tracking-wide">
            {cert.date}
          </span>
          <span className="inline-flex items-center gap-1 text-accent text-[0.68rem] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <DocIcon />
            View
          </span>
        </div>
      </div>
    </a>

    {/* Issuer-side verification, kept outside the card anchor to avoid nested links */}
    {cert.verifyUrl && (
      <a
        href={cert.verifyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 self-start border border-accent/40 px-2.5 py-1 text-[0.63rem] font-bold uppercase tracking-wider text-accent transition-colors duration-300 hover:bg-accent hover:text-paper"
      >
        <VerifiedIcon />
        Verify
      </a>
    )}
  </div>
);

const Certificates = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleCerts = useMemo(
    () =>
      activeCategory === 'All'
        ? certificatesList
        : certificatesList.filter((c) => c.category === activeCategory),
    [activeCategory]
  );

  // Cards are re-mounted on filter change, so AOS needs to re-scan for them.
  useEffect(() => {
    AOS.refreshHard();
  }, [activeCategory]);

  const stats = useMemo(() => {
    const issuers = new Set(certificatesList.map((c) => c.issuer.split(' — ')[0]));
    return {
      total: certificatesList.length,
      issuers: issuers.size,
      verifiable: certificatesList.filter((c) => c.verifyUrl).length,
    };
  }, []);

  const countFor = (category) =>
    category === 'All'
      ? certificatesList.length
      : certificatesList.filter((c) => c.category === category).length;

  return (
    <section id="certificates" className="bg-paper pt-24 pb-24 px-6 md:px-12 w-full relative font-sans border-b border-rule">

      <div className="max-w-6xl mx-auto relative">
        <div data-aos="fade-up" className="mb-14 flex items-center gap-5">
          <span className="eyebrow text-ink-mute whitespace-nowrap">06 — Credentials</span>
          <span className="h-px flex-1 bg-rule" />
        </div>

        {/* Header */}
        <div data-aos="fade-up" className="mb-14 max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] mb-6">
            {certificates.heading}
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed max-w-2xl">
            {certificates.subheading}
          </p>
        </div>

        {/* Credential stats */}
        <div data-aos="fade-up" data-aos-delay="100" className="grid grid-cols-3 gap-6 md:gap-10 mb-14 max-w-2xl">
          {[
            { value: stats.total, label: 'Certifications' },
            { value: stats.issuers, label: 'Issuing Bodies' },
            { value: stats.verifiable, label: 'Independently Verifiable' },
          ].map((s) => (
            <StatTile key={s.label} value={s.value} label={s.label} />
          ))}
        </div>

        {/* Category filter */}
        <div data-aos="fade-up" data-aos-delay="150" className="flex flex-wrap gap-x-7 gap-y-3 mb-12 border-b border-rule pb-5">
          {certificateCategories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`group text-[0.82rem] font-semibold tracking-wide transition-colors duration-300 ${
                  isActive ? 'text-accent' : 'text-ink-mute hover:text-ink'
                }`}
              >
                {category}
                <span className="ml-1.5 text-[0.65rem] font-mono align-super">
                  {countFor(category)}
                </span>
                <span
                  className={`block h-px mt-1.5 transition-all duration-300 ${
                    isActive ? 'bg-accent' : 'bg-transparent'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Certificate grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 mb-16">
          {visibleCerts.map((cert, index) => (
            <div
              key={cert.file}
              data-aos="fade-up"
              data-aos-delay={String(Math.min(index, 8) * 60)}
            >
              <CertificateCard cert={cert} />
            </div>
          ))}
        </div>

        {/* LinkedIn CTA */}
        <div data-aos="fade-up" className="flex justify-center">
          <a
            href={certificates.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 border-b border-ink pb-2 font-display text-2xl text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            See them on LinkedIn
            <ArrowIcon className="w-4 h-4 transform transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
