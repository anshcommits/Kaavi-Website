import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Why Kaavi?", href: "#why-kaavi" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const phones = [
    process.env.NEXT_PUBLIC_KAAVI_PHONE || "+91 9187818027",
    process.env.NEXT_PUBLIC_KAAVI_PHONE_2 || "+91 7406055568",
  ];
  const email = process.env.NEXT_PUBLIC_KAAVI_EMAIL || "Kaavi.eventstravels@gmail.com";
  const whatsapp = process.env.NEXT_PUBLIC_KAAVI_WHATSAPP || "919187818027";
  const instagram = process.env.NEXT_PUBLIC_KAAVI_INSTAGRAM || "https://www.instagram.com/kaavi.travels?avpt=MWFjeXI0ajEzbmxrbA%3D%3D&utm_source=qr";
  const linkedin = process.env.NEXT_PUBLIC_KAAVI_LINKEDIN || "https://www.linkedin.com/company/kaavi-events-travels/";
  const whatsappHref = `https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`;

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container-shell py-16 lg:py-20">
        <div className="grid gap-12 border-b border-ivory/10 pb-12 lg:grid-cols-[1.1fr_0.6fr_0.7fr_0.8fr] lg:gap-10">
          <div>
            <div className="flex items-center">
              <Image
                src="/images/kaavi-logo.png"
                alt="Kaavi Events & Travels — Your Best Partner"
                width={96}
                height={96}
                className="h-20 w-20 rounded-full object-cover shadow-warm ring-1 ring-gold/25"
              />
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ivory/68">
              Thoughtfully planned celebrations and journeys, crafted with warmth, creativity and care across Bangalore, Jaipur &amp; Delhi.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-all duration-300 hover:border-gold/50 hover:bg-ivory/5 hover:text-butter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.3"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.3"/><circle cx="17.35" cy="6.65" r="0.8" fill="currentColor"/></svg>
              </a>
              )}
              {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-all duration-300 hover:border-gold/50 hover:bg-ivory/5 hover:text-butter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9v9M6 6.5v.01M10 18v-5.5c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5V18M10 9v9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.3"/></svg>
              </a>
              )}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-all duration-300 hover:border-gold/50 hover:bg-ivory/5 hover:text-butter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 13.4876 3.36093 14.891 4 16.1272L3 21L7.8728 20C9.10904 20.6391 10.5124 21 12 21Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M9.5 9.5C9.5 9.5 10 8.5 10.5 8.5C11 8.5 11.3 8.7 11.5 9.2L12 10.3C12.1 10.5 12.1 10.8 11.9 11L11.3 11.7C11.3 11.7 11.7 12.6 12.5 13.4C13.3 14.2 14.3 14.7 14.3 14.7L15 14.1C15.2 13.9 15.5 13.9 15.7 14L16.8 14.5C17.3 14.7 17.5 15 17.5 15.5C17.5 16 16.5 16.5 16.5 16.5C16.5 16.5 15.5 17 13.8 16.3C12.1 15.6 10.8 14.5 9.9 13.4C9 12.3 8.5 11 8.8 10.2C9.1 9.4 9.5 9.5 9.5 9.5Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/></svg>
              </a>
              <a href={`mailto:${email}`} aria-label="Email" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-all duration-300 hover:border-gold/50 hover:bg-ivory/5 hover:text-butter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 7L12 13L21 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/></svg>
              </a>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/50">Navigate</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[14px] text-ivory/72 transition-colors duration-300 hover:text-butter">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/50">Services</p>
            <ul className="mt-5 space-y-3 text-[14px] text-ivory/72">
              <li>Weddings &amp; Celebrations</li>
              <li>Corporate Events</li>
              <li>Social &amp; Special Events</li>
              <li>Travel Planning</li>
              <li>Experiences &amp; Getaways</li>
              <li>Complete Event Management</li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/50">Contact</p>
            <ul className="mt-5 space-y-4 text-[14px] text-ivory/72">
              <li>
                <p className="text-ivory/45 text-[11px] uppercase tracking-[0.14em] mb-1">Locations</p>
                Bangalore, Jaipur &amp; Delhi
              </li>
              <li>
                <p className="text-ivory/45 text-[11px] uppercase tracking-[0.14em] mb-1">Phone</p>
                {phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="block transition-colors hover:text-butter"
                  >
                    {phone}
                  </a>
                ))}
              </li>
              <li>
                <p className="text-ivory/45 text-[11px] uppercase tracking-[0.14em] mb-1">Email</p>
                <a href={`mailto:${email}`} className="break-all transition-colors hover:text-butter">{email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-ivory/45">
            &copy; {year} Kaavi — Events &amp; Travels. All rights reserved.
          </p>
          <p className="text-[12px] text-ivory/35">
            Crafted with care across India.
          </p>
        </div>
      </div>
    </footer>
  );
}
