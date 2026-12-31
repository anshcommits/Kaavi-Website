"use client";

import { useEffect, useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  context: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Kaavi planned our family trip so beautifully. Every detail was thought through, from the stays to the little experiences along the way. It felt effortless for us.",
    name: "Anya",
    context: "Family Getaway",
  },
  {
    quote:
      "Our wedding celebrations were handled with so much warmth and professionalism. The team stayed calm, organised everything perfectly, and let us actually enjoy our day.",
    name: "Rohan",
    context: "Wedding Celebration",
  },
  {
    quote:
      "I loved how personal the whole planning process felt. They really listened to what we wanted and turned it into an experience that felt truly ours.",
    name: "Meera",
    context: "Destination Experience",
  },
  {
    quote:
      "From coordination to execution, everything was smooth. The attention to detail was impressive and our corporate event came together beautifully.",
    name: "Kabir",
    context: "Corporate Event",
  },
  {
    quote:
      "Kaavi made our group trip one to remember. The itinerary was perfectly balanced and every arrangement was taken care of. Would plan with them again in a heartbeat.",
    name: "Arjun",
    context: "Group Travel",
  },
];

function Stars() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#E8BD65" aria-hidden="true">
          <path d="M12 3.8l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 18.87 6.1 21.98l1.13-6.58L2.45 10.74l6.6-.96L12 3.8z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [paused]);

  const go = (next: number) => {
    const total = testimonials.length;
    setIndex(((next % total) + total) % total);
  };

  const current = testimonials[index];

  return (
    <section id="kind-words" className="section-pad bg-cream/50 overflow-hidden">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-16 items-start">
          <div className="reveal">
            <p className="eyebrow">Kind Words</p>
            <h2 className="heading-display mt-6 text-4xl sm:text-5xl lg:text-[3.4rem]">
              Stories That
              <span className="block text-gold-deep">Stay With You.</span>
            </h2>
            <p className="body-lead mt-6 max-w-md">
              The greatest compliment is a memory made well. Here&apos;s what our travellers and hosts have to say
              about planning with Kaavi.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Stars />
              <p className="text-sm font-medium text-charcoal-soft/80">5-star experiences</p>
            </div>
          </div>

          <div
            className="reveal reveal-delay-1"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="relative rounded-[2px] border border-warm-line/80 bg-ivory p-8 shadow-warm sm:p-10 lg:p-12">
              <div className="absolute right-8 top-8 font-serif text-7xl leading-none text-butter/70 sm:right-10 sm:top-10" aria-hidden="true">
                &ldquo;
              </div>

              <div className="min-h-[220px] sm:min-h-[200px]">
                <Stars />
                <blockquote className="mt-6 font-serif text-[1.45rem] leading-relaxed text-charcoal sm:text-2xl sm:leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream ring-1 ring-gold/25">
                    <span className="font-serif text-lg text-charcoal-soft">
                      {current.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{current.name}</p>
                    <p className="mt-0.5 text-[12px] tracking-wide text-charcoal-soft/70">{current.context}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between gap-4 border-t border-warm-line/70 pt-6">
                <div className="flex items-center gap-2" aria-label="Testimonial position">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => go(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-gold" : "w-2 bg-gold/25 hover:bg-gold/50"}`}
                      aria-label={`Go to testimonial ${i + 1}`}
                      aria-pressed={i === index}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => go(index - 1)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                    aria-label="Previous testimonial"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => go(index + 1)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                    aria-label="Next testimonial"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
