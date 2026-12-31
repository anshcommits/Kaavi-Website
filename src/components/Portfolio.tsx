"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type Category = "All" | "Weddings" | "Corporate" | "Social" | "Travel";

type WorkItem = {
  title: string;
  category: Exclude<Category, "All">;
  label: string;
  image: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
};

const filters: Category[] = ["All", "Weddings", "Corporate", "Social", "Travel"];

const works: WorkItem[] = [
  {
    title: "A Garden Wedding Celebration",
    category: "Weddings",
    label: "Wedding concept",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    alt: "An elegant garden wedding table setting with white florals and soft greenery",
    aspect: "portrait",
  },
  {
    title: "A Destination by the Water",
    category: "Travel",
    label: "Travel concept",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    alt: "A scenic resort destination by the water under a warm sky",
    aspect: "landscape",
  },
  {
    title: "A Polished Corporate Gathering",
    category: "Corporate",
    label: "Corporate concept",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
    alt: "A modern corporate event space set up for a professional gathering",
    aspect: "square",
  },
  {
    title: "An Intimate Birthday Evening",
    category: "Social",
    label: "Celebration concept",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    alt: "A festive celebration setup with balloons and warm ambient details",
    aspect: "landscape",
  },
  {
    title: "A Hillside Escape",
    category: "Travel",
    label: "Getaway concept",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
    alt: "A scenic mountain landscape with a valley view at golden hour",
    aspect: "portrait",
  },
  {
    title: "A Cultural Evening to Remember",
    category: "Social",
    label: "Event concept",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
    alt: "A lively cultural event with a crowd and warm stage lighting",
    aspect: "square",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState<Category>("All");

  const filtered = useMemo(
    () => (active === "All" ? works : works.filter((w) => w.category === active)),
    [active]
  );

  return (
    <section id="work" className="section-pad bg-cream/40">
      <div className="container-shell">
        <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Work</p>
            <h2 className="heading-display mt-6 text-4xl sm:text-5xl lg:text-[3.4rem]">
              Moments We Love
              <span className="block text-gold-deep">to Bring to Life.</span>
            </h2>
            <p className="body-lead mt-6">
              A glimpse into the kinds of celebrations, gatherings and journeys we love to create &mdash; each one
              planned with care, character and a personal touch.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = active === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActive(filter)}
                  className={`rounded-full px-5 py-2.5 text-[13px] font-medium tracking-wide transition-all duration-300 ${
                    isActive
                      ? "bg-charcoal text-ivory shadow-warm"
                      : "border border-warm-line bg-ivory/70 text-charcoal-soft hover:border-gold/50 hover:text-charcoal"
                  }`}
                  aria-pressed={isActive}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <p className="reveal mt-8 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-ivory/80 px-4 py-2 text-[11px] tracking-wide text-charcoal-soft/75">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          Illustrative sample concepts &mdash; representative of the experiences we love to create. Real project stories will be added as they&apos;re completed.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, index) => (
            <figure
              key={item.title}
              className={`reveal reveal-delay-${(index % 3) + 1} group relative overflow-hidden rounded-[2px] bg-beige ${
                item.aspect === "portrait" ? "md:row-span-2" : ""
              }`}
            >
              <div className={`relative w-full ${item.aspect === "portrait" ? "aspect-[3/4] md:h-full md:min-h-[34rem]" : item.aspect === "landscape" ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-square"}`}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a2621]/75 via-[#2a2621]/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>

              <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex rounded-full bg-ivory/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/90 backdrop-blur-sm ring-1 ring-ivory/20">
                    {item.label}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/65">
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl leading-snug text-ivory sm:text-[1.7rem]">
                  {item.title}
                </h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
