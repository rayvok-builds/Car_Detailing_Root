export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  priceLabel: string;
  badge?: string;
  shortDescription: string;
  iconName: string;
  imageUrl: string;
  ctaLabel: string;
  whatsappUrl: string;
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
  mediaType?: "image" | "video";
  imageUrl?: string;
  imageUrls?: string[];
  videoUrl?: string;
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

export interface ProblemCostCard {
  title: string;
  points: string[];
}

export interface ReviewItem {
  id: string;
  author: string;
  locationOrService: string;
  rating: number;
  quote: string;
  dateLabel: string;
  avatarUrl: string;
  carImageUrl?: string;
  carImageUrls?: string[];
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
    primaryCtaWhatsappUrl: string;
    heroVideoUrl: string;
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
  problemCostSection: {
    eyebrow: string;
    heading: string;
    leftCard: ProblemCostCard;
    rightCard: ProblemCostCard;
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    pairs: BeforeAfterPair[];
    scrollCards: BeforeAfterPair[];
    fullWidthComparison: {
      heading: string;
      beforeImageUrl: string;
      afterImageUrl: string;
    };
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
    serviceOptions: string[];
    submitLabel: string;
  };
  mobileStickyBar: {
    callLabel: string;
    whatsappLabel: string;
    whatsappUrl: string;
  };
  footer: {
    teamImageUrl: string;
    teamBadge: string;
    visitHeading: string;
    visitDescription: string;
    hoursPrimaryLabel: string;
    hoursPrimaryValue: string;
    hoursSecondaryLabel: string;
    hoursSecondaryValue: string;
    googleMapsEmbedUrl: string;
    brandSummary: string;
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
    instagramHandle: string;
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
    tagline:
      "Mobile Valeting MCR • Paint Correction • Ceramic Coatings • Deep Cleans",
    city: "Manchester",
    regionOrCountry: "UK",
    logoText: "LUX DETAILING",
    logoImageUrl: "https://res.cloudinary.com/weraac7q/image/upload/v1796975935/TDM_PRIME_SHINE_mobile_Valeting_services.jpg",
    accentColor: "#FD5303",
    accentHoverColor: "#E04802",
  },
  contact: {
    phoneDisplay: "07464 772026",
    phoneRaw: "+447464772026",
    whatsappNumber: "447464772026",
    whatsappPrefillMessage:
      "Hi Lux Detailing, I'd like a quote for my car.",
    email: "bookings@luxdetailingmcr.co.uk",
    address: "Greater Manchester (Mobile + Private Manchester Unit)",
    operatingHours: "Mon–Sun: 7:30 AM – 10:00 PM",
    responseTimePromise: "Fast WhatsApp reply & tailored quote",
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
    ctaLabel: "WhatsApp",
  },

  /* -------------------------------------------------------------------------- */
  /* HERO SECTION (VIDEO + FALLBACK IMAGE + WHATSAPP CTA + GOOGLE RATING)       */
  /* -------------------------------------------------------------------------- */
  socialProof: {
    googleRating: "5.0",
    reviewCount: 31,
    ratingLabel: "Excellent",
    reviewsBasisPrefix: "Based on",
  },
  hero: {
    locationLabel: "SERVING GREATER MANCHESTER, UK",
    headline:
      "Showroom-gloss paint and a deep-cleaned cabin—delivered straight to your Manchester driveway.",
    primaryCtaLabel: "Get Instant WhatsApp Quote",
    primaryCtaWhatsappUrl:
      "https://wa.me/447464772026?text=Hi%20Lux%20Detailing%2C%20I%27d%20like%20a%20quote%20for%20my%20car.",
    heroVideoUrl: "https://res.cloudinary.com/dxr3pcmsa/video/upload/v1796899777/AUUbXhbNMSV3RpHIcecMIGpws_q9gaby.mp4",
    heroImageUrl: "/images/hero-detailing.jpg",
  },

  /* -------------------------------------------------------------------------- */
  /* TRUSTED TESTIMONIALS SECTION (AFTER HERO)                                  */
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
      carImageUrls: [
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      ],
    },
    {
      id: "rev-2",
      author: "Tariq M.",
      locationOrService: "Full Interior & Exterior Deep Clean",
      rating: 5,
      quote:
        '"Turned up right on time at my driveway in Manchester. Every vent, stitch, and wheel barrel was spotless when they finished."',
      dateLabel: "Verified Google Review",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      carImageUrl:
        "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=900&q=80",
      carImageUrls: [
        "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
      ],
    },
    {
      id: "rev-3",
      author: "Daniel K.",
      locationOrService: "Interior Restoration & Leather Care",
      rating: 5,
      quote:
        '"Interior restoration brought worn bolster leather back to factory matte finish. Worth every penny for the finish and care."',
      dateLabel: "Verified Google Review",
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      carImageUrl:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
      carImageUrls: [
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=900&q=80",
      ],
    },
  ],

  /* -------------------------------------------------------------------------- */
  /* ABOUT SECTION                                                              */
  /* -------------------------------------------------------------------------- */
  about: {
    eyebrow: "ABOUT LUX DETAILING MCR",
    leadStatement:
      "Lux Detailing delivers safe mobile valeting, deep interior restoration, machine paint correction, and ceramic protection across Greater Manchester—at your driveway or our private unit.",
    bodyCopy:
      "Our fully equipped mobile van carries onboard pure water, snow foam cannons, steam extractors, and swirl-safe microfibres so your car gets specialist care without leaving home.",
    leftImageUrl: "/images/about-polisher.jpg",
    centerImageUrl:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
    stats: [
      { value: "1,200+", label: "Local Enthusiasts" },
      { value: "5.0★", label: "Google Rated" },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* SERVICES SECTION (4 REAL LUX DETAILING PACKAGES + WHATSAPP LINKS)          */
  /* -------------------------------------------------------------------------- */
  servicesSection: {
    eyebrow: "SERVICES & PRICING",
    heading: "Services Designed Around Your Vehicle.",
    subtitle:
      "Clear packages delivered on your Manchester driveway or inside our private detailing unit. Tap any package to message us directly on WhatsApp.",
    includedLabel: "What's Included",
  },
  services: [
    {
      id: "maintenance-valet",
      number: "01",
      title: "Maintenance Valet",
      priceLabel: "From £40",
      shortDescription:
        "Safe snow foam wash, wheel & arch clean, interior vacuum, dashboard wipe-down, and glass clean. Ideal for regular upkeep.",
      iconName: "Droplets",
      imageUrl:
        "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Book Maintenance Valet",
      whatsappUrl:
        "https://wa.me/447464772026?text=Hi%20Lux%20Detailing%2C%20I%27d%20like%20to%20book%20a%20Maintenance%20Valet%20(from%20%C2%A340).%20My%20car%20and%20postcode%20are%3A%20",
      includedItems: [
        "Safe pH-Neutral Snow Foam Wash",
        "Wheel Faces & Arch Deep Clean",
        "Plush Microfibre Towel Dry",
        "Full Interior & Boot Vacuum",
        "Dashboard & Trim Wipe-Down",
        "Streak-Free Glass Inside & Out",
      ],
    },
    {
      id: "full-deep-clean",
      number: "02",
      title: "Full Interior & Exterior Deep Clean",
      priceLabel: "From £120+",
      badge: "MOST POPULAR",
      shortDescription:
        "Full tar/iron decontamination, engine bay clean, deep seat & carpet steam extraction, leather conditioning, and protective sealant.",
      iconName: "Sparkles",
      imageUrl:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Quote My Deep Clean",
      whatsappUrl:
        "https://wa.me/447464772026?text=Hi%20Lux%20Detailing%2C%20I%27d%20like%20a%20quote%20for%20a%20Full%20Deep%20Clean.%20My%20car%20and%20postcode%20are%3A%20",
      includedItems: [
        "Full Tar & Iron Fallout Decon",
        "Engine Bay Clean & Dress",
        "Seat & Carpet Steam Extraction",
        "Matte Leather Deep Conditioning",
        "Door Shuts & Intricate Trim Detail",
        "Hydrophobic Paint Sealant",
      ],
    },
    {
      id: "paint-correction",
      number: "03",
      title: "Paint Correction & Machine Polish",
      priceLabel: "Custom Quote",
      shortDescription:
        "Single or multi-stage machine polishing to safely remove swirl marks, light scratches, and oxidation for a mirror finish.",
      iconName: "ShieldCheck",
      imageUrl:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Get Paint Correction Quote",
      whatsappUrl:
        "https://wa.me/447464772026?text=Hi%20Lux%20Detailing%2C%20I%27m%20interested%20in%20Paint%20Correction.%20My%20car%20and%20postcode%20are%3A%20",
      includedItems: [
        "Full Decontamination & Clay Bar",
        "Ultrasonic Paint Depth Readings",
        "Single or Multi-Stage Machine Cut",
        "Swirl & Hologram Elimination",
        "IPA Panel Inspection Under Scangrip",
        "Deep Concours Mirror Gloss",
      ],
    },
    {
      id: "ceramic-coating",
      number: "04",
      title: "Ceramic Coating Protection",
      priceLabel: "Custom Quote",
      shortDescription:
        "Long-term hydrophobic ceramic protection for paintwork, glass, and wheels—available mobile or at our private Manchester unit.",
      iconName: "Layers",
      imageUrl:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      ctaLabel: "Enquire About Ceramic",
      whatsappUrl:
        "https://wa.me/447464772026?text=Hi%20Lux%20Detailing%2C%20I%27d%20like%20to%20enquire%20about%20Ceramic%20Coating.%20My%20car%20and%20postcode%20are%3A%20",
      includedItems: [
        "Machine Gloss Prep Prior To Coat",
        "Multi-Year 9H Ceramic Paint Layer",
        "Alloy Wheel & Caliper Sealing",
        "Hydrophobic Glass Rain Repellent",
        "UV, Bird-Dropping & Salt Shield",
        "Mobile Or Private Manchester Unit",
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
      "A straightforward mobile and unit process built around convenience, paint safety, and lasting results.",
    stickyImageUrl:
      "https://res.cloudinary.com/dxr3pcmsa/image/upload/v1796903224/6a29b2ff307d16e3fb2a9a54_729829758e4685b1b7e5ad5c1ea8f3c1_lorenzo-hamers-YmbLpmhOTy4-unsplash_qz9pen.webp",
    steps: [
      {
        stepNumber: "01",
        title: "MESSAGE YOUR CAR & POSTCODE",
        shortAction:
          "Send your vehicle make, model, postcode, and chosen package on WhatsApp for a fast fixed quote and time slot.",
        imageUrl:
          "https://res.cloudinary.com/dxr3pcmsa/image/upload/v1796903238/6a29a9a7307d16e3fb269c34_79965e42c085b8496142250419c7e06f_ChatGPT_Image_Jun_11_2026_02_14_49_AM-p-800_bylvqz.webp",
      },
      {
        stepNumber: "02",
        title: "DRIVEWAY OR UNIT TREATMENT",
        shortAction:
          "We arrive with onboard pure water or welcome you to our indoor Manchester unit—using pH-neutral foam and zero-shortcut methods.",
        imageUrl:
          "https://res.cloudinary.com/dxr3pcmsa/image/upload/v1796903256/6a29acfc25a9744db8141b57_8c811c01e81f3f4e3caf58af215d077b_ChatGPT_Image_Jun_11_2026_02_29_01_AM_oocyhj.webp",
      },
      {
        stepNumber: "03",
        title: "INSPECT & ENJOY THE GLOSS",
        shortAction:
          "Walk around your transformed vehicle with deep mirror gloss, a sanitised cabin, and simple upkeep advice.",
        imageUrl:
          "https://res.cloudinary.com/dxr3pcmsa/image/upload/v1796903268/6a29ae0f712fee2f306f689c_2dfa056a3cec122bddb4db4e2bfe27f8_ChatGPT_Image_Jun_11_2026_02_33_34_AM-p-800_gd9wnr.webp",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* PROBLEM & REAL COST COMPARISON SECTION (RIGHT ABOVE BEFORE & AFTER)        */
  /* -------------------------------------------------------------------------- */
  problemCostSection: {
    eyebrow: "THE HIDDEN COST OF CHEAP WASHES",
    heading: "A £10 Hand Car Wash Can Cost You £1,000+ in Paint Damage.",
    leftCard: {
      title: "£10 Roadside Car Wash",
      points: [
        "Dirty sponges drag grit across your clear coat",
        "Harsh acids strip wax and stain alloy wheels",
        "Leaves swirl marks that drop resale & lease value",
      ],
    },
    rightCard: {
      title: "The Lux Detailing Standard",
      points: [
        "Thick snow foam lifts dirt before anything touches paint",
        "pH-neutral shampoos and safe iron decontamination",
        "Restores deep gloss and protects your car's value",
      ],
    },
  },

  /* -------------------------------------------------------------------------- */
  /* BEFORE & AFTER SECTION                                                     */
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
    scrollCards: [
      {
        id: "scroll-card-1",
        label: "Scroll Card 1 — Deep Paint Gloss",
        beforeImageUrl: "/images/ba-before-1.jpg",
        afterImageUrl: "/images/ba-after-1.jpg",
      },
      {
        id: "scroll-card-2",
        label: "Scroll Card 2 — Full Exterior Reset",
        beforeImageUrl:
          "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=900&q=80",
        afterImageUrl:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      },
    ],
    fullWidthComparison: {
      heading: "Scroll to see the before / after",
      beforeImageUrl: "/images/ba-before-1.jpg",
      afterImageUrl: "/images/ba-after-1.jpg",
    },
  },

  /* -------------------------------------------------------------------------- */
  /* RECENT WORK GALLERY SECTION                                                */
  /* -------------------------------------------------------------------------- */
  recentWork: {
    eyebrow: "RECENT WORK",
    heading: "Vehicles We've Recently Serviced.",
    items: [
      {
        id: "work-valet",
        title: "Maintenance Valet",
        mediaType: "video",
        imageUrl: "",
        imageUrls: [],
        videoUrl:
          "https://res.cloudinary.com/dxr3pcmsa/video/upload/v1796899777/AUUbXhbNMSV3RpHIcecMIGpws_q9gaby.mp4",
        placement: "tall-left",
      },
      {
        id: "work-correction",
        title: "Paint Correction & Machine Polish",
        mediaType: "image",
        imageUrl:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
        imageUrls: [
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",
          "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=1000&q=80",
        ],
        videoUrl: "",
        placement: "wide-right",
      },
      {
        id: "work-ceramic",
        title: "Ceramic Coating Protection",
        mediaType: "image",
        imageUrl:
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",
        imageUrls: [
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",
          "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1000&q=80",
          "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1000&q=80",
        ],
        videoUrl: "",
        placement: "center-wide",
      },
      {
        id: "work-interior",
        title: "Full Interior & Exterior Deep Clean",
        mediaType: "image",
        imageUrl:
          "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
        imageUrls: [
          "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=900&q=80",
        ],
        videoUrl: "",
        placement: "bottom-left",
      },
      {
        id: "work-unit",
        title: "Private Manchester Unit Finishes",
        mediaType: "image",
        imageUrl:
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
        imageUrls: [
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
        ],
        videoUrl: "",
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
      "Mobile driveway convenience or indoor unit precision—engineered for deeper gloss and zero paint damage.",
    featuresColumnLabel: "Features",
    competitorLabel: "Other Car Washes",
    rows: [
      { feature: "Onboard Pure Water Van", brandHas: true, othersHave: false },
      { feature: "pH-Neutral Snow Foam Pre-Wash", brandHas: true, othersHave: false },
      { feature: "Multi-Stage Machine Polishing", brandHas: true, othersHave: false },
      { feature: "Safe Tar & Iron Decontamination", brandHas: true, othersHave: false },
      { feature: "Pro-Grade 9H Ceramic Coatings", brandHas: true, othersHave: false },
      { feature: "Factory Matte Leather Care", brandHas: true, othersHave: false },
      { feature: "Indoor Manchester Unit Backup", brandHas: true, othersHave: false },
      { feature: "Quality Over Volume Speed", brandHas: true, othersHave: false },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* FAQ SECTION (WATER/POWER, WET WEATHER UNIT, DURATION, COVERAGE)            */
  /* -------------------------------------------------------------------------- */
  faqSection: {
    eyebrow: "FAQ",
    heading: "Frequently Asked Questions.",
  },
  faqItems: [
    {
      question: "Do I Need To Provide Water Or Electricity?",
      shortAnswer:
        "Our mobile van carries onboard pure water for your detail, so we don't need an outdoor tap. For mobile visits, we simply require access to a standard household plug socket within extension reach.",
    },
    {
      question: "What Happens If It Rains On My Appointment Day?",
      shortAnswer:
        "We offer a reliable wet-weather backup: we can either reschedule at no fee or carry out your detail indoors at our private Manchester unit—ideal for Paint Correction and Ceramic Coatings.",
    },
    {
      question: "How Long Does Each Service Take?",
      shortAnswer:
        "A Maintenance Valet takes around 1.5–2 hours, a Full Interior & Exterior Deep Clean takes 4–6 hours, and Paint Correction or Ceramic Coating packages take 1–3 days depending on vehicle size and condition.",
    },
    {
      question: "Which Areas Across Greater Manchester Do You Cover?",
      shortAnswer:
        "We cover all of Greater Manchester including Manchester City Centre, Salford, Trafford, Altrincham, Hale, Wilmslow, Stockport, Bolton, Bury, and surrounding Cheshire postcodes.",
    },
    {
      question: "Can You Work At My Home Driveway Or Workplace?",
      shortAnswer:
        "Yes—as long as there is safe off-road parking around the vehicle and access to a household power socket for mobile visits, we come directly to your home or office.",
    },
    {
      question: "Should I Book Paint Correction Before Ceramic Coating?",
      shortAnswer:
        "Yes—we refine and level the clearcoat first so swirl marks and light scratches are permanently removed rather than sealed beneath your ceramic layer.",
    },
    {
      question: "How Often Should I Book A Maintenance Valet?",
      shortAnswer:
        "Every 2–4 weeks keeps road salt, brake dust, and traffic film from bonding to your paintwork and preserves existing sealants or ceramic coatings.",
    },
    {
      question: "How Do I Get A Quote And Book A Slot?",
      shortAnswer:
        "Tap any WhatsApp button or use the Instant WhatsApp Quote Builder below with your car make, model, and postcode—we reply directly between 7:30 AM and 10:00 PM.",
    },
  ],

  /* -------------------------------------------------------------------------- */
  /* 2-CLICK WHATSAPP QUOTE BUILDER SECTION                                     */
  /* -------------------------------------------------------------------------- */
  bookingSection: {
    eyebrow: "INSTANT QUOTE",
    heading: "Instant WhatsApp Quote Builder.",
    subtitle:
      "Enter your car, select a package, and add your Manchester postcode—send straight to our WhatsApp in two clicks for a fast quote.",
    directPrompt: "Prefer calling or messaging us directly?",
    backgroundImageUrl: "/images/book-foam-bg.jpg",
    serviceOptions: [
      "Maintenance Valet",
      "Full Deep Clean",
      "Paint Correction",
      "Ceramic Coating",
    ],
    submitLabel: "Send to WhatsApp for Instant Quote",
  },

  /* -------------------------------------------------------------------------- */
  /* MOBILE STICKY BAR                                                          */
  /* -------------------------------------------------------------------------- */
  mobileStickyBar: {
    callLabel: "Call ",
    whatsappLabel: "WhatsApp Quote",
    whatsappUrl: "https://wa.me/447464772026",
  },

  /* -------------------------------------------------------------------------- */
  /* FOOTER SECTION                                                             */
  /* -------------------------------------------------------------------------- */
  footer: {
    teamImageUrl:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1000&q=80",
    teamBadge: "MOBILE & PRIVATE UNIT",
    visitHeading: "Visit Us",
    visitDescription:
      "Visit our private Manchester detailing unit or book our fully equipped mobile van straight to your Greater Manchester driveway.",
    hoursPrimaryLabel: "Monday – Sunday",
    hoursPrimaryValue: "7:30 AM – 10:00 PM",
    hoursSecondaryLabel: "Service Options",
    hoursSecondaryValue: "Mobile & Private Unit",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Greater+Manchester,+UK&t=&z=11&ie=UTF8&iwloc=&output=embed",
    brandSummary:
      "Lux Detailing delivers safe mobile valeting, machine paint correction, and ceramic protection across Greater Manchester.",
    navTitle: "QUICK LINKS",
    bookLinkLabel: "WhatsApp Quote",
    utilitiesTitle: "AREAS",
    utilityLinks: [
      { label: "Manchester", href: "#quote-form" },
      { label: "Altrincham & Hale", href: "#quote-form" },
      { label: "Wilmslow", href: "#quote-form" },
      { label: "Stockport", href: "#quote-form" },
      { label: "Bolton", href: "#quote-form" },
    ],
    contactTitle: "CONTACT & HOURS",
    shopTitle: "Lux Detailing MCR",
    addressLine1: "Mobile + Private Manchester Unit",
    hoursLine: "Mon–Sun: 7:30 AM – 10:00 PM",
    serviceAreaLine: "Greater Manchester • Mobile & Unit",
    brandSubtitle: "Mobile Valeting • Correction • Ceramic",
    copyrightText: "© 2026 Lux Detailing MCR. All Rights Reserved.",
    instagramHandle: "@luxdetailingg",
    instagramUrl: "https://instagram.com/luxdetailingg",
    mapLabels: ["SALFORD", "ANCOATS", "DEANSGATE"],
  },

  /* -------------------------------------------------------------------------- */
  /* SEO METADATA                                                               */
  /* -------------------------------------------------------------------------- */
  seo: {
    metaTitle:
      "Lux Detailing Mobile Valeting MCR | Valeting, Paint Correction & Ceramic Manchester",
    metaDescription:
      "5.0★ rated mobile valeting & detailing across Greater Manchester. Maintenance valets from £40, deep cleans from £120+, paint correction & ceramic coating.",
  },
};
