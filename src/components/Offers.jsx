import { servicesOffer } from '../data/portfolioData';

const Offers = () => (
  <section
    id="services"
    className="bg-paper pt-24 pb-24 px-6 md:px-12 w-full font-sans border-b border-rule"
  >
    <div className="max-w-6xl mx-auto">
      <div data-aos="fade-up" className="mb-14 flex items-center gap-5">
        <span className="eyebrow text-ink-mute whitespace-nowrap">02 — {servicesOffer.badge}</span>
        <span className="h-px flex-1 bg-rule" />
      </div>

      <div data-aos="fade-up" className="mb-16 max-w-3xl">
        <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] mb-6">
          {servicesOffer.heading}
        </h2>
        <p className="text-ink-soft text-base md:text-lg leading-relaxed max-w-2xl">
          {servicesOffer.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-14">
        {servicesOffer.items.map((item, index) => (
          <article
            key={item.number}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="border-t border-ink pt-6 flex flex-col"
          >
            <span className="font-display text-3xl text-accent mb-4">{item.number}</span>
            <h3 className="font-display text-2xl md:text-[1.7rem] leading-snug text-ink mb-3">
              {item.title}
            </h3>
            <p className="text-[0.82rem] italic text-ink-mute mb-4 leading-snug">{item.forWho}</p>
            <p className="text-ink-soft text-[0.95rem] leading-[1.7] mb-5">{item.text}</p>

            <ul className="mb-6 flex flex-col gap-2 text-[0.88rem] text-ink-soft">
              {item.deliverables.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="text-accent" aria-hidden="true">—</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <a
              href={item.proof.href}
              className="mt-auto text-[0.82rem] font-semibold tracking-wide text-ink underline underline-offset-4 decoration-1 hover:text-accent transition-colors"
            >
              {item.proof.label} →
            </a>
          </article>
        ))}
      </div>

      {/* How a project starts + CTA */}
      <div
        data-aos="fade-up"
        className="mt-20 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-end border-t border-rule pt-10"
      >
        <div>
          <p className="eyebrow text-ink-mute mb-4">How we start</p>
          <ol className="flex flex-col gap-2 text-ink-soft text-[0.95rem]">
            {servicesOffer.howWeStart.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-display text-accent">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <a
          href={servicesOffer.cta.href}
          className="px-7 py-3.5 text-[0.85rem] font-semibold tracking-wide bg-ink text-paper hover:bg-accent transition-colors duration-300 text-center"
        >
          {servicesOffer.cta.text}
        </a>
      </div>
    </div>
  </section>
);

export default Offers;
