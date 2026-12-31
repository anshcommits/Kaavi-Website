const qualities = [
  {
    title: "Personalized Planning",
    description: "Every experience begins with understanding your vision, your style and what matters most to you.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
        <path d="M12 21C12 21 3 15 3 9.5C3 6.46243 5.46243 4 8.5 4C10.24 4 11.784 4.805 12.8 6.06C13.216 5.54 13.716 5.1 14.28 4.76C14.96 4.28 15.76 4 16.6 4C19.03 4 21 6.02 21 8.5C21 10.5 20 12.3 18.5 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M14 14L16 16L21 11" stroke="#D4A84A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Attention to Detail",
    description: "We care about the little things that make a big difference — because the details are where magic lives.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M16 16L20 20" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M11 8V11L13 13" stroke="#D4A84A" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Creative Thinking",
    description: "Fresh ideas, thoughtful touches and a creative eye that turns familiar moments into something unforgettable.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
        <path d="M12 3L13.8 7.2L18 8L14.8 11.5L15.8 16L12 13.6L8.2 16L9.2 11.5L6 8L10.2 7.2L12 3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
        <path d="M8 19H16" stroke="#D4A84A" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Seamless Coordination",
    description: "One team bringing every moving part together, so planning feels calm and the experience feels effortless.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
        <circle cx="7" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
        <circle cx="17" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
        <circle cx="12" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M9 8.5L10.5 15M15 8.5L13.5 15M9.5 7H14.5" stroke="#D4A84A" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Memorable Experiences",
    description: "Our goal is simple — to create moments that linger long after the day is over, for you and everyone you love.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
        <path d="M4 7H20V18C20 18.5523 19.5523 19 19 19H5C4.44772 19 4 18.5523 4 18V7Z" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M8 7L10 4H14L16 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="12" cy="13" r="3" stroke="#D4A84A" strokeWidth="1.3"/>
      </svg>
    ),
  },
];

export default function WhyKaavi() {
  return (
    <section id="why-kaavi" className="section-pad bg-ivory relative overflow-hidden">
      {/* soft decorative backdrop */}
      <div className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-butter/40 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-64 w-64 rounded-full bg-cream blur-3xl" aria-hidden="true" />

      <div className="container-shell relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 xl:gap-20">
          <div className="reveal">
            <p className="eyebrow">Why Choose Kaavi</p>
            <h2 className="heading-display mt-6 text-4xl sm:text-5xl lg:text-[3.4rem]">
              Thoughtfully Planned.
              <span className="block text-gold-deep">Beautifully Experienced.</span>
            </h2>
            <p className="body-lead mt-6 max-w-xl">
              We don&apos;t just organise events or book trips. We listen closely, plan with intention and bring a
              calm, creative energy to every experience we shape.
            </p>

            <div className="mt-10 hidden rounded-[2px] border border-warm-line bg-cream/50 p-8 lg:block">
              <p className="font-serif text-2xl leading-snug text-charcoal">
                &ldquo;The best experiences feel effortless &mdash; because someone cared enough to plan every detail.&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal-soft/65">The Kaavi promise</span>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {qualities.map((q, i) => (
              <div
                key={q.title}
                className={`reveal reveal-delay-${(i % 3) + 1} group rounded-[2px] border border-warm-line/70 bg-white/50 p-7 transition-all duration-400 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-cream/40 hover:shadow-warm ${
                  i === 4 ? "sm:col-span-2 sm:max-w-[calc(50%-0.625rem)]" : ""
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-charcoal ring-1 ring-gold/20 transition-colors duration-300 group-hover:bg-butter/50">
                  {q.icon}
                </div>
                <h3 className="mt-5 font-serif text-xl text-charcoal sm:text-[1.35rem]">{q.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-charcoal-soft/85">{q.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
