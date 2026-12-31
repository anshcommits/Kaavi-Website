type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: "500+", label: "Journeys Crafted" },
  { value: "98%", label: "Client Delight" },
  { value: "40+", label: "Destinations" },
  { value: "120+", label: "Events Brought to Life" },
];

export default function Stats() {
  return (
    <section className="section-pad bg-charcoal text-ivory relative overflow-hidden" aria-labelledby="stats-heading">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #E8BD65 0, transparent 35%), radial-gradient(circle at 80% 70%, #F9E8B5 0, transparent 28%)",
        }}
      />
      <div className="container-shell relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center text-butter/80 before:bg-gold">Trusted by travellers &amp; hosts</p>
          <h2
            id="stats-heading"
            className="mt-6 font-serif text-4xl leading-[1.1] tracking-[-0.01em] text-ivory sm:text-5xl lg:text-[3.4rem]"
          >
            Trusted by 500+ happy
            <span className="block text-butter">travellers &amp; hosts.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ivory/72 sm:text-lg">
            Every number is a story &mdash; a celebration planned with care, a journey made effortless, and memories
            that stayed long after.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`reveal reveal-delay-${(i % 4) + 1} rounded-[2px] border border-ivory/10 bg-ivory/[0.04] px-7 py-10 text-center backdrop-blur-sm transition-colors duration-300 hover:bg-ivory/[0.07]`}
            >
              <p className="font-serif text-5xl tracking-tight text-butter sm:text-6xl">{stat.value}</p>
              <div className="mx-auto mt-5 h-px w-10 bg-gold/60" aria-hidden="true" />
              <p className="mt-5 text-sm font-medium tracking-wide text-ivory/85">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
