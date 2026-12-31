import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-pad bg-ivory overflow-hidden">
      <div className="container-shell">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image column */}
          <div className="reveal relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] rounded-tl-[5rem] rounded-br-[5rem] bg-beige">
              <Image
                src="https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1000&q=80"
                alt="A thoughtfully arranged table setting with warm florals and soft natural light"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-[1.4s] ease-out hover:scale-[1.03]"
              />
            </div>
            {/* Decorative frame */}
            <div className="pointer-events-none absolute -bottom-4 -right-4 -z-0 hidden h-full w-full rounded-[2px] rounded-tl-[5rem] rounded-br-[5rem] border border-gold/35 sm:block" aria-hidden="true" />
            {/* Small floating note */}
            <div className="absolute -left-2 bottom-8 bg-cream/95 px-6 py-5 shadow-warm backdrop-blur-sm sm:-left-8 sm:px-8">
              <p className="font-serif text-2xl text-charcoal">Across India</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-charcoal-soft/70">
                Bangalore &bull; Jaipur &bull; Delhi
              </p>
            </div>
          </div>

          {/* Text column */}
          <div className="reveal reveal-delay-1 lg:pl-4">
            <p className="eyebrow">About Kaavi</p>
            <h2 className="heading-display mt-6 text-4xl sm:text-5xl lg:text-[3.4rem]">
              More Than Planning.
              <span className="block text-gold-deep">We Create Experiences.</span>
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal-soft/90 sm:text-lg">
              <p>
                At Kaavi, we believe every occasion deserves thoughtful planning and every journey deserves a
                little more magic. We bring creativity, coordination and attention to detail together to
                transform ideas into meaningful experiences.
              </p>
              <p>
                Whether it&apos;s an intimate celebration, a corporate gathering or a carefully planned getaway,
                our approach is simple &mdash; understand your vision, take care of the details and make every
                moment count.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-5">
              <span className="h-px w-14 bg-gold" aria-hidden="true" />
              <p className="font-serif text-xl italic text-charcoal/80">
                Thoughtfully planned, beautifully felt.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-warm-line pt-8 sm:max-w-md">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-soft/60">Based in</p>
                <p className="mt-2 font-serif text-xl text-charcoal">Bangalore, Jaipur &amp; Delhi</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-soft/60">What we do</p>
                <p className="mt-2 font-serif text-xl text-charcoal">Events &amp; Travel</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
