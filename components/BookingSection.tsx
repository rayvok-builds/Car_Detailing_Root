"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref, buildWhatsAppHref } from "@/lib/links";
import { EyebrowTag, SectionHeading, SectionSubheading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function BookingSection() {
  const { bookingSection, contact } = businessData;

  const [carModel, setCarModel] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState(
    bookingSection.serviceOptions[0] ?? "Maintenance Valet"
  );
  const [postcode, setPostcode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const telHref = buildTelHref(contact.phoneRaw);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!carModel.trim() || !postcode.trim() || !serviceNeeded) {
      setErrorMsg(
        "Please enter your car make & model, service needed, and Manchester postcode."
      );
      return;
    }

    setErrorMsg("");
    const text = `Hi Lux Detailing, I'd like a quote for a ${serviceNeeded} on my ${carModel.trim()} in ${postcode.trim().toUpperCase()}.`;
    const whatsappHref = buildWhatsAppHref(contact.whatsappNumber, text);
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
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
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-[#FD5303]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#010101]/80 text-[#FD5303] ring-1 ring-[#222222]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>{contact.phoneDisplay}</span>
                </a>

                <a
                  href={buildWhatsAppHref(
                    contact.whatsappNumber,
                    contact.whatsappPrefillMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-[#FD5303]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#010101]/80 text-[#FD5303] ring-1 ring-[#222222]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span>WhatsApp Direct</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Dark 2-Click WhatsApp Quote Builder Card */}
          <div className="rounded-[6px] border border-[#222222] bg-[#1B1B1B]/95 p-6 backdrop-blur-md sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label
                  htmlFor="quote-car-model"
                  className="block text-xs font-medium text-[#E5E5E5]"
                >
                  1. Car Make &amp; Model{" "}
                  <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="quote-car-model"
                  type="text"
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="e.g., BMW X5"
                  className="mt-2 w-full border-b border-[#333333] bg-transparent pb-2.5 text-sm text-white placeholder:text-[#666666] focus:border-[#FD5303] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-xs font-medium text-[#E5E5E5]"
                >
                  2. Service Needed <span className="text-[#DC2626]">*</span>
                </label>
                <select
                  id="quote-service"
                  value={serviceNeeded}
                  onChange={(e) => setServiceNeeded(e.target.value)}
                  className="mt-2 w-full border-b border-[#333333] bg-[#1B1B1B] pb-2.5 text-sm text-white focus:border-[#FD5303] focus:outline-none"
                  required
                >
                  {bookingSection.serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-postcode"
                  className="block text-xs font-medium text-[#E5E5E5]"
                >
                  3. Manchester Postcode{" "}
                  <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="quote-postcode"
                  type="text"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  placeholder="e.g., M1 1AE"
                  className="mt-2 w-full border-b border-[#333333] bg-transparent pb-2.5 text-sm uppercase text-white placeholder:normal-case placeholder:text-[#666666] focus:border-[#FD5303] focus:outline-none"
                  required
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-[#F87171]">{errorMsg}</p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#FD5303] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#E04802]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{bookingSection.submitLabel}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
