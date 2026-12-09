"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, MessageCircle, Star } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildWhatsAppHref } from "@/lib/links";
import { useQuoteSelection } from "./QuoteSelectionContext";
import { SafeImage } from "./SafeImage";

export function Hero() {
  const { brand, contact, hero, services } = businessData;
  const { selectedServiceId, setSelectedServiceId, nameInputRef } =
    useQuoteSelection();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const selectedService = services.find((item) => item.id === selectedServiceId);

  const dynamicWhatsAppMessage = [
    contact.whatsappPrefillMessage,
    selectedService ? `Service: ${selectedService.title}` : "",
    name.trim() ? `Name: ${name.trim()}` : "",
    area.trim() ? `Postcode/Area: ${area.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  const whatsappHref = buildWhatsAppHref(contact.whatsappNumber, dynamicWhatsAppMessage);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !selectedServiceId) {
      setErrorMsg("Please enter your name, phone number, and select a service.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setName("");
    setPhone("");
    setArea("");
    setErrorMsg("");
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-white py-12 md:py-16">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: End Result + Fear Removal + Concise Proof + Visual */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-xs">
            <Star className="h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />
            <span className="text-xs font-semibold tracking-tight text-[#0F172A] sm:text-sm">
              {hero.quickProofBadge}
            </span>
          </div>

          <h1 className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            {hero.endResultHeadline}
          </h1>

          <p className="mt-4 max-w-2xl text-lg font-medium leading-snug text-slate-600 sm:text-xl">
            {hero.fearRemovalSubline}
          </p>

          <ul className="mt-6 space-y-2.5">
            {hero.bullets.map((bullet, index) => (
              <li key={index} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                <span className="text-sm font-medium text-slate-800 sm:text-base">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#quote-form"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
            >
              {hero.primaryCtaLabel}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              {hero.secondaryCtaLabel}
            </a>
          </div>

          {(hero.visualImageUrl || hero.heroImageUrl) && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[16/9] w-full">
                <SafeImage
                  src={hero.visualImageUrl || hero.heroImageUrl}
                  alt={`${brand.name} — ${brand.city}`}
                  fallbackIcon="Car"
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/35 to-transparent px-4 py-3.5 sm:px-5">
                  <p className="font-heading text-xs font-bold tracking-wide text-white sm:text-sm">
                    {brand.tagline}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Clean 4-Field Instant Quote Card */}
        <div id="quote-form" className="scroll-mt-24 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
            <div className="mb-5 border-b border-slate-100 pb-4">
              <h2 className="font-heading text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
                {hero.formTitle}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                <Clock className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{contact.responseTimePromise}</span>
              </p>
            </div>

            {submitted ? (
              <div className="space-y-4 py-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0F172A]">
                        Consultation Request Received
                      </h3>
                      <p className="mt-1 text-sm text-slate-700">
                        {contact.responseTimePromise}
                      </p>
                    </div>
                  </div>
                  {selectedService && (
                    <div className="mt-3 rounded-lg border border-emerald-200/80 bg-white px-3 py-2 text-xs text-slate-700">
                      <span className="font-semibold text-[#0F172A]">{name}</span>
                      {" · "}
                      <span>{phone}</span>
                      {" · "}
                      <span className="font-semibold text-[var(--accent)]">
                        {selectedService.title}
                      </span>
                      {area.trim() ? ` · ${area.trim()}` : ""}
                    </div>
                  )}
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-100"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Send via WhatsApp Instead
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full cursor-pointer text-center text-sm font-medium text-slate-500 underline-offset-4 hover:text-[#0F172A] hover:underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="mb-1 block text-sm font-semibold text-[#0F172A]"
                  >
                    Your Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="quote-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#0F172A] placeholder:text-slate-400 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="mb-1 block text-sm font-semibold text-[#0F172A]"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={contact.phoneDisplay}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#0F172A] placeholder:text-slate-400 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="mb-1 block text-sm font-semibold text-[#0F172A]"
                  >
                    Service Needed
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    required
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#0F172A] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
                  >
                    <option value="" disabled>
                      Select a service...
                    </option>
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-area"
                    className="mb-1 flex items-center justify-between text-sm font-semibold text-[#0F172A]"
                  >
                    <span>Postcode / Area</span>
                    <span className="text-xs font-normal text-slate-400">
                      Optional
                    </span>
                  </label>
                  <input
                    id="quote-area"
                    name="area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={brand.city}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#0F172A] placeholder:text-slate-400 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm font-medium text-rose-600">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {hero.formButtonText}
                </button>

                <div className="relative flex items-center py-0.5">
                  <div className="flex-grow border-t border-slate-200" />
                  <span className="mx-3 shrink-0 text-xs font-medium text-slate-400">
                    or
                  </span>
                  <div className="flex-grow border-t border-slate-200" />
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-slate-100"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Send via WhatsApp Instead
                </a>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
