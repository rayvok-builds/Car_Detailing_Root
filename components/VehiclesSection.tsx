import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading } from "./BrandElements";
import { TextReveal } from "./TextReveal";

function VehicleIllustration({ id }: { id: string }) {
  switch (id) {
    case "sedan":
      return (
        <svg viewBox="0 0 260 110" className="h-24 w-full max-w-[220px]" fill="none" aria-hidden="true">
          <ellipse cx="130" cy="94" rx="98" ry="8" fill="#010101" fillOpacity="0.16" />
          <path d="M26 72L32 54L64 46L95 27H164L202 47L234 54L238 72L228 79H34L26 72Z" fill="#FFFFFF" stroke="#B8B8B8" strokeWidth="1.5" />
          <path d="M76 47L98 31H158L190 47H76Z" fill="#1F2429" />
          <path d="M126 31V47" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M35 58H62M206 58H232" stroke="#D4D4D4" strokeWidth="2" strokeLinecap="round" />
          <circle cx="68" cy="77" r="16" fill="#18181B" />
          <circle cx="68" cy="77" r="10" fill="#D4D4D8" stroke="#52525B" strokeWidth="1.5" />
          <circle cx="68" cy="77" r="4" fill="#27272A" />
          <circle cx="194" cy="77" r="16" fill="#18181B" />
          <circle cx="194" cy="77" r="10" fill="#D4D4D8" stroke="#52525B" strokeWidth="1.5" />
          <circle cx="194" cy="77" r="4" fill="#27272A" />
        </svg>
      );
    case "suv":
      return (
        <svg viewBox="0 0 260 110" className="h-24 w-full max-w-[220px]" fill="none" aria-hidden="true">
          <ellipse cx="130" cy="95" rx="98" ry="8" fill="#010101" fillOpacity="0.16" />
          <path d="M24 72L28 48L54 41L74 21H186L216 42L236 49L238 72L226 79H34L24 72Z" fill="#FFFFFF" stroke="#B8B8B8" strokeWidth="1.5" />
          <path d="M64 43L80 25H178L204 43H64Z" fill="#1F2429" />
          <path d="M126 25V43M164 25V43" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="68" cy="77" r="17" fill="#18181B" />
          <circle cx="68" cy="77" r="10.5" fill="#D4D4D8" stroke="#52525B" strokeWidth="1.5" />
          <circle cx="196" cy="77" r="17" fill="#18181B" />
          <circle cx="196" cy="77" r="10.5" fill="#D4D4D8" stroke="#52525B" strokeWidth="1.5" />
        </svg>
      );
    case "pickup":
      return (
        <svg viewBox="0 0 260 110" className="h-24 w-full max-w-[220px]" fill="none" aria-hidden="true">
          <ellipse cx="130" cy="95" rx="102" ry="8" fill="#010101" fillOpacity="0.16" />
          <path d="M22 72L24 44H94L108 21H174L204 42L236 48L238 72L228 79H32L22 72Z" fill="#FFFFFF" stroke="#B8B8B8" strokeWidth="1.5" />
          <path d="M104 43L114 25H168L194 43H104Z" fill="#1F2429" />
          <path d="M144 25V43" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="64" cy="77" r="17" fill="#18181B" />
          <circle cx="64" cy="77" r="10.5" fill="#D4D4D8" stroke="#52525B" strokeWidth="1.5" />
          <circle cx="198" cy="77" r="17" fill="#18181B" />
          <circle cx="198" cy="77" r="10.5" fill="#D4D4D8" stroke="#52525B" strokeWidth="1.5" />
        </svg>
      );
    case "ev":
      return (
        <svg viewBox="0 0 260 110" className="h-24 w-full max-w-[220px]" fill="none" aria-hidden="true">
          <ellipse cx="130" cy="94" rx="96" ry="8" fill="#010101" fillOpacity="0.16" />
          <path d="M28 72L34 52L68 43L102 24H168L206 46L234 53L236 72L226 78H36L28 72Z" fill="#FFFFFF" stroke="#B8B8B8" strokeWidth="1.5" />
          <path d="M74 44L104 28H164L196 46H74Z" fill="#181C22" />
          <path d="M36 56L56 53" stroke="#FD5303" strokeWidth="2" strokeLinecap="round" />
          <circle cx="68" cy="76" r="16" fill="#18181B" />
          <circle cx="68" cy="76" r="10" fill="#E4E4E7" stroke="#52525B" strokeWidth="1.5" />
          <circle cx="194" cy="76" r="16" fill="#18181B" />
          <circle cx="194" cy="76" r="10" fill="#E4E4E7" stroke="#52525B" strokeWidth="1.5" />
        </svg>
      );
    case "sports":
      return (
        <svg viewBox="0 0 260 110" className="h-24 w-full max-w-[220px]" fill="none" aria-hidden="true">
          <ellipse cx="130" cy="93" rx="98" ry="7.5" fill="#010101" fillOpacity="0.16" />
          <path d="M24 72L30 56L72 48L106 30H162L204 49L236 57L238 72L226 78H36L24 72Z" fill="#FFFFFF" stroke="#B8B8B8" strokeWidth="1.5" />
          <path d="M84 48L110 34H156L190 48H84Z" fill="#1F2429" />
          <path d="M30 48L44 52" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" />
          <circle cx="68" cy="75" r="16" fill="#18181B" />
          <circle cx="68" cy="75" r="10" fill="#D4D4D8" stroke="#52525B" strokeWidth="1.5" />
          <circle cx="68" cy="75" r="4" fill="#FD5303" />
          <circle cx="196" cy="75" r="16" fill="#18181B" />
          <circle cx="196" cy="75" r="10" fill="#D4D4D8" stroke="#52525B" strokeWidth="1.5" />
          <circle cx="196" cy="75" r="4" fill="#FD5303" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 260 110" className="h-24 w-full max-w-[220px]" fill="none" aria-hidden="true">
          <ellipse cx="130" cy="94" rx="102" ry="8" fill="#010101" fillOpacity="0.16" />
          <path d="M20 72L24 50L58 44L88 24H172L210 44L238 50L240 72L230 79H30L20 72Z" fill="#FFFFFF" stroke="#B8B8B8" strokeWidth="1.5" />
          <path d="M68 45L92 28H168L198 45H68Z" fill="#1F2429" />
          <path d="M130 28V45" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="64" cy="77" r="16.5" fill="#18181B" />
          <circle cx="64" cy="77" r="10.5" fill="#E4E4E7" stroke="#52525B" strokeWidth="1.5" />
          <circle cx="198" cy="77" r="16.5" fill="#18181B" />
          <circle cx="198" cy="77" r="10.5" fill="#E4E4E7" stroke="#52525B" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function VehiclesSection() {
  const { vehiclesSection } = businessData;

  return (
    <section className="bg-[#E5E5E5] py-20 text-[#010101] lg:py-28">
      <div className="mx-auto px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <TextReveal>
            <EyebrowTag label={vehiclesSection.eyebrow} tone="light" centered />
          </TextReveal>
          <TextReveal delay={80} className="mt-3">
            <SectionHeading tone="light" className="whitespace-pre-line">
              {vehiclesSection.heading}
            </SectionHeading>
          </TextReveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3">
          {vehiclesSection.vehicles.map((vehicle) => (
            <div key={vehicle.id} className="flex flex-col items-center text-center">
              <div className="flex h-28 w-full items-center justify-center">
                {vehicle.imageUrl && !vehicle.imageUrl.startsWith("/images/vehicle-") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={vehicle.imageUrl}
                    alt={vehicle.label}
                    className="h-24 w-auto object-contain"
                  />
                ) : (
                  <VehicleIllustration id={vehicle.id} />
                )}
              </div>
              <span className="mt-2 text-xs font-medium text-[#010101] sm:text-[13px]">
                {vehicle.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
