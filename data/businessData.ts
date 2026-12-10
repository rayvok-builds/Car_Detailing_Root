export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  priceLabel: string;
  iconName: string;
  imageUrl: string;
  ctaLabel: string;
  includedItems: string[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  shortAction: string;
  imageUrl: string;
}

export interface BeforeAfterPair {
  id: string;
  label: string;
  beforeImageUrl: string;
  afterImageUrl: string;
}

export interface RecentWorkItem {
  id: string;
  title: string;
  imageUrl: string;
  placement:
    | "tall-left"
    | "wide-right"
    | "center-wide"
    | "bottom-left"
    | "bottom-right";
}

export interface ComparisonRow {
  feature: string;
  brandHas: boolean;
  othersHave: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  locationOrService: string;
  rating: number;
  quote: string;
  dateLabel: string;
  avatarUrl: string;
  carImageUrl: string;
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
    shortWordmark: string;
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
  navbar: {
    links: FooterLink[];
    ctaLabel: string;
  };
  socialProof: {
    googleRating: string;
    reviewCount: number;
    ratingLabel: string;
    reviewsBasisPrefix: string;
  };
  hero: {
    locationLabel: string;
    headline: string;
    primaryCtaLabel: string;
    /** Background video URL (MP4/WebM). Leave empty to use heroImageUrl only. */
    heroVideoUrl: string;
    /** Fallback / poster image shown while video loads or if video is unavailable. */
    heroImageUrl: string;
  };
  trustedTestimonials: {
    heading: string;
    googleReviewsLabel: string;
    clientCountLabel: string;
    verifiedBadgeLabel: string;
  };
  reviews: ReviewItem[];
  about: {
    eyebrow: string;
    leadStatement: string;
    bodyCopy: string;
    leftImageUrl: string;
    centerImageUrl: string;
    stats: {
      value: string;
      label: string;
    }[];
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    includedLabel: string;
  };
  services: ServiceItem[];
  howItWorks: {
    eyebrow: string;
    mobileEyebrow: string;
    heading: string;
    caption: string;
    stickyImageUrl: string;
    steps: ProcessStep[];
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    pairs: BeforeAfterPair[];
  };
  recentWork: {
    eyebrow: string;
    heading: string;
    items: RecentWorkItem[];
  };
  comparison: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    featuresColumnLabel: string;
    competitorLabel: string;
    rows: ComparisonRow[];
  };
  faqSection: {
    eyebrow: string;
    heading: string;
  };
  faqItems: FaqItem[];
  bookingSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    directPrompt: string;
    backgroundImageUrl: string;
    vehicleTypes: string[];
    submitLabel: string;
    successTitle: string;
    successWhatsappLabel: string;
    successResetLabel: string;
  };
  footer: {
    teamImageUrl: string;
    teamBadge: string;
    navTitle: string;
    bookLinkLabel: string;
    utilitiesTitle: string;
    utilityLinks: FooterLink[];
    contactTitle: string;
    shopTitle: string;
    addressLine1: string;
    hoursLine: string;
    serviceAreaLine: string;
    brandSubtitle: string;
    copyrightText: string;
    instagramUrl: string;
    mapLabels: [string, string, string];
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
}

export const businessData: BusinessConfig = {
  /* -------------------------------------------------------------------------- */
  /* BRAND & CONTACT DETAILS                                                    */
  /* -------------------------------------------------------------------------- */
  brand: {
    name: "Lux Detailing",
    shortWordmark: "lux detailing",
    tagline: "PPF • Paint Correction • Ceramic Coatings • Interior Restoration",
    city: "Manchester",
    regionOrCountry: "UK",
    logoText: "LUX DETAILING",
    logoImageUrl: "",
    accentColor: "#FD5303",
    accentHoverColor: "#E04802",
  },
  contact: {
    phoneDisplay: "07464 772026",
    phoneRaw: "+447464772026",
    whatsappNumber: "447464772026",
    whatsappPrefillMessage:
      "Hi Lux Detailing, I'd like to enquire about booking PPF / Paint Correction / Ceramic Coating in Manchester.",
    email: "bookings@luxdetailingmcr.co.uk",
    address: "Manchester, Greater Manchester",
    operatingHours: "Mon - Sun • Open until 10:00 PM",
    responseTimePromise: "Direct WhatsApp & quote reply within 30 minutes",
  },

  /* -------------------------------------------------------------------------- */
  /* NAVBAR                                                                     */
  /* -------------------------------------------------------------------------- */
  navbar: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Results", href: "#results" },
      { label: "Reviews", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "Book Now",
  },

  /* -------------------------------------------------------------------------- */
  /* HERO SECTION (VIDEO + FALLBACK IMAGE + GOOGLE RATING)                      */
  /* -------------------------------------------------------------------------- */
  socialProof: {
    googleRating: "5.0",
    reviewCount: 31,
    ratingLabel: "Excellent",
    reviewsBasisPrefix: "Based on",
  },
  hero: {
    locationLabel: "SERVING MANCHESTER, UK",
    headline: "Paint Correction, PPF & Ceramic\nDelivered With Precision.",
    primaryCtaLabel: "Explore Services",
    heroVideoUrl:
      "https://res.cloudinary.com/dxr3pcmsa/video/upload/v1796899777/AUUbXhbNMSV3RpHIcecMIGpws_q9gaby.mp4",
    heroImageUrl: "/images/hero-detailing.jpg",
  },

  /* -------------------------------------------------------------------------- */
  /* TRUSTED TESTIMONIALS SECTION (AFTER HERO)                                  */
  /* Change carImageUrl, quote, author, and locationOrService below             */
  /* -------------------------------------------------------------------------- */
  trustedTestimonials: {
    heading: "Trusted by Manchester’s Pickiest Car Owners.",
    googleReviewsLabel: "Google Reviews",
    clientCountLabel: "30+ Verified Clients",
    verifiedBadgeLabel: "Google Verified",
  },
  reviews: [
    {
      id: "rev-1",
      author: "Callum R.",
      locationOrService: "Paint Correction & Ceramic Coating",
      rating: 5,
      quote:
        '"Swirl marks completely gone—paint looks deeper than the day I collected it from the dealership. True specialist attention to every panel."',
      dateLabel: "Verified Google Review",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      carImageUrl:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "rev-2",
      author: "Tariq M.",
      locationOrService: "Track-Pack PPF Installation",
      rating: 5,
      quote:
        '"Front-end PPF edges are completely invisible. The team took the time to inspect every panel and explain aftercare clearly."',
      dateLabel: "Verified Google Review",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      carImageUrl:
        "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "rev-3",
      author: "Daniel K.",
      locationOrService: "Full Interior Restoration",
      rating: 5,
      quote:
        '"Interior restoration brought worn bolster leather back to factory matte finish. Worth every penny for the finish and care."',
      dateLabel: "Verified Google Review",
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      carImageUrl:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
    },
  ],

  /* -------------------------------------------------------------------------- */
  /* ABOUT SECTION                                                              */
  /* -------------------------------------------------------------------------- */
  about: {
    eyebrow: "ABOUT LUX DETAILING",
    leadStatement:
      "Lux Detailing delivers concours-level paint correction, self-healing PPF, and ceramic protection in Manchester, providing meticulous vehicle care with zero shortcuts.",
    bodyCopy:
      "Specialist vehicle protection tailored around your car. Strictly by appointment, our dedicated detailing bay eliminates swirl marks, locks in mirror gloss, and shields high-impact panels with precision.",
    leftImageUrl: "/images/about-polisher.jpg",
    centerImageUrl:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
    stats: [
      { value: "1,200+", label: "Local Enthusiasts" },
      { value: "100%", label: "By Appointment" },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* SERVICES SECTION                                                           */
  /* -------------------------------------------------------------------------- */
  servicesSection: {
    eyebrow: "SERVICES",
    heading: "Services Designed Around Your Vehicle.",
    subtitle:
      "Specialist protection tailored to your vehicle's paintwork, daily driving, and long-term finish.",
    includedLabel: "What's Included",
  },
  services: [
    {
      id: "ppf",
      number: "01",
      title: "Paint Protection Film (PPF)",
      shortDescription:
        "Invisible, self-healing urethane film shielding high-impact panels from stone chips and road rash.",
      priceLabel: "Tailored Package Quotes",
      iconName: "ShieldCheck",
      imageUrl:
        "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Book Now",
      includedItems: [
        "Full Decontamination Prep",
        "Self-Healing Urethane Film",
        "Wrapped Seamless Edges",
        "Front Bumper & Bonnet Coverage",
        "Headlight & Mirror Protection",
        "Hydrophobic Top-Coat Finish",
      ],
    },
    {
      id: "paint-correction",
      number: "02",
      title: "Multi-Stage Paint Correction",
      shortDescription:
        "Precision machine polishing to permanently eliminate swirl marks, holograms, and clearcoat defects.",
      priceLabel: "By Inspection & Quote",
      iconName: "Sparkles",
      imageUrl:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Book Now",
      includedItems: [
        "Safe Snow-Foam & Iron Wash",
        "Clay Bar Clearcoat Decon",
        "Paint Depth Gauge Readings",
        "Multi-Stage Machine Cut & Refine",
        "IPA Panel Wipe Inspection",
        "Deep Mirror Gloss Finish",
      ],
    },
    {
      id: "ceramic-coating",
      number: "03",
      title: "Ceramic Coatings",
      shortDescription:
        "High-solids ceramic protection for paintwork, wheels, and glass with extreme hydrophobic gloss.",
      priceLabel: "Multi-Year Protection",
      iconName: "Layers",
      imageUrl:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Book Now",
      includedItems: [
        "Single-Stage Gloss Enhancement",
        "Pro-Grade 9H Ceramic Layer",
        "Alloy Wheel Face Sealing",
        "Hydrophobic Glass Coating",
        "UV & Chemical Resistance",
        "Controlled Infrared Curing",
      ],
    },
    {
      id: "interior-restoration",
      number: "04",
      title: "Interior Restoration",
      shortDescription:
        "Deep cabin decontamination, leather re-conditioning, and factory matte finish restoration.",
      priceLabel: "Full Cabin Packages",
      iconName: "Armchair",
      imageUrl:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Book Now",
      includedItems: [
        "Steam & Brush Agitation Clean",
        "Leather Pore Deep Extraction",
        "Factory Matte Bolster Finish",
        "Alcantara & Trim Conditioning",
        "Carpet & Mat Shampooing",
        "Odour & Bacteria Neutralisation",
      ],
    },
    {
      id: "immobiliser",
      number: "05",
      title: "Vehicle Immobilisers",
      shortDescription:
        "Covert anti-theft immobiliser installation protecting performance and luxury vehicles from key cloning.",
      priceLabel: "Combine With Any Detail",
      iconName: "Lock",
      imageUrl:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Book Now",
      includedItems: [
        "Covert Non-Traceable Wiring",
        "PIN-Code Drive Authorisation",
        "Relay & Key-Cloning Defence",
        "OBD Port Attack Protection",
        "Clean OEM Dash Integration",
        "Full Driver Handover Demo",
      ],
    },
  ],

  /* -------------------------------------------------------------------------- */
  /* HOW IT WORKS / PROCESS SECTION                                             */
  /* -------------------------------------------------------------------------- */
  howItWorks: {
    eyebrow: "HOW IT WORKS",
    mobileEyebrow: "PROCESS",
    heading: "Professional Car Care, Delivered In Three Simple Steps.",
    caption:
      "A straightforward by-appointment process built around precision, transparency, and lasting results.",
    stickyImageUrl:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
    steps: [
      {
        stepNumber: "01",
        title: "SHARE YOUR VEHICLE & GOALS",
        shortAction:
          "Message your car model, year, and desired PPF, correction, or ceramic package. We confirm your tailored quote and bay slot.",
        imageUrl:
          "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
      },
      {
        stepNumber: "02",
        title: "INSPECTION & SPECIALIST PREP",
        shortAction:
          "Under dedicated studio lighting, we measure paint depth, decontaminate every panel, and carry out precision correction or film installation.",
        imageUrl:
          "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
      },
      {
        stepNumber: "03",
        title: "HANDOVER & AFTERCARE",
        shortAction:
          "Collect your protected vehicle with a showroom-worthy finish and clear wash-care guidance to preserve deep gloss for years.",
        imageUrl:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* BEFORE & AFTER SECTION                                                     */
  /* First Image (before/after) & Second Image (before/after) URLs              */
  /* -------------------------------------------------------------------------- */
  beforeAfter: {
    eyebrow: "BEFORE & AFTER",
    heading: "See The Difference.",
    subtitle:
      "Compare the transformation and see how multi-stage correction and protection restore clarity, depth, and mirror shine.",
    pairs: [
      {
        id: "first-image",
        label: "First Image — Exterior Decontamination & Ceramic Gloss",
        beforeImageUrl: "/images/ba-before-1.jpg",
        afterImageUrl: "/images/ba-after-1.jpg",
      },
      {
        id: "second-image",
        label: "Second Image — Swirl Removal & Multi-Stage Correction",
        beforeImageUrl:
          "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=80",
        afterImageUrl:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* RECENT WORK GALLERY SECTION                                                */
  /* -------------------------------------------------------------------------- */
  recentWork: {
    eyebrow: "RECENT WORK",
    heading: "Vehicles We've Recently Serviced.",
    items: [
      {
        id: "work-ppf",
        title: "Paint Protection Film (PPF)",
        imageUrl:
          "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=900&q=80",
        placement: "tall-left",
      },
      {
        id: "work-correction",
        title: "Multi-Stage Paint Correction",
        imageUrl:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
        placement: "wide-right",
      },
      {
        id: "work-ceramic",
        title: "Ceramic Coatings",
        imageUrl:
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",
        placement: "center-wide",
      },
      {
        id: "work-interior",
        title: "Interior Restoration",
        imageUrl:
          "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
        placement: "bottom-left",
      },
      {
        id: "work-security",
        title: "Vehicle Immobilisers",
        imageUrl:
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
        placement: "bottom-right",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* COMPARISON TABLE SECTION                                                   */
  /* -------------------------------------------------------------------------- */
  comparison: {
    eyebrow: "EXPERIENCE THE DIFFERENCE",
    heading: "Why Choose Lux Detailing",
    subtitle:
      "By-appointment specialist vehicle protection engineered for deeper gloss, invisible PPF edges, and zero shortcuts.",
    featuresColumnLabel: "Features",
    competitorLabel: "Other Car Washes",
    rows: [
      { feature: "Strictly By-Appointment Focus", brandHas: true, othersHave: false },
      { feature: "Multi-Stage Machine Correction", brandHas: true, othersHave: false },
      { feature: "Wrapped Seamless PPF Edges", brandHas: true, othersHave: false },
      { feature: "Paint Depth Gauge Testing", brandHas: true, othersHave: false },
      { feature: "Pro-Grade 9H Ceramic Coatings", brandHas: true, othersHave: false },
      { feature: "Factory Matte Leather Care", brandHas: true, othersHave: false },
      { feature: "Consistent Showroom Results", brandHas: true, othersHave: false },
      { feature: "Quality Over Volume Speed", brandHas: true, othersHave: false },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* FAQ SECTION                                                                */
  /* -------------------------------------------------------------------------- */
  faqSection: {
    eyebrow: "FAQ",
    heading: "Frequently Asked Questions.",
  },
  faqItems: [
    {
      question: "Should I Get Paint Correction Before Ceramic Or PPF?",
      shortAnswer:
        "Yes—we refine and level the clearcoat first so zero swirls or micro-marring are locked beneath your PPF or ceramic layer.",
    },
    {
      question: "How Long Do PPF And Ceramic Coatings Take?",
      shortAnswer:
        "Most correction and ceramic packages take 1–3 days; full-front or full-body PPF takes 2–5 days by appointment.",
    },
    {
      question: "Do You Work On Brand-New Dealership Cars?",
      shortAnswer:
        "Yes—new vehicles frequently arrive with transit swirls and zero chip protection, making pre-delivery correction and PPF ideal.",
    },
    {
      question: "Can I Combine An Immobiliser With My Detail?",
      shortAnswer:
        "Yes—we can schedule covert vehicle immobiliser installation during the same by-appointment bay window.",
    },
    {
      question: "What Areas Around Manchester Do You Serve?",
      shortAnswer:
        "We welcome clients from Manchester City Centre, Altrincham, Hale, Wilmslow, Alderley Edge, Stockport, Bolton, and Cheshire.",
    },
    {
      question: "How Far In Advance Should I Book?",
      shortAnswer:
        "Because we work strictly by appointment with dedicated bay time, we recommend booking 1–2 weeks ahead to secure your preferred dates.",
    },
    {
      question: "Does PPF Turn Yellow Or Peel Over Time?",
      shortAnswer:
        "No—our self-healing urethane film features UV-stable top coats and wrapped edges engineered to stay crystal clear.",
    },
    {
      question: "Do You Provide Aftercare & Wash Guidance?",
      shortAnswer:
        "Yes—every handover includes safe two-bucket wash guidance and pH-neutral maintenance recommendations.",
    },
  ],

  /* -------------------------------------------------------------------------- */
  /* BOOKING / QUOTE FORM SECTION                                               */
  /* -------------------------------------------------------------------------- */
  bookingSection: {
    eyebrow: "BOOK NOW",
    heading: "Book Your Next Service.",
    subtitle:
      "Fill out the form and our Manchester team will reach out shortly to confirm your tailored quote and bay slot.",
    directPrompt: "Prefer speaking with our team directly?",
    backgroundImageUrl: "/images/book-foam-bg.jpg",
    vehicleTypes: [
      "Sedan / Saloon",
      "SUV / 4x4",
      "Pickup Truck",
      "Electric Vehicle",
      "Sports Car",
      "Luxury / Prestige Vehicle",
    ],
    submitLabel: "Submit",
    successTitle: "Request Received.",
    successWhatsappLabel: "Send Details on WhatsApp",
    successResetLabel: "Submit Another Request",
  },

  /* -------------------------------------------------------------------------- */
  /* FOOTER SECTION                                                             */
  /* -------------------------------------------------------------------------- */
  footer: {
    teamImageUrl:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1000&q=80",
    teamBadge: "OUR BAY",
    navTitle: "NAVIGATION",
    bookLinkLabel: "Book",
    utilitiesTitle: "AREAS",
    utilityLinks: [
      { label: "Manchester", href: "#quote-form" },
      { label: "Altrincham & Hale", href: "#quote-form" },
      { label: "Wilmslow", href: "#quote-form" },
      { label: "Stockport", href: "#quote-form" },
      { label: "Bolton", href: "#quote-form" },
    ],
    contactTitle: "CONTACT US",
    shopTitle: "Lux Detailing Studio",
    addressLine1: "Manchester, Greater Manchester",
    hoursLine: "Mon – Sun • Open until 10:00 PM",
    serviceAreaLine: "By Appointment • Greater Manchester, UK.",
    brandSubtitle: "PPF • Paint Correction • Ceramic",
    copyrightText: "© 2026 Lux Detailing. All Rights Reserved.",
    instagramUrl: "https://instagram.com/luxdetailingg",
    mapLabels: ["SALFORD", "ANCOATS", "DEANSGATE"],
  },

  /* -------------------------------------------------------------------------- */
  /* SEO METADATA                                                               */
  /* -------------------------------------------------------------------------- */
  seo: {
    metaTitle:
      "Lux Detailing Manchester | PPF, Paint Correction & Ceramic Coatings",
    metaDescription:
      "5.0★ rated Manchester vehicle detailing specialists. Self-healing PPF, multi-stage paint correction, ceramic coatings, interior restoration & immobilisers by appointment.",
  },
};
