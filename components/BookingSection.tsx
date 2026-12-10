"use client";

import { useState, type FormEvent } from "react";
import { Calendar, CheckCircle2, Mail, Phone } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref, buildWhatsAppHref } from "@/lib/links";
import { EyebrowTag, SectionHeading, SectionSubheading } from "./BrandElements";
import { useQuoteSelection } from "./QuoteSelectionContext";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function BookingSection() {
  const { bookingSection, contact, services } = businessData;
  const { selectedServiceId, setSelectedServiceId, nameInputRef } =
    useQuoteSelection();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedService = services.find((s) => s.id === selectedServiceId);

  const whatsappMessage = [
    contact.whatsappPrefillMessage,
    selectedService ? `Service: ${selectedService.title}` : "",
    vehicleType ? `Vehicle Type: ${vehicleType}` : "",
    preferredDate ? `Preferred Date: ${preferredDate}` : "",
    fullName.trim() ? `Name: ${fullName.trim()}` : "",
    phone.trim() ? `Phone: ${phone.trim()}` : "",
    message.trim() ? `Notes: ${message.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  const whatsappHref = buildWhatsAppHref(contact.whatsappNumber, whatsappMessage);
  const telHref = buildTelHref(contact.phoneRaw);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !vehicleType ||
      !selectedServiceId
    ) {
      setErrorMsg("Please complete all required fields marked with *.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  }

  return (
    <section
      id="quote-form"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#010101] py-20 text-white lg:py-28"
    >
      {/* Full-bleed Monochrome Foam Wheel Background */}
      <div className="absolute inset-0">
        <SafeImage
          src={bookingSection.backgroundImageUrl}
          alt="Snow foam detailing background"
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#010101]/85 via-[#010101]/55 to-[#010101]/80"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto w-full px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <TextReveal>
                <EyebrowTag label={bookingSection.eyebrow} tone="dark" />
              </TextReveal>
              <TextReveal delay={80} className="mt-3">
                <SectionHeading tone="dark">
                  {bookingSection.heading}
                </SectionHeading>
              </TextReveal>
              <TextReveal delay={140} className="mt-4">
                <SectionSubheading
                  tone="dark"
                  className="max-w-md text-[#E5E5E5]/85"
                >
                  {bookingSection.subtitle}
                </SectionSubheading>
              </TextReveal>
            </div>

            <div>
              <p className="mb-4 text-base font-normal text-white sm:text-lg">
                {bookingSection.directPrompt}
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 text-xs font-medium text-white transition-colors hover:text-[#FD5303]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#010101]/80 text-[#FD5303] ring-1 ring-[#222222]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>{contact.phoneDisplay}</span>
                </a>

                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 text-xs font-medium text-white transition-colors hover:text-[#FD5303]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#010101]/80 text-[#FD5303] ring-1 ring-[#222222]">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span>{contact.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Dark Form Card */}
          <div className="rounded-[4px] border border-[#222222] bg-[#1B1B1B]/95 p-6 backdrop-blur-md sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[340px] flex-col items-start justify-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#FD5303]/15 text-[#FD5303]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-2xl font-normal text-white">
                  {bookingSection.successTitle}
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[#AAAAAA] sm:text-sm">
                  Thanks, {fullName}. Our Manchester specialist team will review
                  your {selectedService?.title ?? "detailing"} enquiry and respond
                  shortly. For immediate confirmation, message us on WhatsApp.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-[4px] bg-[#FD5303] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#E04802]"
                  >
                    {bookingSection.successWhatsappLabel}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center rounded-[4px] border border-[#333333] px-4 py-2.5 text-xs font-medium text-[#AAAAAA] hover:text-white"
                  >
                    {bookingSection.successResetLabel}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[11px] font-medium text-[#E5E5E5]"
                    >
                      Full Name <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="booking-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-2 w-full border-b border-[#333333] bg-transparent pb-2 text-xs text-white placeholder:text-[#666666] focus:border-[#FD5303] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-[11px] font-medium text-[#E5E5E5]"
                    >
                      Email Address <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="mt-2 w-full border-b border-[#333333] bg-transparent pb-2 text-xs text-white placeholder:text-[#666666] focus:border-[#FD5303] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-[11px] font-medium text-[#E5E5E5]"
                    >
                      Phone Number <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your phone number"
                      className="mt-2 w-full border-b border-[#333333] bg-transparent pb-2 text-xs text-white placeholder:text-[#666666] focus:border-[#FD5303] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[11px] font-medium text-[#E5E5E5]"
                    >
                      Preferred Date <span className="text-[#DC2626]">*</span>
                    </label>
                    <div className="relative mt-2">
                      <input
                        id="booking-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full border-b border-[#333333] bg-transparent pb-2 pr-6 text-xs text-white placeholder:text-[#666666] focus:border-[#FD5303] focus:outline-none [color-scheme:dark]"
                      />
                      <Calendar className="pointer-events-none absolute right-0 top-0 h-3.5 w-3.5 text-[#666666]" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-[11px] font-medium text-[#E5E5E5]"
                    >
                      Vehicle Type <span className="text-[#DC2626]">*</span>
                    </label>
                    <select
                      id="booking-vehicle"
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value)}
                      className="mt-2 w-full border-b border-[#333333] bg-[#1B1B1B] pb-2 text-xs text-white focus:border-[#FD5303] focus:outline-none"
                      required
                    >
                      <option value="">Select your vehicle type</option>
                      {bookingSection.vehicleTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-[11px] font-medium text-[#E5E5E5]"
                    >
                      Service Needed <span className="text-[#DC2626]">*</span>
                    </label>
                    <select
                      id="booking-service"
                      value={selectedServiceId}
                      onChange={(e) => setSelectedServiceId(e.target.value)}
                      className="mt-2 w-full border-b border-[#333333] bg-[#1B1B1B] pb-2 text-xs text-white focus:border-[#FD5303] focus:outline-none"
                      required
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-[11px] font-medium text-[#E5E5E5]"
                  >
                    Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your vehicle or any special requests"
                    className="mt-2 w-full resize-none border-b border-[#333333] bg-transparent pb-2 text-xs text-white placeholder:text-[#666666] focus:border-[#FD5303] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-[#DC2626]">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-[4px] bg-[#FD5303] py-3 text-xs font-medium text-white transition-colors hover:bg-[#E04802]"
                >
                  {bookingSection.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
