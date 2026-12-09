export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  iconName: string;
  imageUrl: string;
  ctaLabel: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  locationOrService: string;
  rating: number;
  quote: string;
  dateLabel: string;
}

export interface TopProofItem {
  id: string;
  metricOrLabel: string;
  quote: string;
  author: string;
  context: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  shortBenefit: string;
  imageUrl?: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  shortAction: string;
}

export interface FaqItem {
  question: string;
  shortAnswer: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface BusinessConfig {
  brand: {
    name: string;
    tagline: string;
    city: string;
    regionOrCountry: string;
    logoText: string;
    logoImageUrl?: string;
    accentColor: string;
    accentHoverColor: string;
  };
  contact: {
    phoneDisplay: string;
    phoneRaw: string;
    whatsappNumber: string;
    whatsappPrefillMessage: string;
    email: string;
    address: string;
    operatingHours: string;
    responseTimePromise: string;
  };
  socialProof: {
    googleRating: string;
    reviewCount: number;
    trustPillText: string;
    credentials: string[];
  };
  hero: {
    endResultHeadline: string;
    fearRemovalSubline: string;
    quickProofBadge: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    visualImageUrl: string;
    headline: string;
    subheadline: string;
    bullets: string[];
    heroImageUrl: string;
    formTitle: string;
    formButtonText: string;
  };
  topProofs: TopProofItem[];
  problemSection: {
    heading: string;
    painPoints: string[];
    moneyCostCallout: string;
  };
  solutionAndValue: {
    heading: string;
    features: FeatureItem[];
  };
  services: ServiceItem[];
  reviews: ReviewItem[];
  processSteps: ProcessStep[];
  faqItems: FaqItem[];
  serviceAreas: {
    heading: string;
    subtext: string;
    areas: string[];
  };
  finalCta: {
    benefitHeadline: string;
    subtext: string;
    ctaLabel: string;
    secondaryCtaLabel: string;
  };
  footer: {
    brandNote: string;
    quickLinks: FooterLink[];
    contactDetails: {
      phone: string;
      email: string;
      hours: string;
      area: string;
    };
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
}

export const businessData: BusinessConfig = {
  brand: {
    name: "Lux Detailing",
    tagline: "PPF • Paint Correction • Ceramic Coatings • Interior Restoration",
    city: "Manchester",
    regionOrCountry: "UK",
    logoText: "LUX DETAILING",
    logoImageUrl: "", // Replace with Lux Detailing's cropped emblem URL if hosting
    accentColor: "#D97706", // Prestige Amber/Gold suited for luxury/performance detailing
    accentHoverColor: "#B45309",
  },
  contact: {
    phoneDisplay: "07464 772026",
    phoneRaw: "+447464772026",
    whatsappNumber: "447464772026",
    whatsappPrefillMessage:
      "Hi Lux Detailing, I'd like to enquire about booking PPF / Paint Correction / Ceramic Coating in Manchester.",
    email: "bookings@luxdetailingmcr.co.uk",
    address: "Manchester, Greater Manchester (By Appointment)",
    operatingHours: "Mon – Sun: Open until 10:00 PM (By Appointment)",
    responseTimePromise: "Direct WhatsApp & quote reply within 30 minutes",
  },
  socialProof: {
    googleRating: "5.0",
    reviewCount: 31,
    trustPillText: "5.0★ Google Rated • By Appointment Specialist",
    credentials: [
      "5.0★ Across 31 Google Reviews",
      "Self-Healing PPF & Ceramic Specialists",
      "Multi-Stage Machine Paint Correction",
      "Vehicle Immobiliser & Security Installs",
    ],
  },
  hero: {
    endResultHeadline:
      "Concours-Level Paint Correction, PPF & Ceramic Protection in Manchester",
    fearRemovalSubline:
      "Zero swirl marks, zero rush jobs, and zero cheap shortcuts—strictly by-appointment specialist craftsmanship.",
    quickProofBadge: "5.0★ (31 Google Reviews) • 1,200+ Local Followers • Manchester",
    primaryCtaLabel: "Request Your Tailored Quote",
    secondaryCtaLabel: "WhatsApp Direct",
    visualImageUrl:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=80",
    headline:
      "Concours-Level Paint Correction, PPF & Ceramic Protection in Manchester",
    subheadline:
      "Zero swirl marks, zero rush jobs, and zero cheap shortcuts—strictly by-appointment specialist craftsmanship.",
    bullets: [
      "Self-healing Paint Protection Film (PPF) against stone chips",
      "Multi-stage machine correction for deep, defect-free gloss",
      "Long-term ceramic coatings & full interior leather restoration",
    ],
    heroImageUrl:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=80",
    formTitle: "Book a Consultation & Quote",
    formButtonText: "Get My Specialist Quote →",
  },
  topProofs: [
    {
      id: "proof-1",
      metricOrLabel: "5.0★ Google Verified",
      quote:
        "Swirl marks completely gone—paint looks deeper than the day I collected it from the dealership.",
      author: "Callum R.",
      context: "Manchester • Paint Correction & Ceramic",
    },
    {
      id: "proof-2",
      metricOrLabel: "31 Five-Star Reviews",
      quote:
        "Front-end PPF edges are completely invisible. True specialist attention to every panel.",
      author: "Tariq M.",
      context: "Stockport • Front-End PPF",
    },
    {
      id: "proof-3",
      metricOrLabel: "By-Appointment Precision",
      quote:
        "Interior restoration brought worn bolster leather back to factory matte finish.",
      author: "Daniel K.",
      context: "Bolton • Full Interior Restoration",
    },
  ],
  problemSection: {
    heading: "Why Standard Operators Ruin Prestige & Performance Paintwork",
    painPoints: [
      "Rotary buffer holograms, marring, and micro-swirls left behind by rushed prep",
      "Exposed front bumpers and bonnets collecting permanent stone chips on UK motorways",
      "Fading, shiny, cracked leather interiors stripped by harsh acidic chemicals",
      "High-value vehicles left vulnerable without modern ghost/immobiliser protection",
    ],
    moneyCostCallout:
      "A single resprayed bumper or neglected paintwork slashes £1,500–£4,000+ off your resale or lease-return value—far more than protecting it properly once.",
  },
  solutionAndValue: {
    heading: "Specialist Protection Built Around Your Vehicle",
    features: [
      {
        id: "feat-1",
        title: "Self-Healing PPF",
        shortBenefit: "Blocks stone chips, road rash, and scratches on impact zones.",
      },
      {
        id: "feat-2",
        title: "Multi-Stage Paint Correction",
        shortBenefit: "Removes heavy swirls, oxidation, and wash marring safely.",
      },
      {
        id: "feat-3",
        title: "Pro-Grade Ceramic Coatings",
        shortBenefit: "Locks in mirror gloss with multi-year hydrophobic protection.",
      },
      {
        id: "feat-4",
        title: "Interior Leather & Trim Restoration",
        shortBenefit: "Deep-cleans, repairs, and restores factory matte cabin finishes.",
      },
      {
        id: "feat-5",
        title: "Immobiliser & Vehicle Security",
        shortBenefit: "Discreet anti-theft protection installed alongside your detail.",
      },
      {
        id: "feat-6",
        title: "Strictly By-Appointment Focus",
        shortBenefit: "Dedicated bay time with zero rushed volume throughput.",
      },
    ],
  },
  services: [
    {
      id: "ppf",
      title: "Paint Protection Film (PPF)",
      shortDescription:
        "Invisible, self-healing urethane film shielding high-impact panels from stone chips and scratches.",
      iconName: "ShieldCheck",
      imageUrl:
        "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=800&q=80",
      ctaLabel: "Enquire About PPF →",
    },
    {
      id: "paint-correction",
      title: "Multi-Stage Paint Correction",
      shortDescription:
        "Precision machine polishing to permanently eliminate swirl marks, holograms, and clearcoat defects.",
      iconName: "Sparkles",
      imageUrl:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
      ctaLabel: "Enquire About Correction →",
    },
    {
      id: "ceramic-coating",
      title: "Ceramic Coatings",
      shortDescription:
        "High-solids ceramic protection for paintwork, wheels, and glass with extreme gloss and chemical resistance.",
      iconName: "Layers",
      imageUrl:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
      ctaLabel: "Enquire About Ceramic →",
    },
    {
      id: "interior-restoration",
      title: "Interior Restoration",
      shortDescription:
        "Deep cabin decontamination, leather re-conditioning, and matte finish restoration for prestige interiors.",
      iconName: "Armchair",
      imageUrl:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80",
      ctaLabel: "Enquire About Interior →",
    },
    {
      id: "immobiliser",
      title: "Vehicle Immobilisers",
      shortDescription:
        "Covert anti-theft immobiliser installation protecting performance and luxury vehicles from key cloning.",
      iconName: "Lock",
      imageUrl:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80",
      ctaLabel: "Enquire About Security →",
    },
  ],
  reviews: [
    {
      id: "rev-1",
      author: "Callum R.",
      locationOrService: "Paint Correction & Ceramic Coating",
      rating: 5,
      quote:
        "Swirl marks completely gone—paint looks deeper than the day I collected it from the dealership.",
      dateLabel: "Verified Google Review",
    },
    {
      id: "rev-2",
      author: "Tariq M.",
      locationOrService: "Track-Pack PPF Installation",
      rating: 5,
      quote:
        "Front-end PPF edges are completely invisible. True specialist attention to every panel.",
      dateLabel: "Verified Google Review",
    },
    {
      id: "rev-3",
      author: "Daniel K.",
      locationOrService: "Full Interior Restoration",
      rating: 5,
      quote:
        "Interior restoration brought worn bolster leather back to factory matte finish.",
      dateLabel: "Verified Google Review",
    },
  ],
  processSteps: [
    {
      stepNumber: "01",
      title: "Share Your Vehicle & Goals",
      shortAction: "Message your car model, year, and desired protection package.",
    },
    {
      stepNumber: "02",
      title: "Inspection & Fixed Quote",
      shortAction: "Receive a clear, tailored treatment plan and appointment slot.",
    },
    {
      stepNumber: "03",
      title: "Specialist Treatment",
      shortAction: "Precision correction, PPF, or coating carried out under controlled lighting.",
    },
    {
      stepNumber: "04",
      title: "Handover & Aftercare Guide",
      shortAction: "Collect your protected vehicle with full maintenance guidance.",
    },
  ],
  faqItems: [
    {
      question: "Should I get Paint Correction before Ceramic Coating or PPF?",
      shortAnswer:
        "Yes—we refine and level the clearcoat first so zero swirls are locked beneath your PPF or ceramic layer.",
    },
    {
      question: "How long do PPF and Ceramic Coatings take?",
      shortAnswer:
        "Most correction and coating packages take 1–3 days; full-front or full-body PPF takes 2–5 days by appointment.",
    },
    {
      question: "Do you work on brand-new dealership deliveries?",
      shortAnswer:
        "Yes—new cars frequently arrive with transit swirls and zero chip protection, making pre-delivery PPF ideal.",
    },
    {
      question: "Can I combine an Immobiliser install with my detailing booking?",
      shortAnswer:
        "Yes—we can schedule vehicle security installation during the same appointment window.",
    },
  ],
  serviceAreas: {
    heading: "Serving Manchester & Surrounding Prestige Postcodes",
    subtext: "By-appointment specialist vehicle protection across Greater Manchester:",
    areas: [
      "Manchester City Centre",
      "Altrincham & Hale",
      "Wilmslow & Alderley Edge",
      "Stockport",
      "Bolton",
      "Salford Quays",
      "Warrington",
      "Bury",
    ],
  },
  finalCta: {
    benefitHeadline: "Protect Your Paintwork, Resale Value & Peace of Mind Today",
    subtext:
      "Message Lux Detailing on WhatsApp or request your tailored appointment quote now.",
    ctaLabel: "Request Appointment Quote",
    secondaryCtaLabel: "WhatsApp 07464 772026",
  },
  footer: {
    brandNote:
      "Lux Detailing Manchester — PPF, Paint Correction, Ceramic Coatings & Interior Restoration.",
    quickLinks: [
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Reviews", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
      { label: "Instagram (@luxdetailingg)", href: "https://instagram.com/luxdetailingg" },
      { label: "WhatsApp Direct", href: "https://wa.me/447464772026" },
    ],
    contactDetails: {
      phone: "07464 772026",
      email: "bookings@luxdetailingmcr.co.uk",
      hours: "Open until 10:00 PM • By Appointment",
      area: "Manchester, United Kingdom",
    },
  },
  seo: {
    metaTitle: "Lux Detailing Manchester | PPF, Paint Correction & Ceramic Coatings",
    metaDescription:
      "5.0★ rated Manchester vehicle detailing specialists. Self-healing PPF, multi-stage paint correction, ceramic coatings, interior restoration & immobilisers by appointment.",
  },
};
