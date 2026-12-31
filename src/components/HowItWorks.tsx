const steps = [
  {
    number: "01",
    title: "Tell Us Your Vision",
    description:
      "Share your idea, occasion or dream destination. We start by listening — to what you want, what you love and how you want it to feel.",
  },
  {
    number: "02",
    title: "Let's Plan Together",
    description:
      "We shape the concept, map out the details and craft a plan that fits your style, needs and budget with thoughtful care.",
  },
  {
    number: "03",
    title: "We Handle the Details",
    description:
      "From coordination to logistics, we bring every moving part together so you don't have to worry about a thing.",
  },
  {
    number: "04",
    title: "Enjoy the Experience",
    description:
      "Step into a moment that's been beautifully planned for you — and simply be present for the memories being made.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-pad bg-ivory overflow-hidden">
      <div className="container-shell">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center before:hidden">
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
            How It Works
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
          </p>
          <h2 className="heading-display mt-6 text-4xl sm:text-5xl lg:text-[3.4rem]">
            From an Idea
            <span className="block text-gold-deep">to an Unforgettable Moment.</span>
          </h2>
          <p className="body-lead mx-auto mt-6 max-w-2xl">
            Getting started is simple. We keep the process easy, warm and collaborative &mdash; so planning feels as
            good as the experience itself.
          </p>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="mt-16 hidden lg:block">
          <div className="relative">
            {/* connecting line */}
            <div className="absolute left-[12.5%] right-[12.5%] top-8 h-px bg-gradient-to-r from-gold/20 via-gold/60 to-gold/20" aria-hidden="true" />
            <div className="grid grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <div key={step.number} className={`reveal reveal-delay-${i + 1} relative text-center`}>
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-cream text-charcoal shadow-warm">
                    <span className="font-serif text-lg">{step.number}</span>
                    <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-gold/70" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 font-serif text-2xl text-charcoal">{step.title}</h3>
                  <p className="mx-auto mt-4 max-w-xs text-[15px] leading-relaxed text-charcoal-soft/85">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/tablet vertical timeline */}
        <div className="mt-14 lg:hidden">
          <div className="relative mx-auto max-w-2xl">
            <div className="absolute bottom-4 left-8 top-4 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-gold/10 sm:left-10" aria-hidden="true" />
            <div className="space-y-10">
              {steps.map((step, i) => (
                <div key={step.number} className={`reveal reveal-delay-${Math.min(i + 1, 4)} relative flex gap-6 sm:gap-8`}>
                  <div className="relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border border-gold/40 bg-cream text-charcoal shadow-warm sm:h-20 sm:w-20">
                    <span className="font-serif text-lg sm:text-xl">{step.number}</span>
                  </div>
                  <div className="pt-2 sm:pt-4">
                    <h3 className="font-serif text-2xl text-charcoal">{step.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-charcoal-soft/85">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
