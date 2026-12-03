/**
 * Veola site data: the one place real values drop in.
 *
 * Rule: never invent a figure. Any value Indorama has not supplied is `null`,
 * and the UI renders `null` as a neutral "To be confirmed by Indorama" placeholder.
 * Sources: CLAUDE.md, content/site-content.md, Veola Website + Brand Guidelines.
 */

export type TBC = null;
export type Maybe<T> = T | TBC;

export type ImageRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** true while the photo is a placeholder from the Indonesia library */
  placeholder?: boolean;
};

export const site = {
  name: "Veola",
  titleSuffix: "Veola by Indorama",
  homeTitle: "Veola | Combed Compact Cotton Yarn by Indorama",
  homeDescription:
    "Veola is Indorama’s combed compact cotton yarn: contamination-controlled, traceable cotton for high-end knitted and woven fabrics. Spun in Indonesia, Uzbekistan and Turkey.",
  conceptLabel: "Concept A: draft for review",
  legalLine: "© 2026 Indorama. Veola is an Indorama product.",
  indoramaUrl: "https://www.indorama.com",
  /** Response time promised after an enquiry. Copy draft says "2 working days", Indorama to confirm. */
  responseTime: null as Maybe<string>,
  /** Turn on once Indorama confirms the sales inboxes and enquiries are emailed. */
  emailDelivery: false,
  primaryCta: "Send an enquiry",
  secondaryCta: "Explore the yarns",
};

export const photos = {
  ringFrames: {
    src: "/images/ring_frames.jpg",
    alt: "Rows of ring spinning frames with yarn bobbins in an Indorama spinning hall",
    width: 606,
    height: 404,
    placeholder: true,
  },
  millAisle: {
    src: "/images/mill_aisle.jpg",
    alt: "A long aisle between spinning frames in an Indorama mill",
    width: 588,
    height: 390,
    placeholder: true,
  },
  cottonBales: {
    src: "/images/cotton_bales.jpg",
    alt: "Opened cotton bales laid out in front of blowroom machinery",
    width: 676,
    height: 449,
    placeholder: true,
  },
} satisfies Record<string, ImageRef>;

/** Concept B hero video. Set to "/media/hero.mp4" once footage is supplied in images/source/. */
export const heroVideo: Maybe<string> = null;

export const nav = [
  {
    label: "Yarns",
    href: "/yarns",
    children: [
      { label: "All yarns", href: "/yarns" },
      { label: "Knitting yarns", href: "/yarns?use=knitting" },
      { label: "Weaving yarns", href: "/yarns?use=weaving" },
    ],
  },
  { label: "Why Veola", href: "/why-veola" },
  {
    label: "Manufacturing",
    href: "/manufacturing",
    children: [
      { label: "All units", href: "/manufacturing" },
      { label: "Turkey: Çorlu", href: "/manufacturing/turkey" },
      { label: "Uzbekistan: Kokand", href: "/manufacturing/uzbekistan" },
      { label: "Indonesia: Purwakarta", href: "/manufacturing/indonesia" },
    ],
  },
  { label: "Quality & Traceability", href: "/quality-traceability" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "About", href: "/about" },
] as const;

export const processStages = [
  {
    n: 1,
    name: "Bale",
    text: "Cotton of documented origin",
    controls: "Raw cotton origin is documented for the lot.",
  },
  {
    n: 2,
    name: "Blowroom",
    text: "Optical and ultrasonic contamination removal",
    controls:
      "Coloured contamination is detected optically and colourless contamination ultrasonically, before carding.",
  },
  {
    n: 3,
    name: "Carding",
    text: "Fibres opened and parallelised",
    controls: "Tufts are opened into single fibres and laid parallel.",
  },
  {
    n: 4,
    name: "Combing",
    text: "Short fibres removed",
    controls: "Short fibres are combed out, leaving the longer fibres.",
  },
  {
    n: 5,
    name: "Compact spinning",
    text: "Fibres bound tight; less hairiness",
    controls: "Fibres are condensed before twist, so they are bound into the core.",
  },
  {
    n: 6,
    name: "Winding",
    text: "Cleared, conditioned, on cone",
    controls: "Yarn is cleared, conditioned and wound on cone.",
  },
] as const;

export const fabrics = {
  knitting: {
    label: "Knitting yarns, waxed",
    items: ["Single jersey", "Rib", "Interlock"],
    href: "/yarns?use=knitting",
    linkLabel: "See knitting yarns",
  },
  weaving: {
    label: "Weaving yarns, unwaxed",
    items: ["Poplin", "Chambray", "Oxford"],
    href: "/yarns?use=weaving",
    linkLabel: "See weaving yarns",
  },
} as const;

export type UnitSlug = "turkey" | "uzbekistan" | "indonesia";

export type Unit = {
  slug: UnitSlug;
  country: string;
  city: string;
  cityShort: string;
  entity: string;
  /** degrees east, used only to place units west to east */
  longitude: number;
  photo: ImageRef;
  gallery: ImageRef[];
  facts: {
    established: Maybe<string>;
    spindles: Maybe<string>;
    capacity: Maybe<string>;
    products: Maybe<string>;
  };
  /** Dated facts already published by Indorama. */
  milestones: { year: string; text: string }[];
  /** Process steps confirmed at this unit. null = not yet confirmed. */
  processes: Maybe<string[]>;
  /** Approved 2–3 paragraph unit description. */
  description: Maybe<string[]>;
  /** Draft content from the old veola.co, shown only as "to be reconfirmed". */
  draftFromOldSite?: { heading: string; items: string[] };
  certificates: Maybe<{ name: string; validUntil: string; href: string }[]>;
  address: { lines: string[]; full: Maybe<string> };
  salesContact: Maybe<{ name: string; email: string; phone?: string }>;
  mapQuery: string;
};

const sharedGallery = [photos.ringFrames, photos.cottonBales, photos.millAisle];

export const units: Unit[] = [
  {
    slug: "turkey",
    country: "Turkey",
    city: "Çorlu, Tekirdağ",
    cityShort: "Çorlu",
    entity: "Indorama İplik",
    longitude: 27.8,
    photo: photos.ringFrames,
    gallery: sharedGallery,
    facts: { established: null, spindles: null, capacity: null, products: null },
    milestones: [],
    processes: null,
    description: null,
    certificates: null,
    address: { lines: ["Indorama İplik", "Çorlu, Tekirdağ, Turkey"], full: null },
    salesContact: null,
    mapQuery: "Çorlu, Tekirdağ, Turkey",
  },
  {
    slug: "uzbekistan",
    country: "Uzbekistan",
    city: "Kokand, Fergana Valley",
    cityShort: "Kokand",
    entity: "Indorama Kokand Textile",
    longitude: 70.9,
    photo: photos.cottonBales,
    gallery: sharedGallery,
    facts: { established: null, spindles: null, capacity: null, products: "Cotton yarn" },
    milestones: [],
    processes: null,
    description: null,
    certificates: null,
    address: {
      lines: ["Indorama Kokand Textile", "Kokand, Fergana Valley, Uzbekistan"],
      full: null,
    },
    salesContact: null,
    mapQuery: "Kokand, Uzbekistan",
  },
  {
    slug: "indonesia",
    country: "Indonesia",
    city: "Purwakarta, West Java",
    cityShort: "Purwakarta",
    entity: "PT Indo-Rama Synthetics Tbk",
    longitude: 107.4,
    photo: photos.millAisle,
    gallery: sharedGallery,
    facts: {
      established: null,
      spindles: null,
      capacity: null,
      products: "Veola combed compact cotton yarn",
    },
    milestones: [
      { year: "2008", text: "First Veola compact cotton plant" },
      { year: "2016", text: "Second Veola plant" },
    ],
    processes: [
      "Blowroom and carding",
      "Combing",
      "Compact ring spinning",
      "Winding",
      "Conditioning",
    ],
    description: null,
    draftFromOldSite: {
      heading: "Machinery listed on the previous veola.co",
      items: [
        "Trützschler blowroom and carding",
        "Rieter combers and drawframes",
        "Loptex contamination clearers, optical and ultrasonic detection",
        "Toyoda speed frames",
        "Rieter K44 compact ring frames",
        "Murata winders",
        "Conditioning plant",
        "Cotton from America and Australia",
      ],
    },
    certificates: null,
    address: {
      lines: ["PT Indo-Rama Synthetics Tbk", "Purwakarta, West Java, Indonesia"],
      full: null,
    },
    salesContact: null,
    mapQuery: "Purwakarta, West Java, Indonesia",
  },
];

export const unitBySlug = (slug: string) => units.find((u) => u.slug === slug);

export type EndUse = "knitting" | "weaving";

export type Yarn = {
  slug: string;
  name: string;
  shortName: string;
  endUse: EndUse;
  finish: "Waxed" | "Unwaxed";
  line: string;
  benefitHeading: string;
  benefit: string;
  fabrics: readonly string[];
  /** Units confirmed to spin this yarn. Others are to be confirmed. */
  units: UnitSlug[];
  spec: {
    fibre: string;
    endUse: string;
    countRange: Maybe<string>;
    plyTwist: Maybe<string>;
    cottonOrigin: Maybe<string>;
    quality: Maybe<string>;
    packing: Maybe<string>;
  };
  downloads: {
    title: string;
    kind: "Spec sheet" | "Certificate";
    href: Maybe<string>;
    date: Maybe<string>;
    size: Maybe<string>;
  }[];
  photo: ImageRef;
  metaDescription: string;
};

export const yarns: Yarn[] = [
  {
    slug: "combed-compact-knitting",
    name: "Veola Combed Compact, for knitting",
    shortName: "Veola Combed Compact, knitting",
    endUse: "knitting",
    finish: "Waxed",
    line: "100% cotton, combed and compact ring-spun, waxed for circular knitting.",
    benefitHeading: "In knitting",
    benefit:
      "Fewer loose fibres mean less fly and fewer end breaks on the machine, and a cleaner, smoother fabric surface.",
    fabrics: fabrics.knitting.items,
    units: ["indonesia"],
    spec: {
      fibre: "100% cotton, combed, compact ring-spun",
      endUse: "Knitting (waxed)",
      countRange: null,
      plyTwist: null,
      cottonOrigin: null,
      quality: null,
      packing: null,
    },
    downloads: [
      { title: "Spec sheet", kind: "Spec sheet", href: null, date: null, size: null },
      { title: "Certificate", kind: "Certificate", href: null, date: null, size: null },
    ],
    photo: photos.ringFrames,
    metaDescription:
      "Veola Combed Compact for knitting: 100% cotton, combed and compact ring-spun, waxed for circular knitting. Request a quote or sample.",
  },
  {
    slug: "combed-compact-weaving",
    name: "Veola Combed Compact, for weaving",
    shortName: "Veola Combed Compact, weaving",
    endUse: "weaving",
    finish: "Unwaxed",
    line: "100% cotton, combed and compact ring-spun, unwaxed for weaving.",
    benefitHeading: "In weaving",
    benefit:
      "Stronger, smoother yarn means fewer warp and weft breaks and a cleaner fabric for poplin, chambray and oxford.",
    fabrics: fabrics.weaving.items,
    units: ["indonesia"],
    spec: {
      fibre: "100% cotton, combed, compact ring-spun",
      endUse: "Weaving (unwaxed)",
      countRange: null,
      plyTwist: null,
      cottonOrigin: null,
      quality: null,
      packing: null,
    },
    downloads: [
      { title: "Spec sheet", kind: "Spec sheet", href: null, date: null, size: null },
      { title: "Certificate", kind: "Certificate", href: null, date: null, size: null },
    ],
    photo: photos.millAisle,
    metaDescription:
      "Veola Combed Compact for weaving: 100% cotton, combed and compact ring-spun, unwaxed for poplin, chambray and oxford. Request a quote or sample.",
  },
];

export const yarnBySlug = (slug: string) => yarns.find((y) => y.slug === slug);

export const benefits = [
  { heading: "In knitting", text: "Less fly and fewer end breaks; cleaner fabric surface." },
  { heading: "In weaving", text: "Fewer breaks on the loom; smoother, more even fabric." },
  { heading: "In wet processing", text: "A smoother surface takes dye and print more evenly." },
] as const;

/** Testing parameters named in the brief; values come from Indorama’s spec sheets. */
export const qualityParameters = [
  { name: "Count strength product", short: "CSP", value: null as Maybe<string> },
  { name: "Unevenness", short: "U%", value: null as Maybe<string> },
  { name: "Imperfections", short: "IPI", value: null as Maybe<string> },
  { name: "Hairiness", short: "Hairiness", value: null as Maybe<string> },
] as const;

/** Home certificate strip: marks to be supplied. */
export const certificateMarks: Maybe<{ name: string; href: string; validUntil: string }[]> = null;

export type Resource = {
  id: string;
  title: Maybe<string>;
  fallbackTitle: string;
  type: "Spec sheet" | "Certificate" | "Brochure";
  yarn: Maybe<string>;
  unit: UnitSlug | "all";
  issued: Maybe<string>;
  validUntil: Maybe<string>;
  size: Maybe<string>;
  href: Maybe<string>;
};

export const resources: Resource[] = [
  {
    id: "spec-knitting",
    title: "Veola Combed Compact, for knitting",
    fallbackTitle: "Spec sheet",
    type: "Spec sheet",
    yarn: "combed-compact-knitting",
    unit: "indonesia",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "spec-weaving",
    title: "Veola Combed Compact, for weaving",
    fallbackTitle: "Spec sheet",
    type: "Spec sheet",
    yarn: "combed-compact-weaving",
    unit: "indonesia",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "cert-indonesia",
    title: null,
    fallbackTitle: "Certificate held at the Indonesia unit",
    type: "Certificate",
    yarn: null,
    unit: "indonesia",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "cert-uzbekistan",
    title: null,
    fallbackTitle: "Certificate held at the Uzbekistan unit",
    type: "Certificate",
    yarn: null,
    unit: "uzbekistan",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "cert-turkey",
    title: null,
    fallbackTitle: "Certificate held at the Turkey unit",
    type: "Certificate",
    yarn: null,
    unit: "turkey",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "brochure",
    title: null,
    fallbackTitle: "Veola brochure",
    type: "Brochure",
    yarn: null,
    unit: "all",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
];

export const regionalContacts = [
  { region: "Asia-Pacific", contact: null as Maybe<string> },
  { region: "Europe, Turkey and CIS", contact: null as Maybe<string> },
  { region: "Americas, Middle East and Africa", contact: null as Maybe<string> },
];

export const sustainabilityBlocks = [
  { heading: "Process and energy", evidence: null as Maybe<string> },
  { heading: "People and safety", evidence: null as Maybe<string> },
  { heading: "Certified programmes", evidence: null as Maybe<string> },
];

export const newsItems: Maybe<{ date: string; title: string; href: string }[]> = null;

export const enquiryTypes = ["Quote", "Sample", "Technical", "Other"] as const;

/**
 * Old veola.co URL → new route. Kept for the real launch on veola.co only.
 * DISABLED for the concept deployments (see next.config.ts).
 */
export const LEGACY_REDIRECTS_ENABLED = false;
export const legacyRedirects = [
  { source: "/en", destination: "/about" },
  { source: "/en/about.html", destination: "/about" },
  { source: "/en/evolution.html", destination: "/about" },
  { source: "/en/variation.html", destination: "/yarns" },
  { source: "/en/facilities.html", destination: "/manufacturing" },
  { source: "/en/prima.html", destination: "/manufacturing/indonesia" },
  { source: "/en/deliver.html", destination: "/why-veola" },
  { source: "/en/initiatives.html", destination: "/sustainability" },
  { source: "/en/contact.html", destination: "/enquire" },
  { source: "/en/map.html", destination: "/enquire" },
  { source: "/en/tnc.html", destination: "/terms" },
];

export const countries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia",
  "Austria", "Azerbaijan", "Bahrain", "Bangladesh", "Belarus", "Belgium", "Benin", "Bhutan",
  "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso",
  "Cambodia", "Cameroon", "Canada", "Chile", "China", "Colombia", "Costa Rica", "Côte d’Ivoire",
  "Croatia", "Cyprus", "Czechia", "Denmark", "Dominican Republic", "Ecuador", "Egypt",
  "El Salvador", "Estonia", "Ethiopia", "Finland", "France", "Georgia", "Germany", "Ghana",
  "Greece", "Guatemala", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia",
  "Iran", "Iraq", "Ireland", "Israel", "Italy", "Japan", "Jordan", "Kazakhstan", "Kenya",
  "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Lithuania", "Luxembourg",
  "Madagascar", "Malaysia", "Mali", "Malta", "Mauritius", "Mexico", "Moldova", "Mongolia",
  "Montenegro", "Morocco", "Mozambique", "Myanmar", "Nepal", "Netherlands", "New Zealand",
  "Nicaragua", "Nigeria", "North Macedonia", "Norway", "Oman", "Pakistan", "Panama", "Paraguay",
  "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda",
  "Saudi Arabia", "Senegal", "Serbia", "Singapore", "Slovakia", "Slovenia", "South Africa",
  "South Korea", "Spain", "Sri Lanka", "Sudan", "Sweden", "Switzerland", "Syria", "Taiwan",
  "Tajikistan", "Tanzania", "Thailand", "Tunisia", "Turkey", "Turkmenistan", "Uganda",
  "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay",
  "Uzbekistan", "Venezuela", "Vietnam", "Zambia", "Zimbabwe", "Other",
];

export const pageTitle = (topic: string) => `${topic} | ${site.titleSuffix}`;
