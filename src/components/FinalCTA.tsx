import Image from "next/image";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=80"
          alt="A serene scenic landscape at golden hour, evoking the feeling of a beautiful journey"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#2a2621]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a2621]/60 via-[#2a2621]/35 to-[#2a2621]/50" />
        <div className="absolute inset-0 bg-[#8a6530]/10 mix-blend-multiply" />
      </div>

      <div className="container-shell relative z-10">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-butter/85 sm:text-xs">
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
            Let&apos;s Create Something Beautiful
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
          </p>
          <h2 className="mt-7 font-serif text-4xl leading-[1.1] tracking-[-0.01em] text-ivory sm:text-5xl lg:text-6xl">
            Have Something
            <span className="block text-butter">Special in Mind?</span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            Let&apos;s turn your next idea into an experience worth remembering.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-butter px-8 py-4 text-sm font-semibold tracking-wide text-charcoal transition-all duration-300 hover:bg-gold hover:shadow-warm-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-butter focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            >
              Start Planning With Us
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#contact" className="btn-secondary-light">
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
