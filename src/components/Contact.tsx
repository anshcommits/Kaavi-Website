"use client";

import { useEffect, useMemo, useState } from "react";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  location: string;
  budget: string;
  message: string;
  company: string; // honeypot
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const serviceOptions = [
  "Wedding & Celebrations",
  "Corporate Events",
  "Social & Special Events",
  "Travel Planning",
  "Experiences & Getaways",
  "Complete Event Management",
  "Other / Not sure yet",
];

const initial: FormData = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  preferredDate: "",
  location: "",
  budget: "",
  message: "",
  company: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s()\-]{7,20}$/;

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.fullName.trim() || data.fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
  if (!data.email.trim() || !EMAIL_RE.test(data.email.trim())) errors.email = "Please enter a valid email address.";
  if (!data.phone.trim() || !PHONE_RE.test(data.phone.trim())) errors.phone = "Please enter a valid phone number.";
  if (!data.service) errors.service = "Please select a service.";
  if (!data.message.trim() || data.message.trim().length < 10) errors.message = "Please share a few details (at least 10 characters).";
  return errors;
}

export default function Contact() {
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [startedAt, setStartedAt] = useState<number>(0);

  const phones = [
    process.env.NEXT_PUBLIC_KAAVI_PHONE || "+91 9187818027",
    process.env.NEXT_PUBLIC_KAAVI_PHONE_2 || "+91 7406055568",
  ];
  const email = process.env.NEXT_PUBLIC_KAAVI_EMAIL || "Kaavi.eventstravels@gmail.com";
  const whatsapp = process.env.NEXT_PUBLIC_KAAVI_WHATSAPP || "919187818027";
  const instagram = process.env.NEXT_PUBLIC_KAAVI_INSTAGRAM || "https://www.instagram.com/kaavi.travels?avpt=MWFjeXI0ajEzbmxrbA%3D%3D&utm_source=qr";
  const linkedin = process.env.NEXT_PUBLIC_KAAVI_LINKEDIN || "https://www.linkedin.com/company/kaavi-events-travels/";

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  // Preselect service from URL (?service=...) or from service card clicks
  useEffect(() => {
    const applyFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const s = params.get("service");
      if (s && serviceOptions.includes(s)) {
        setData((d) => ({ ...d, service: s }));
      }
    };
    applyFromUrl();

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.("[data-enquire-service]") as HTMLElement | null;
      if (!link) return;
      const service = link.getAttribute("data-enquire-service");
      if (service && serviceOptions.includes(service)) {
        setData((d) => ({ ...d, service }));
        // update URL without navigation jump issues
        const url = new URL(window.location.href);
        url.searchParams.set("service", service);
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash || "#contact"}`);
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent("Hi Kaavi, I'd like to enquire about planning an event or trip.");
    return `https://wa.me/${whatsapp.replace(/[^\d]/g, "")}?text=${text}`;
  }, [whatsapp]);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
    setErrors((prev) => {
      if (!prev[name as keyof FormData]) return prev;
      const next = { ...prev };
      delete next[name as keyof FormData];
      return next;
    });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");
    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFeedback("Please check the highlighted fields and try again.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, formStartedAt: startedAt }),
      });
      const payload = await res.json().catch(() => ({}));

      if (!res.ok || !payload.ok) {
        setStatus("error");
        setErrors((payload.errors as FormErrors) || {});
        setFeedback(payload.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(payload.message || "Thank you. Your enquiry has been received.");
      setData(initial);
      setStartedAt(Date.now());
    } catch {
      setStatus("error");
      setFeedback("We couldn't send your enquiry right now. Please check your connection or reach us directly by phone or email.");
    }
  };

  const inputBase =
    "w-full rounded-[2px] border bg-ivory/70 px-4 py-3.5 text-[15px] text-charcoal placeholder:text-charcoal-soft/35 outline-none transition-all duration-200 focus:border-gold focus:ring-2 focus:ring-gold/15";
  const labelBase = "mb-2 block text-[12px] font-semibold uppercase tracking-[0.16em] text-charcoal-soft/80";

  return (
    <section id="contact" className="section-pad bg-cream/40">
      <div className="container-shell">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center before:hidden">
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
            Get In Touch
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
          </p>
          <h2 className="heading-display mt-6 text-4xl sm:text-5xl lg:text-[3.4rem]">
            Let&apos;s Plan Something
            <span className="block text-gold-deep">Beautiful Together.</span>
          </h2>
          <p className="body-lead mx-auto mt-6 max-w-2xl">
            Tell us a little about what you have in mind. Whether it&apos;s a celebration, a gathering or a getaway,
            we&apos;d love to hear your story.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-12 xl:gap-16">
          {/* Contact details */}
          <div className="reveal">
            <div className="rounded-[2px] border border-warm-line/70 bg-ivory p-8 shadow-warm sm:p-10">
              <p className="font-serif text-3xl text-charcoal">Kaavi</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-charcoal-soft/60">
                Events &amp; Travels
              </p>
              <p className="mt-6 text-[15px] leading-relaxed text-charcoal-soft/85">
                A creative events and travel organising agency based in Bangalore, Jaipur and Delhi, crafting
                celebrations and journeys that feel personal, thoughtful and beautifully planned.
              </p>

              <div className="mt-8 space-y-5 border-t border-warm-line/70 pt-7">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-cream text-gold-deep ring-1 ring-gold/20">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21C12 21 5 14.5 5 9.5C5 5.91015 8.13401 3 12 3C15.866 3 19 5.91015 19 9.5C19 14.5 12 21 12 21Z" stroke="currentColor" strokeWidth="1.3"/><circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.3"/></svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal-soft/55">Locations</p>
                    <p className="mt-1 text-[15px] text-charcoal">Bangalore, Jaipur &amp; Delhi</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-cream text-gold-deep ring-1 ring-gold/20">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 16.92V19.92C22 20.4831 21.5515 20.9398 20.9923 20.9972C20.4525 21.0527 19.9311 21.0809 19.43 21.0809C10.3563 21.0809 3 13.7246 3 4.65086C3 4.14975 3.02821 3.62834 3.08368 3.08857C3.14111 2.52944 3.59774 2.08086 4.16086 2.08086H7.16086C7.437 2.08086 7.66731 2.29043 7.69378 2.56518C7.75385 3.18821 7.87334 3.80061 8.04885 4.39609L8.50324 5.93556C8.56747 6.15311 8.49192 6.38824 8.31449 6.53051L6.48212 7.99983C7.59737 10.2761 9.44474 12.1235 11.721 13.2387L13.1881 11.4091C13.3315 11.2301 13.5687 11.1539 13.7876 11.2194L15.3294 11.6747C15.924 11.8501 16.5354 11.9694 17.1574 12.0294C17.4349 12.0561 17.6452 12.2886 17.6421 12.5675L17.64 12.61V16.92H22Z" stroke="currentColor" strokeWidth="1.3"/></svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal-soft/55">Phone</p>
                    {phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="mt-1 block text-[15px] text-charcoal transition-colors hover:text-gold-deep"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-cream text-gold-deep ring-1 ring-gold/20">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 7L12 13L21 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/></svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal-soft/55">Email</p>
                    <a href={`mailto:${email}`} className="mt-1 block text-[15px] text-charcoal transition-colors hover:text-gold-deep break-all">
                      {email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-warm-line/70 pt-7">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-transparent px-5 py-3 text-[13px] font-semibold text-charcoal transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 13.4876 3.36093 14.891 4 16.1272L3 21L7.8728 20C9.10904 20.6391 10.5124 21 12 21Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M9.5 9.5C9.5 9.5 10 8.5 10.5 8.5C11 8.5 11.3 8.7 11.5 9.2L12 10.3C12.1 10.5 12.1 10.8 11.9 11L11.3 11.7C11.3 11.7 11.7 12.6 12.5 13.4C13.3 14.2 14.3 14.7 14.3 14.7L15 14.1C15.2 13.9 15.5 13.9 15.7 14L16.8 14.5C17.3 14.7 17.5 15 17.5 15.5C17.5 16 16.5 16.5 16.5 16.5C16.5 16.5 15.5 17 13.8 16.3C12.1 15.6 10.8 14.5 9.9 13.4C9 12.3 8.5 11 8.8 10.2C9.1 9.4 9.5 9.5 9.5 9.5Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/></svg>
                  WhatsApp
                </a>
                {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-transparent px-5 py-3 text-[13px] font-semibold text-charcoal transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.3"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.3"/><circle cx="17.35" cy="6.65" r="0.8" fill="currentColor"/></svg>
                  Instagram
                </a>
                )}
                {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-transparent px-5 py-3 text-[13px] font-semibold text-charcoal transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9v9M6 6.5v.01M10 18v-5.5c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5V18M10 9v9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.3"/></svg>
                  LinkedIn
                </a>
                )}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal reveal-delay-1">
            <form
              onSubmit={onSubmit}
              className="rounded-[2px] border border-warm-line/70 bg-ivory p-7 shadow-warm sm:p-10"
              noValidate
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-charcoal sm:text-3xl">Send an Enquiry</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-soft/75">
                    Share the details and we&apos;ll get back to you soon.
                  </p>
                </div>
                <span className="hidden rounded-full bg-cream px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-soft/60 ring-1 ring-gold/15 sm:inline-block">
                  No obligation
                </span>
              </div>

              {/* Honeypot */}
              <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={data.company}
                  onChange={onChange}
                />
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className={labelBase}>Full Name <span className="text-gold-deep">*</span></label>
                  <input id="fullName" name="fullName" type="text" autoComplete="name" required value={data.fullName} onChange={onChange} className={`${inputBase} ${errors.fullName ? "border-[#C97A6A] ring-1 ring-[#C97A6A]/20" : "border-warm-line"}`} placeholder="Your full name" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} />
                  {errors.fullName && <p id="fullName-error" className="mt-2 text-xs text-[#A85D4F]">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="email" className={labelBase}>Email Address <span className="text-gold-deep">*</span></label>
                  <input id="email" name="email" type="email" autoComplete="email" required value={data.email} onChange={onChange} className={`${inputBase} ${errors.email ? "border-[#C97A6A] ring-1 ring-[#C97A6A]/20" : "border-warm-line"}`} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
                  {errors.email && <p id="email-error" className="mt-2 text-xs text-[#A85D4F]">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className={labelBase}>Phone Number <span className="text-gold-deep">*</span></label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" required value={data.phone} onChange={onChange} className={`${inputBase} ${errors.phone ? "border-[#C97A6A] ring-1 ring-[#C97A6A]/20" : "border-warm-line"}`} placeholder="+91 XXXXX XXXXX" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
                  {errors.phone && <p id="phone-error" className="mt-2 text-xs text-[#A85D4F]">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="service" className={labelBase}>Service Interested In <span className="text-gold-deep">*</span></label>
                  <div className="relative">
                    <select id="service" name="service" required value={data.service} onChange={onChange} className={`${inputBase} appearance-none pr-10 ${errors.service ? "border-[#C97A6A] ring-1 ring-[#C97A6A]/20" : "border-warm-line"} ${!data.service ? "text-charcoal-soft/45" : ""}`} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined}>
                      <option value="">Select a service</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-charcoal-soft/60">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                  </div>
                  {errors.service && <p id="service-error" className="mt-2 text-xs text-[#A85D4F]">{errors.service}</p>}
                </div>

                <div>
                  <label htmlFor="preferredDate" className={labelBase}>Preferred Date</label>
                  <input id="preferredDate" name="preferredDate" type="date" min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)} value={data.preferredDate} onChange={onChange} className={`${inputBase} border-warm-line`} />
                </div>

                <div>
                  <label htmlFor="location" className={labelBase}>Event / Travel Location</label>
                  <input id="location" name="location" type="text" value={data.location} onChange={onChange} className={`${inputBase} border-warm-line`} placeholder="City or destination" />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="budget" className={labelBase}>Estimated Budget <span className="normal-case tracking-normal font-normal text-charcoal-soft/50">(optional)</span></label>
                  <input id="budget" name="budget" type="text" value={data.budget} onChange={onChange} className={`${inputBase} border-warm-line`} placeholder="A comfortable range, if you have one in mind" />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelBase}>Tell Us About Your Requirements <span className="text-gold-deep">*</span></label>
                  <textarea id="message" name="message" rows={5} required value={data.message} onChange={onChange} className={`${inputBase} resize-y min-h-[140px] ${errors.message ? "border-[#C97A6A] ring-1 ring-[#C97A6A]/20" : "border-warm-line"}`} placeholder="Share a little about your occasion, travel plans, guest count, or any ideas you already have..." aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
                  {errors.message && <p id="message-error" className="mt-2 text-xs text-[#A85D4F]">{errors.message}</p>}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] leading-relaxed text-charcoal-soft/60">
                  By submitting, you agree to be contacted by Kaavi about this enquiry. Your details are kept private.
                </p>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-primary w-full shrink-0 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {status === "loading" ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
                        <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send My Enquiry
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>
              </div>

              {feedback && (
                <div
                  className={`mt-6 rounded-[2px] border px-4 py-4 text-sm leading-relaxed ${
                    status === "success"
                      ? "border-[#C9D9B8] bg-[#F4F8EF] text-[#4E6540]"
                      : "border-[#EBCDC7] bg-[#FBF3F1] text-[#8C4D42]"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


