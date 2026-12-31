import Image from "next/image";

const services = [
  {
    title: "Wedding & Celebrations",
    description:
      "From intimate gatherings to grand celebrations, we plan the moments that matter with warmth, beauty and care.",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    alt: "A beautifully decorated wedding celebration with warm floral arrangements",
    items: ["Weddings and receptions", "Birthday celebrations", "Anniversaries", "Engagements", "Private celebrations"],
  },
  {
    title: "Corporate Events",
    description:
      "Professional gatherings planned with precision, polish and a clear understanding of your brand and purpose.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
    alt: "A professional corporate event setup with an attentive audience",
    items: ["Conferences", "Corporate gatherings", "Product launches", "Team-building events", "Business meetings"],
  },
  {
    title: "Social & Special Events",
    description:
      "Lively, memorable occasions brought to life with creative ideas and seamless coordination from start to finish.",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=900&q=80",
    alt: "Guests enjoying a vibrant social celebration with warm ambient lighting",
    items: ["College festivals", "Cultural events", "Live entertainment", "Theme-based parties", "Community gatherings"],
  },
  {
    title: "Travel Planning",
    description:
      "Thoughtfully crafted journeys that balance discovery, comfort and the little details that make travel feel effortless.",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80",
    alt: "A serene travel destination with wooden boats on calm turquoise water",
    items: ["Domestic trips", "International travel planning", "Group tours", "Family vacations", "Customized itineraries"],
  },
  {
    title: "Experiences & Getaways",
    description:
      "Refreshing escapes and curated experiences designed around the way you want to feel, not just where you want to go.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    alt: "A peaceful tropical beach at golden hour, perfect for a relaxing getaway",
    items: ["Weekend escapes", "Destination experiences", "Group outings", "Personalized travel experiences"],
  },
  {
    title: "Complete Event Management",
    description:
      "End-to-end planning and on-ground coordination, so you can be fully present while we handle every moving part.",
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=80",
    alt: "An elegant event venue with coordinated decor and warm lighting",
    items: ["Venue coordination", "Décor and arrangements", "Vendor coordination", "Event logistics", "End-to-end planning"],
  },
];

export default function Services() {
  return (
    <section id="services" className="section-pad bg-cream/60">
      <div className="container-shell">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center before:hidden">
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
            Our Services
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
          </p>
          <h2 className="heading-display mt-6 text-4xl sm:text-5xl lg:text-[3.4rem]">
            Crafted for Every Occasion.
            <span className="block text-gold-deep">Planned for Every Journey.</span>
          </h2>
          <p className="body-lead mx-auto mt-6 max-w-2xl">
            From life&apos;s biggest celebrations to the getaways you&apos;ve been dreaming of, we bring the same
            care, creativity and calm coordination to everything we do.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`reveal reveal-delay-${(index % 3) + 1} group flex h-full flex-col overflow-hidden rounded-[2px] border border-warm-line/70 bg-ivory shadow-warm transition-all duration-500 hover:-translate-y-1 hover:shadow-warm-lg`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-beige">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-transparent opacity-60" />
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-tight text-charcoal sm:text-[1.7rem]">
                  {service.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-charcoal-soft/85">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-charcoal-soft/80">
                      <span className="mt-[7px] h-1 w-1 flex-shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-2">
                  <a
                    href="#contact"
                    data-enquire-service={service.title}
                    className="group/link inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-charcoal transition-colors duration-300 hover:text-gold-deep"
                  >
                    Enquire about this
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/link:translate-x-1"
                    >
                      <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
