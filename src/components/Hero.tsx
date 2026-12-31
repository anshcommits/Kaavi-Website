import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal"
      aria-label="Introduction"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=80"
          alt="An elegant outdoor celebration with warm floral details and candlelit tables"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_40%] animate-slow-zoom"
        />
        {/* Warm overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a2621]/72 via-[#2a2621]/45 to-[#2a2621]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a2621]/70 via-transparent to-[#2a2621]/20" />
        <div className="absolute inset-0 bg-[#6b4f1d]/10 mix-blend-multiply" />
      </div>

      <div className="container-shell relative z-10 pb-16 pt-32 sm:pb-20 lg:pb-24 lg:pt-40">
        <div className="max-w-3xl">
          <p className="reveal inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-butter/90 sm:text-xs">
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
            Events <span className="text-gold" aria-hidden="true">•</span> Experiences <span className="text-gold" aria-hidden="true">•</span> Travel
          </p>

          <h1 className="reveal reveal-delay-1 mt-7 font-serif text-[2.6rem] leading-[1.06] tracking-[-0.02em] text-ivory sm:text-5xl md:text-6xl lg:text-[4.5rem]">
            Every Journey Begins
            <span className="block text-butter">With a Beautiful Plan.</span>
          </h1>

          <p className="reveal reveal-delay-2 mt-7 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg sm:leading-relaxed">
            From unforgettable celebrations to thoughtfully planned journeys, Kaavi brings your ideas to life
            through experiences worth remembering.
          </p>

          <div className="reveal reveal-delay-3 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full bg-butter px-8 py-4 text-sm font-semibold tracking-wide text-charcoal transition-all duration-300 hover:bg-gold hover:shadow-warm-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-butter focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal">
              Explore Our Services
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#contact" className="btn-secondary-light">
              Let&apos;s Get Started
            </a>
          </div>

          <div className="reveal reveal-delay-4 mt-14 flex items-center gap-6 text-ivory/70">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-ivory/35" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.22em]">Bangalore &bull; Jaipur &bull; Delhi</span>
            </div>
            <span className="hidden h-1 w-1 rounded-full bg-gold sm:inline-block" aria-hidden="true" />
            <span className="hidden text-[11px] uppercase tracking-[0.22em] sm:inline-block">Events &amp; Travel Planning</span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-6 right-6 z-10 hidden items-center gap-3 text-ivory/70 transition-colors hover:text-ivory md:inline-flex lg:bottom-10 lg:right-10"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">Scroll</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="animate-bounce">
            <path d="M12 5V19M12 19L6 13M12 19L18 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </a>
    </section>
  );
}
