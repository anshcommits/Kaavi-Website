"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Why Kaavi?", href: "#why-kaavi" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    setActive(href);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-ivory/95 backdrop-blur-md shadow-[0_1px_0_rgba(52,51,47,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container-shell flex h-20 items-center justify-between gap-6 lg:h-24" aria-label="Primary navigation">
        <a
          href="#home"
          className="group relative z-10 flex items-center"
          onClick={() => handleNav("#home")}
          aria-label="Kaavi Events and Travels home"
        >
          <Image
            src="/images/kaavi-logo.png"
            alt="Kaavi Events & Travels — Your Best Partner"
            width={64}
            height={64}
            priority
            className="h-14 w-14 rounded-full object-cover shadow-warm ring-1 ring-gold/30 transition-transform duration-300 group-hover:scale-[1.03] sm:h-16 sm:w-16"
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNav(link.href)}
                className={`relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                  solid
                    ? isActive ? "text-charcoal" : "text-charcoal-soft/75 hover:text-charcoal"
                    : isActive ? "text-ivory" : "text-ivory/80 hover:text-ivory"
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ${isActive ? "w-full" : "w-0"}`} />
              </a>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <a
            href="#contact"
            onClick={() => handleNav("#contact")}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-semibold tracking-wide transition-all duration-300 ${
              solid
                ? "bg-charcoal text-ivory hover:bg-gold hover:text-charcoal hover:shadow-warm-glow"
                : "border border-ivory/50 bg-ivory/10 text-ivory backdrop-blur-sm hover:bg-ivory hover:text-charcoal"
            }`}
          >
            Let&apos;s Plan Something
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
            solid ? "border-charcoal/15 text-charcoal" : "border-ivory/35 text-ivory"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-[5px]">
            <span className={`block h-px w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`block h-px w-5 bg-current transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`block h-px w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-charcoal/5 bg-ivory/98 backdrop-blur-md transition-all duration-500 lg:hidden ${
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-shell flex flex-col gap-1 py-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNav(link.href)}
              className={`rounded-lg px-2 py-3 text-[15px] font-medium transition-colors ${
                active === link.href ? "bg-cream text-charcoal" : "text-charcoal-soft hover:bg-cream/70 hover:text-charcoal"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => handleNav("#contact")}
            className="btn-primary mt-4 w-full justify-center"
          >
            Let&apos;s Plan Something
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
