import { useState, useMemo, useEffect } from 'react';
import AOS from 'aos';
import { certificates, certificateCategories, certificatesList } from '../data/portfolioData';
import { useCountUp } from '../hooks/useCountUp';

const StatTile = ({ value, label }) => {
  const [count, ref] = useCountUp(value);
  return (
    <div
      ref={ref}
      className="bg-black/25 backdrop-blur-sm border border-white/15 rounded-2xl px-5 py-3 min-w-[9rem] text-center transition-all duration-500 hover:border-white/40 hover:bg-black/40 hover:-translate-y-1"
    >
      <div className="text-white text-2xl md:text-3xl font-black leading-none mb-1 tabular-nums">
        {count}
      </div>
      <div className="text-white/60 text-[0.65rem] font-black uppercase tracking-widest">{label}</div>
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
    className={`group relative flex flex-col rounded-2xl border backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(0,0,0,0.35)] ${
      cert.featured
        ? 'bg-black/35 border-white/25 hover:border-white/50'
        : 'bg-black/20 border-white/10 hover:border-white/30'
    }`}
  >
    {/* Whole card body opens the real certificate file */}
    <a
      href={cert.file}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 p-5 flex items-start gap-4 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      aria-label={`Open certificate: ${cert.name}, issued by ${cert.issuer}`}
    >
      <span className="text-2xl mt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300">
        {cert.icon}
      </span>

      <div className="min-w-0">
        <h3 className="text-white font-bold text-sm md:text-[0.95rem] leading-snug mb-1.5">
          {cert.name}
        </h3>
        <p className="text-white/55 text-[0.7rem] font-bold uppercase tracking-wider mb-2 truncate">
          {cert.issuer}
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-white/40 text-[0.68rem] font-mono font-bold tracking-wide">
            {cert.date}
          </span>
          <span className="inline-flex items-center gap-1 text-white/70 text-[0.68rem] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
        className="mx-5 mb-4 inline-flex items-center gap-1.5 self-start rounded-full border border-emerald-300/40 bg-emerald-400/15 px-2.5 py-1 text-[0.65rem] font-black uppercase tracking-wider text-emerald-100 transition-all duration-300 hover:bg-emerald-400/30 hover:border-emerald-300/70"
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
    <section id="certificates" className="bg-[#ff2a2a] pt-20 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans">

      {/* Torn paper divider at top (transition from dark Projects section) */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0a0a0a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        {/* Header */}
        <div data-aos="fade-up" className="mb-10 md:mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4 tracking-tight">
            {certificates.heading}
          </h2>
          <p className="text-red-50 text-base md:text-lg font-semibold max-w-2xl mx-auto">
            {certificates.subheading}
          </p>
        </div>

        {/* Credential stats */}
        <div data-aos="fade-up" data-aos-delay="100" className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10">
          {[
            { value: stats.total, label: 'Certifications' },
            { value: stats.issuers, label: 'Issuing Bodies' },
            { value: stats.verifiable, label: 'Independently Verifiable' },
          ].map((s) => (
            <StatTile key={s.label} value={s.value} label={s.label} />
          ))}
        </div>

        {/* Category filter */}
        <div data-aos="fade-up" data-aos-delay="150" className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
          {certificateCategories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-black tracking-wide transition-all duration-300 border ${
                  isActive
                    ? 'bg-white text-black border-white shadow-[0_8px_25px_rgba(0,0,0,0.25)] scale-105'
                    : 'bg-black/20 text-white/80 border-white/20 hover:bg-black/35 hover:text-white hover:border-white/40'
                }`}
              >
                {category}
                <span className={`ml-2 text-[0.65rem] font-mono ${isActive ? 'text-black/50' : 'text-white/40'}`}>
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificate grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-12">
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
            className="flex items-center gap-3 px-8 py-3.5 rounded-full bg-white text-black font-bold text-base hover:bg-gray-100 hover:scale-105 hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-all duration-300 group"
          >
            <svg className="w-5 h-5 text-[#ff2a2a]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            See them on LinkedIn
            <ArrowIcon className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Decorative stars (matching About section) */}
      <div className="absolute top-16 left-6 md:left-16 text-black opacity-20 animate-pulse pointer-events-none">
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-20 right-8 md:right-24 text-black opacity-20 animate-pulse pointer-events-none" style={{ animationDelay: '1.5s' }}>
        <svg className="w-14 h-14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default Certificates;
