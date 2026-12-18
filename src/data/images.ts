import type { InvestmentSectorSlug } from "@/data/investment-sectors";
import type { ServiceSlug } from "@/data/services";

/**
 * Homepage image manifest — the single place photography is referenced.
 *
 * Photographs are licensed under the Pexels License (free for commercial
 * use, no attribution required; https://www.pexels.com/license/), graded and
 * cropped by scripts/process-photography.mjs from the sources recorded here
 * (and in scripts/photography.json). Exceptions are marked `supplied`:
 * photographs provided by the client, graded by
 * scripts/process-supplied-photography.mjs (originals in
 * assets/photography/supplied/).
 *
 * Photographs are illustrative: they depict sectors and settings, not
 * company-owned properties, offices, facilities or holdings.
 */
export interface ManagedImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Art direction (for future replacement). */
  direction: string;
  /** True only for generated stand-ins (scripts/generate-placeholders.mjs). */
  placeholder: boolean;
  /** Provenance of a licensed photograph. */
  credit?: { source: string; licence: string };
  /**
   * Focal point (CSS object-position, e.g. "50% 30%") so the subject stays in
   * frame when one photograph fills both portrait and landscape frames.
   */
  position?: string;
}

const PEXELS = "Pexels License";

const photo = (
  path: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  source: string,
): ManagedImage => ({
  src: `/images/${path}.webp`,
  width,
  height,
  alt,
  direction,
  placeholder: false,
  credit: { source, licence: PEXELS },
});

/** Photograph supplied by the client (stored at native size). */
const supplied = (
  /** File under public/images/services/supplied/, or a path ending in a name (e.g. strategy/supplied/x). */
  name: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  position?: string,
): ManagedImage => ({
  src: `/images/${name.includes("/") ? name : `services/supplied/${name}`}.webp`,
  width,
  height,
  alt,
  direction,
  placeholder: false,
  credit: {
    source: "Supplied by the client",
    licence: "Supplied by the client; licence held by the client",
  },
  ...(position ? { position } : {}),
});

/** Client-supplied photographs, defined once and reused by slot. */
const suppliedPhotos = {
  ventureMarketing: supplied(
    "venture-marketing",
    1000,
    667,
    "Woman using a tablet surrounded by social media and online shopping icons",
    "Digital marketing and customer engagement. 3:2; subject on the left.",
    "35% 40%",
  ),
  connectingBusinesses: supplied(
    "connecting-businesses",
    1000,
    667,
    "Business people shaking hands outdoors while colleagues applaud",
    "Connecting businesses: partners meeting in a city plaza. 3:2.",
    "52% 50%",
  ),
  mergersAcquisitions: supplied(
    "mergers-acquisitions",
    667,
    1000,
    "Silhouettes of two business people shaking hands in front of an office window",
    "Agreement between two parties, backlit. Portrait 2:3; keep the handshake in frame.",
    "50% 55%",
  ),
  strategicAdvisory: supplied(
    "strategic-advisory",
    667,
    1000,
    "Colleagues talking by a bright window behind a glass table with charts and a tablet",
    "Advisory discussion with financial charts in the foreground. Portrait 2:3.",
    "50% 30%",
  ),
  financialObjectives: supplied(
    "financial-objectives",
    1000,
    667,
    "Hands holding pens over printed financial charts on a desk",
    "Financial Objectives: reviewing figures. 3:2.",
  ),
  corporateStrategy: supplied(
    "corporate-strategy",
    1000,
    583,
    "Executives talking beside a board sketched with growth and planning icons",
    "Corporate Strategy: leadership discussion in a meeting room. ≈12:7.",
    "80% 50%",
  ),
  acquisitionOpportunities: supplied(
    "acquisition-opportunities",
    1000,
    667,
    "Business people shaking hands behind a desk with charts, a pen and a laptop",
    "Acquisition Opportunities: agreement in the background, analysis in front. 3:2.",
    "45% 50%",
  ),
  marketResearch: supplied(
    "market-research",
    1000,
    750,
    "Two colleagues seen from above working through charts on a laptop, tablet and papers",
    "Market Research: overhead desk with analysis materials. 4:3.",
  ),
  wayOfThinking: supplied(
    "strategy/supplied/way-of-thinking",
    714,
    1000,
    "Three colleagues at a meeting table with printed charts and a tablet",
    "Our way of thinking: people at work in a bright office. ≈5:7.",
    "50% 40%",
  ),
} as const;

const sector = (
  slug: InvestmentSectorSlug,
  alt: string,
  direction: string,
  source: string,
) => photo(`investments/${slug}`, 1200, 1500, alt, direction, source);

const service = (
  slug: ServiceSlug,
  alt: string,
  direction: string,
  source: string,
) => photo(`services/${slug}`, 1400, 1000, alt, direction, source);

export const corporateOverviewImage = photo(
  "home/corporate-overview",
  1200,
  1500,
  "Corner of a contemporary glass and steel office building against a pale sky",
  "Modern European corporate architecture; glass, stone, refined detailing; natural daylight. Portrait 4:5.",
  "https://www.pexels.com/photo/modern-glass-office-building-facade-view-29253479/",
);

/** HP-10 panoramic boardroom. No people, partner names or logos. */
export const strategicPartnershipsImage = photo(
  "home/strategic-partnerships",
  1920,
  1200,
  "Two business people shaking hands beside a window in a bright office",
  "Strategic partnerships: an agreement between partners in natural daylight; no branding. 16:10.",
  "https://www.pexels.com/photo/a-man-and-a-woman-shaking-hands-7643738/",
);

export const sectorImages: Record<InvestmentSectorSlug, ManagedImage> = {
  "real-estate": sector(
    "real-estate",
    "Pale stone office facade with tall glass windows rising against a soft sky",
    "Premium commercial architecture; stone and glass, daylight. Portrait 4:5.",
    "https://www.pexels.com/photo/facade-of-a-modern-office-building-19248667/",
  ),
  "energy-infrastructure": sector(
    "energy-infrastructure",
    "Wind turbines above rows of solar panels on a hillside",
    "Large-scale renewable energy facilities. Portrait 4:5.",
    "https://www.pexels.com/photo/renewable-energy-wind-turbines-and-solar-panels-35741218/",
  ),
  "oil-petroleum": sector(
    "oil-petroleum",
    "Offshore platform and access bridge at sunset over open sea",
    "Offshore oil and gas infrastructure at golden hour. Portrait 4:5.",
    "https://www.pexels.com/photo/offshore-drilling-rig-on-body-of-water-87236/",
  ),
  "precious-metals": photo(
    "investments/metals-mine",
    1200,
    1500,
    "Terraced levels of a large open-pit mine beneath wooded hills",
    "Open-pit mine; no bullion, coins or jewellery (client instruction). Portrait 4:5.",
    "https://www.pexels.com/photo/mining-excavation-on-a-mountain-2892618/",
  ),
  "private-equity": sector(
    "private-equity",
    "Boardroom with a long table, timber ceiling and daylight through blinds",
    "Sophisticated corporate meeting room; no identifiable people or logos. Portrait 4:5.",
    "https://www.pexels.com/photo/modern-conference-room-with-minimalist-design-33827323/",
  ),
  "strategic-opportunities": sector(
    "strategic-opportunities",
    "Historic and modern towers rising above a financial district street",
    "International financial district, upward view. Portrait 4:5.",
    "https://www.pexels.com/photo/iconic-skyscrapers-in-new-york-financial-district-34032673/",
  ),
  "technology-artificial-intelligence": sector(
    "technology-artificial-intelligence",
    "Row of server cabinets with structured cabling in a data centre",
    "Modern data infrastructure; not neon or sci-fi. Portrait 4:5.",
    "https://www.pexels.com/photo/server-racks-on-data-center-5480781/",
  ),
  "healthcare-life-sciences": sector(
    "healthcare-life-sciences",
    "Scientist examining a sample through a microscope in a bright laboratory",
    "Pharmaceutical / life-science research laboratory. Portrait 4:5.",
    "https://www.pexels.com/photo/scientist-working-with-microscope-4031415/",
  ),
  "logistics-transportation": sector(
    "logistics-transportation",
    "Aerial view of a container terminal with gantry cranes beside the sea",
    "International shipping terminal; no prominent carrier branding. Portrait 4:5.",
    "https://www.pexels.com/photo/containers-and-cranes-in-harbor-in-barcelona-25381526/",
  ),
};

export const serviceImages: Record<ServiceSlug, ManagedImage> = {
  "real-estate": service(
    "real-estate",
    "Contemporary residence with glass walls, timber and stone",
    "Contemporary premium property architecture. 7:5.",
    "https://www.pexels.com/photo/modern-luxury-house-with-glass-windows-and-wooden-finish-35361412/",
  ),
  "wealth-management": service(
    "wealth-management",
    "Refined private office with leather chairs and framed artwork",
    "Elegant financial advisory environment. 7:5.",
    "https://www.pexels.com/photo/elegant-modern-office-interior-with-art-36175674/",
  ),
  "asset-management": photo(
    "services/asset-towers",
    1400,
    1000,
    "High-rise office towers in a financial district at twilight",
    "Commercial property at dusk; no screens or trading platforms. 7:5.",
    "https://www.pexels.com/photo/twilight-skyline-of-frankfurt-s-financial-district-31530239/",
  ),
  "venture-marketing": suppliedPhotos.ventureMarketing,
  "mergers-acquisitions": suppliedPhotos.mergersAcquisitions,
  "corporate-strategic-advisory": suppliedPhotos.strategicAdvisory,
};

/* ── MB-05R art-directed compositions ─────────────────────────────────── */

/**
 * HP-01 hero: first frame of the client-supplied film (public/video), shown
 * until it plays and wherever it does not. Abstract and decorative.
 */
export const heroImage: ManagedImage = {
  src: "/images/home/hero-video-poster.jpg",
  width: 1920,
  height: 1080,
  alt: "",
  direction:
    "First frame of hero-1080.mp4. 16:9, dark field on the left for the headline.",
  placeholder: false,
};

/** HP-02 mosaic: vertical facade detail (secondary portrait). */
export const overviewDetailImage = photo(
  "home/overview-detail",
  700,
  1000,
  "Close view of a facade of slender vertical mullions",
  "Architectural detail with strong vertical rhythm; daylight. Portrait 7:10.",
  "https://www.pexels.com/photo/modern-skyscraper-facade-with-vertical-lines-29467541/",
);

/** HP-02 mosaic: interior detail (landscape inset). */
export const overviewInteriorImage = photo(
  "home/overview-interior",
  1200,
  900,
  "Concrete staircase with a curved black metal handrail in warm light",
  "Refined interior detail; concrete, metal, natural light. Landscape 4:3.",
  "https://www.pexels.com/photo/minimalist-interior-concrete-staircase-with-metal-railings-29452545/",
);

/** HP-05 vision column: contemporary architecture in daylight. */
export const visionImage = photo(
  "home/vision-architecture",
  1200,
  900,
  "Pale stone facade with deep-set glass windows in bright daylight",
  "Contemporary European corporate architecture; limestone-toned frame, glass, natural daylight. Landscape 4:3.",
  "https://www.pexels.com/photo/glass-windows-on-modern-building-reflecting-sunlight-7078276/",
);

/** HP-05 mission column: warm corporate interior. */
export const missionImage = photo(
  "home/mission-interior",
  1200,
  820,
  "Corporate lobby with timber slat walls, stone reception counter and warm lighting",
  "Sophisticated corporate interior; warm natural materials (timber, stone, bronze light). Landscape ≈3:2.",
  "https://www.pexels.com/photo/modern-office-interior-with-wooden-panel-design-33898343/",
);

/** HP-09 narrow panel within the values composition. */
export const valuesImage = photo(
  "home/values-panel",
  700,
  1100,
  "Concrete stair hall with a timber handrail lit from a skylight",
  "Museum-quality interior architecture; daylight from above. Portrait 7:11.",
  "https://www.pexels.com/photo/contemporary-concrete-staircase-with-wooden-elements-inside-the-museum-georg-schafer-in-schweinfurt-bavaria-germany-18891773/",
);

/** HP-12 small inset in the enquiry category panel. */
export const enquiryImage = photo(
  "home/enquiry-inset",
  1000,
  560,
  "Row of metal columns catching soft light along a facade",
  "Architectural rhythm, restrained palette. Landscape 16:9.",
  "https://www.pexels.com/photo/modern-architectural-facade-with-symmetrical-design-35877123/",
);

/** HP-07 narrow strips, one per approach stage (index = stage − 1). */
export const approachImages: readonly ManagedImage[] = [
  photo(
    "approach/stage-01",
    600,
    1000,
    "Glass office tower in the evening, partly framed by trees",
    "Looking outward: a tower at dusk. Portrait 3:5.",
    "https://www.pexels.com/photo/glass-skyscraper-in-evening-10514230/",
  ),
  photo(
    "approach/stage-02",
    600,
    1000,
    "Horizontal louvres casting sharp shadows on a building facade",
    "Structure and pattern; strong graphic rhythm. Portrait 3:5.",
    "https://www.pexels.com/photo/close-up-of-a-modern-building-facade-5898345/",
  ),
  photo(
    "approach/stage-03",
    600,
    1000,
    "Grid of office windows at night with one lit floor",
    "Detail and rigour: a precise facade grid. Portrait 3:5.",
    "https://www.pexels.com/photo/modern-office-building-facade-at-night-31379835/",
  ),
  photo(
    "approach/stage-04",
    600,
    1000,
    "Concrete steps and handrail in raking light",
    "Measured steps: stability and progression. Portrait 3:5.",
    "https://www.pexels.com/photo/minimalist-concrete-staircase-with-shadows-39031396/",
  ),
  photo(
    "approach/stage-05",
    600,
    1000,
    "Curved building edge silhouetted against an evening sky",
    "A long horizon: architecture at sunset. Portrait 3:5.",
    "https://www.pexels.com/photo/silhouetted-modern-building-exterior-at-sunset-14965664/",
  ),
];

/**
 * HP-08 region panel photographs, keyed by region code (src/data/home.ts).
 * Illustrative city views only: they indicate no offices, operations or holdings.
 */
const region = (path: string, alt: string, direction: string, source: string) =>
  photo(`regions/${path}`, 800, 560, alt, direction, source);

export const regionImages: Record<1 | 2 | 3 | 4 | 5, ManagedImage> = {
  1: region(
    "europe",
    "Frankfurt's financial district on the horizon beyond autumn parkland",
    "European financial district, wide view. 10:7.",
    "https://www.pexels.com/photo/cityscape-of-frankfurt-in-autumn-19083573/",
  ),
  2: region(
    "north-america",
    "Downtown Toronto towers in warm evening light",
    "North American commercial skyline at dusk. 10:7.",
    "https://www.pexels.com/photo/a-city-skyline-with-buildings-and-trees-in-the-foreground-27365472/",
  ),
  3: region(
    "asia-pacific",
    "Aerial view across Singapore's dense high-rise districts",
    "Asian business district, aerial. 10:7.",
    "https://www.pexels.com/photo/aerial-view-of-city-buildings-in-singapore-11777915/",
  ),
  4: region(
    "middle-east",
    "Palm-lined boulevard leading toward Dubai's modern towers",
    "Modern commercial architecture, Gulf region. 10:7.",
    "https://www.pexels.com/photo/dubai-skyline-view-with-modern-architecture-35253081/",
  ),
  5: region(
    "africa",
    "Nairobi's central business district and expressway in daylight",
    "African urban development and infrastructure. 10:7.",
    "https://www.pexels.com/photo/skyline-view-of-nairobi-cityscape-at-daytime-29069344/",
  ),
};

/* ── MB-06 /about ─────────────────────────────────────────────────────── */

const about = (
  path: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  source: string,
) => photo(`about/${path}`, width, height, alt, direction, source);

/**
 * /about photography. Illustrative architecture and settings only: none of
 * these buildings or rooms are company-owned offices or assets.
 */
export const aboutImages = {
  hero: about(
    "hero",
    2400,
    1350,
    "Curved facade of slender gold and grey louvres against a pale sky",
    "Contemporary European commercial architecture, refined geometry; subject right, open sky left. 16:9.",
    "https://www.pexels.com/photo/white-sky-over-a-building-11739255/",
  ),
  identityTower: about(
    "identity-tower",
    1000,
    1500,
    "White sculptural tower with flowing horizontal bands against a pale sky",
    "Dominant vertical: limestone-toned geometric architecture. 2:3.",
    "https://www.pexels.com/photo/modern-white-curvy-building-in-sunny-weather-4837699/",
  ),
  identityGlass: about(
    "identity-glass",
    800,
    600,
    "Glass facade with projecting cubic volumes reflecting the sky",
    "Architectural detail; glass and geometric forms. 4:3.",
    "https://www.pexels.com/photo/modern-architectural-glass-facade-with-reflections-31375721/",
  ),
  identityInterior: about(
    "identity-interior",
    800,
    1000,
    "Bright lobby with floor-to-ceiling glass, stone panels and a polished floor",
    "Premium corporate interior; natural materials and daylight. 4:5.",
    "https://www.pexels.com/photo/modern-lobby-with-wooden-interior-and-large-windows-32674962/",
  ),
  vision: about(
    "vision",
    1400,
    900,
    "Facade of pale angled panels and ribbon windows in soft daylight",
    "Contemporary European commercial facade. ≈14:9.",
    "https://www.pexels.com/photo/modern-architectural-building-facade-close-up-39665876/",
  ),
  mission: about(
    "mission",
    1400,
    900,
    "Atrium with timber panelling, stone columns and lounge seating",
    "Premium corporate interior with warm natural materials. ≈14:9.",
    "https://www.pexels.com/photo/elegant-modern-office-atrium-interior-design-36684789/",
  ),
  principles: [
    about(
      "principle-01",
      1920,
      1080,
      "Spiral staircase seen from above in black and white",
      "Independent thinking: a singular, considered viewpoint. 16:9.",
      "https://www.pexels.com/photo/abstract-spiral-staircase-in-black-and-white-40002490/",
    ),
    about(
      "principle-02",
      1920,
      1080,
      "Regular grid of windows across an office facade",
      "Disciplined evaluation: order and structure. 16:9.",
      "https://www.pexels.com/photo/modern-glass-facade-of-office-building-32437560/",
    ),
    about(
      "principle-03",
      1920,
      1080,
      "Residential balconies planted with greenery against a blue sky",
      "Responsible development: architecture with planting. 16:9.",
      "https://www.pexels.com/photo/residential-building-with-plant-covered-balconies-13111771/",
    ),
    about(
      "principle-04",
      1920,
      1080,
      "Cable-stayed bridge stretching toward a misty horizon",
      "Long-term perspective: a structure reaching into the distance. 16:9.",
      "https://www.pexels.com/photo/suspension-bridge-at-dusk-6564853/",
    ),
  ],
  governance: [
    about(
      "governance-01",
      640,
      480,
      "Hands signing a document at a wooden desk",
      "Accountability. 4:3.",
      "https://www.pexels.com/photo/businessman-signing-documents-in-office-setting-30268251/",
    ),
    about(
      "governance-02",
      640,
      480,
      "Angular glass facade with layered reflections",
      "Risk awareness: complexity, considered from many angles. 4:3.",
      "https://www.pexels.com/photo/abstract-architectural-glass-reflection-35067198/",
    ),
    about(
      "governance-03",
      640,
      480,
      "Empty conference room with black chairs and frosted glass",
      "Business ethics: professional setting. 4:3.",
      "https://www.pexels.com/photo/table-and-chairs-in-a-conference-room-5869295/",
    ),
    about(
      "governance-04",
      640,
      480,
      "Clear glass curtain wall reflecting a neighbouring tower",
      "Transparency. 4:3.",
      "https://www.pexels.com/photo/reflections-on-modern-glass-architecture-32613903/",
    ),
    about(
      "governance-05",
      640,
      480,
      "Pen resting on a signed contract page",
      "Confidentiality: documents and discretion. 4:3.",
      "https://www.pexels.com/photo/black-pen-placed-on-white-paper-261679/",
    ),
  ],
  perspective: [
    about(
      "perspective-01",
      1000,
      1300,
      "Industrial hall with overhead cranes and steel structure",
      "Industries & assets: authentic industrial environment. 10:13.",
      "https://www.pexels.com/photo/interior-of-factory-10031804/",
    ),
    about(
      "perspective-02",
      1000,
      1300,
      "Close view of a collaborative robotic arm in a laboratory",
      "Innovation & development. 10:13.",
      "https://www.pexels.com/photo/close-up-of-modern-robotic-mechanism-16544054/",
    ),
    about(
      "perspective-03",
      1000,
      1300,
      "Long airport concourse beneath a steel and glass roof",
      "International markets: travel and connection. 10:13.",
      "https://www.pexels.com/photo/modern-airport-terminal-with-geometric-architecture-40963036/",
    ),
    about(
      "perspective-04",
      1000,
      1300,
      "Two colleagues shaking hands in a sunlit office corridor",
      "Strategic relationships: a handshake in daylight. 10:13.",
      "https://www.pexels.com/photo/woman-and-man-shaking-hands-in-a-hallway-13801813/",
    ),
  ],
  closing: about(
    "closing",
    2400,
    800,
    "Arched bridge of steel ribs over still water at dusk",
    "Compact panorama; horizontal architecture at dusk. 3:1.",
    "https://www.pexels.com/photo/modern-architectural-bridge-over-tranquil-water-36505874/",
  ),
} as const;

/* ── MB-07 /investments ───────────────────────────────────────────────── */

const invest = (
  path: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  source: string,
) => photo(`invest/${path}`, width, height, alt, direction, source);

/**
 * /investments photography. Illustrative districts, industries and
 * infrastructure only: nothing pictured is a company holding, asset,
 * office or operation. The sector directory reuses `sectorImages`.
 */
export const investmentsImages = {
  hero: invest(
    "hero",
    2400,
    1350,
    "City of London towers rising above the Thames under an evening sky",
    "Cinematic international commercial district; skyline toward the right. 16:9.",
    "https://www.pexels.com/photo/london-financial-district-skyline-at-dusk-38363596/",
  ),
  mosaicArchitecture: invest(
    "mosaic-architecture",
    1000,
    1500,
    "Glass skyscrapers seen from below against a pale blue sky",
    "Dominant architectural vertical. 2:3.",
    "https://www.pexels.com/photo/skyward-view-of-modern-glass-skyscrapers-30196294/",
  ),
  mosaicIndustry: invest(
    "mosaic-industry",
    800,
    600,
    "Heavy machinery inside a steel works hall",
    "Authentic industrial environment. 4:3.",
    "https://www.pexels.com/photo/industrial-steel-factory-interior-with-machinery-36397942/",
  ),
  mosaicInfrastructure: invest(
    "mosaic-infrastructure",
    800,
    1000,
    "Solar arrays and wind turbines at sunrise, seen from the air",
    "Energy infrastructure, natural light. 4:5.",
    "https://www.pexels.com/photo/aerial-view-of-solar-panels-and-wind-turbines-at-sunrise-35105466/",
  ),
  criteria: [
    invest(
      "criteria-01",
      1200,
      900,
      "Container port with cranes and ships on a misty morning",
      "Commercial fundamentals: trade and economic activity. 4:3.",
      "https://www.pexels.com/photo/an-aerial-shot-of-a-cargo-shipping-port-5468003/",
    ),
    invest(
      "criteria-02",
      1200,
      900,
      "Highway interchange with light trails at night, seen from the air",
      "Long-term potential: infrastructure built to serve for decades. 4:3.",
      "https://www.pexels.com/photo/aerial-view-of-highway-interchange-at-night-31486643/",
    ),
    invest(
      "criteria-03",
      1200,
      900,
      "Two glass towers converging against a cloudy sky",
      "Strategic alignment: converging lines. 4:3.",
      "https://www.pexels.com/photo/low-angle-view-of-a-tall-glass-skyscraper-19778000/",
    ),
    invest(
      "criteria-04",
      1200,
      900,
      "Dark storm clouds gathering above city buildings",
      "Risk considerations: changing conditions. 4:3.",
      "https://www.pexels.com/photo/city-building-under-looming-dark-cloud-formation-3102321/",
    ),
    invest(
      "criteria-05",
      1200,
      900,
      "Concrete frame of a building under construction beside a tower crane",
      "Development opportunities. 4:3.",
      "https://www.pexels.com/photo/high-rise-construction-site-with-tower-crane-34637957/",
    ),
  ],
  international: invest(
    "international",
    2400,
    1100,
    "Shanghai's Lujiazui towers seen across an elevated walkway",
    "Panoramic international financial district. ≈2.2:1.",
    "https://www.pexels.com/photo/skyline-view-of-shanghai-financial-district-37592730/",
  ),
  closing: invest(
    "closing",
    2400,
    800,
    "City towers lit at blue hour above a harbour",
    "Compact dusk panorama. 3:1.",
    "https://www.pexels.com/photo/boston-skyline-at-blue-hour-with-illuminated-buildings-40947556/",
  ),
} as const;

/* ── MB-08 /investments/[slug] ────────────────────────────────────────── */

const sd = (
  slug: InvestmentSectorSlug,
  file: string,
  alt: string,
  source: string,
  hero = false,
) =>
  photo(
    `sectors/${slug}/${file}`,
    hero ? 2400 : 1200,
    hero ? 1350 : 900,
    alt,
    hero
      ? "Sector hero panorama, subject toward the right. 16:9."
      : "Area of interest. 4:3.",
    `https://www.pexels.com/photo/${source}`,
  );

/**
 * Sector detail photography: a hero panorama and four area-of-interest
 * images per sector (the overview reuses `sectorImages`). Illustrative
 * only: nothing pictured is a company holding, asset, facility or operation.
 */
export const sectorDetailImages: Record<
  InvestmentSectorSlug,
  { hero: ManagedImage; focus: readonly ManagedImage[] }
> = {
  "real-estate": {
    hero: sd(
      "real-estate",
      "hero",
      "Glass facades of contemporary office towers rising against the sky",
      "glass-facades-of-neo-futuristic-skyscrapers-19128680/",
      true,
    ),
    focus: [
      sd(
        "real-estate",
        "focus-1",
        "Low sun reflected across the facade of a modern office building",
        "sunlight-reflecting-in-office-building-facade-17881785/",
      ),
      sd(
        "real-estate",
        "focus-2",
        "Contemporary apartment building with dark steel balconies",
        "modern-apartment-building-with-balconies-14137363/",
      ),
      sd(
        "real-estate",
        "focus-3",
        "Aerial view of a residential district with landscaped courtyards",
        "aerial-view-of-urban-residential-complex-30353894/",
      ),
      sd(
        "real-estate",
        "focus-4",
        "Bright loft interior with whitewashed brick walls during renovation",
        "spacious-apartment-in-loft-style-during-renovation-process-6044810/",
      ),
    ],
  },
  "energy-infrastructure": {
    hero: sd(
      "energy-infrastructure",
      "hero",
      "Wind turbines across open countryside beneath an evening sky",
      "scenic-wind-farm-at-sunset-with-wind-turbines-35105888/",
      true,
    ),
    focus: [
      sd(
        "energy-infrastructure",
        "focus-1",
        "Offshore wind turbines silhouetted against the setting sun",
        "stunning-sunset-over-offshore-wind-turbines-38523405/",
      ),
      sd(
        "energy-infrastructure",
        "focus-2",
        "High-voltage equipment and insulators in an electrical substation",
        "gray-and-black-power-transmission-station-236089/",
      ),
      sd(
        "energy-infrastructure",
        "focus-3",
        "Transmission lines and insulators against a dusk sky",
        "high-voltage-power-lines-at-sunset-28912010/",
      ),
      sd(
        "energy-infrastructure",
        "focus-4",
        "Water released through the spillway of a large hydroelectric dam",
        "dam-on-river-itaipu-dam-parana-paraguay-19774993/",
      ),
    ],
  },
  "oil-petroleum": {
    hero: sd(
      "oil-petroleum",
      "hero",
      "Aerial view of a refinery complex under a dramatic sky",
      "aerial-view-of-an-oil-refinery-at-sunset-10407692/",
      true,
    ),
    focus: [
      sd(
        "oil-petroleum",
        "focus-1",
        "Oil pumpjack working in a ploughed field",
        "gray-oil-mine-255552/",
      ),
      sd(
        "oil-petroleum",
        "focus-2",
        "Refinery units illuminated at night, seen from the air",
        "oil-refinery-at-night-10407689/",
      ),
      sd(
        "oil-petroleum",
        "focus-3",
        "Storage tanks beside rail sidings and a freight yard",
        "silos-near-cargo-train-cars-24244233/",
      ),
      sd(
        "oil-petroleum",
        "focus-4",
        "Storage tanks on a wooded shoreline across calm water",
        "industrial-oil-storage-tanks-by-a-tranquil-lake-38601974/",
      ),
    ],
  },
  "precious-metals": {
    hero: sd(
      "precious-metals",
      "hero",
      "Aerial view of terraced benches in an open-pit mine",
      "aerial-view-of-industrial-open-pit-mining-site-36236254/",
      true,
    ),
    focus: [
      sd(
        "precious-metals",
        "custody",
        "Two heavy steel vault doors set in a brick wall",
        "steel-heavy-doors-of-vault-19882101/",
      ),
      sd(
        "precious-metals",
        "markets",
        "Neoclassical building with a row of stone columns under a clear sky",
        "classic-architecture-of-neoclassical-building-32114327/",
      ),
      sd(
        "precious-metals",
        "focus-3",
        "Bucket-wheel excavator working across a vast open-pit mine",
        "strip-mining-excavator-5505961/",
      ),
      sd(
        "precious-metals",
        "industry",
        "Close view of components on a blue electronic circuit board",
        "close-up-of-electronic-circuit-board-with-components-34924858/",
      ),
    ],
  },
  "private-equity": {
    hero: sd(
      "private-equity",
      "hero",
      "Bright office with conference tables and a city view",
      "modern-office-interior-with-city-view-and-conference-setup-35856472/",
      true,
    ),
    focus: [
      sd(
        "private-equity",
        "focus-1",
        "Rows of industrial looms on a factory floor",
        "people-working-in-factory-18293962/",
      ),
      sd(
        "private-equity",
        "focus-2",
        "Open-plan office with workstations and planting",
        "modern-open-office-space-with-workspace-cubicles-36631701/",
      ),
      sd(
        "private-equity",
        "focus-3",
        "Interior of a period building stripped back for renovation",
        "interior-of-a-building-during-renovations-4756490/",
      ),
      sd(
        "private-equity",
        "focus-4",
        "Executives in discussion around a boardroom table",
        "businesspeople-at-conference-in-boardroom-6949494/",
      ),
    ],
  },
  "strategic-opportunities": {
    hero: sd(
      "strategic-opportunities",
      "hero",
      "Panorama of Dubai's skyline under a clear sky",
      "panorama-of-city-skyline-in-dubai-emirates-10549886/",
      true,
    ),
    focus: [
      regionImages[5],
      sd(
        "strategic-opportunities",
        "focus-2",
        "Office lounge with tall windows overlooking city towers",
        "modern-office-with-panoramic-city-skyline-view-35074089/",
      ),
      sd(
        "strategic-opportunities",
        "focus-3",
        "Offshore platform and a tanker on a calm sea",
        "offshore-oil-rig-and-container-ship-at-sea-35624822/",
      ),
      sd(
        "strategic-opportunities",
        "focus-4",
        "Team reviewing charts and documents around a white table, seen from above",
        "overhead-shot-of-people-in-a-meeting-7688330/",
      ),
    ],
  },
  "technology-artificial-intelligence": {
    hero: sd(
      "technology-artificial-intelligence",
      "hero",
      "Aisle between server cabinets in a data centre",
      "server-racks-on-data-center-4508751/",
      true,
    ),
    focus: [
      sd(
        "technology-artificial-intelligence",
        "focus-1",
        "Technology laboratory with workbenches and test equipment",
        "a-laboratory-with-many-desks-and-computers-18471531/",
      ),
      sd(
        "technology-artificial-intelligence",
        "focus-2",
        "Fibre-optic patch cables connected to a network panel",
        "patch-cables-plugged-in-patch-panel-5326748/",
      ),
      sd(
        "technology-artificial-intelligence",
        "focus-3",
        "Developer working across two monitors in a modern office",
        "developer-working-on-code-in-a-modern-office-36706460/",
      ),
      sd(
        "technology-artificial-intelligence",
        "focus-4",
        "Industrial robot arm at work in a manufacturing cell",
        "industrial-robot-arm-in-a-manufacturing-facility-34207359/",
      ),
    ],
  },
  "healthcare-life-sciences": {
    hero: sd(
      "healthcare-life-sciences",
      "hero",
      "Clean laboratory with analytical instruments and workstations",
      "equipment-inside-a-laboratory-9574569/",
      true,
    ),
    focus: [
      sd(
        "healthcare-life-sciences",
        "focus-1",
        "Long, bright corridor in a modern hospital",
        "modern-hospital-corridor-in-ankara-turkiye-29948395/",
      ),
      sd(
        "healthcare-life-sciences",
        "focus-2",
        "Gloved hand using a pipette over a sample tube",
        "close-up-of-a-laboratory-worker-using-a-pipette-and-a-test-tube-8940511/",
      ),
      sd(
        "healthcare-life-sciences",
        "focus-3",
        "Ampoules being filled and sealed on a pharmaceutical line",
        "pharmaceutical-production-line-in-action-37650270/",
      ),
      sd(
        "healthcare-life-sciences",
        "focus-4",
        "MRI scanner in a quiet hospital imaging room",
        "technology-hospital-medicine-indoors-7089017/",
      ),
    ],
  },
  "logistics-transportation": {
    hero: sd(
      "logistics-transportation",
      "hero",
      "Fully loaded container ship crossing open water, seen from above",
      "fully-loaded-cargo-ship-on-a-sea-12530455/",
      true,
    ),
    focus: [
      sd(
        "logistics-transportation",
        "focus-1",
        "Aerial view of trailers lined up at a distribution yard",
        "aerial-photography-of-trucks-parked-2800121/",
      ),
      sd(
        "logistics-transportation",
        "focus-2",
        "Warehouse aisle between tall racks of stored goods",
        "shelves-on-a-warehouse-4483608/",
      ),
      sd(
        "logistics-transportation",
        "focus-3",
        "Freight trucks travelling along a busy highway",
        "trucks-and-cars-on-a-highway-16325212/",
      ),
      investmentsImages.criteria[0]!,
    ],
  },
};

/* ── MB-09 /services ──────────────────────────────────────────────────── */

const sv = (
  path: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  source: string,
) =>
  photo(
    `services/page/${path}`,
    width,
    height,
    alt,
    direction,
    `https://www.pexels.com/photo/${source}`,
  );

/** Former /services "Capital" photograph; still used on the asset management page. */
const connectCapital = sv(
  "connect-capital",
  1200,
  900,
  "Calculator and pen resting on a printed financial report",
  "Capital. 4:3.",
  "financial-analysis-with-calculator-and-report-33175667/",
);

/**
 * /services photography (the directory reuses `serviceImages`). Illustrative
 * interiors and architecture only: none are company offices or property.
 */
export const servicesPageImages = {
  hero: sv(
    "hero",
    2400,
    1350,
    "Bright open office with glass partitions and panoramic windows",
    "Contemporary corporate interior with natural light. 16:9.",
    "stylish-interior-of-modern-office-with-glass-walls-3801167/",
  ),
  expertiseMain: sv(
    "expertise-portrait",
    1000,
    1400,
    "Professional in a grey suit deep in thought over documents at his desk",
    "Dominant: considered professional work. 5:7.",
    "a-man-in-gray-suit-reading-documents-8369219/",
  ),
  expertiseInset: sv(
    "expertise-analysis",
    900,
    700,
    "Colleagues annotating printed charts and figures around a meeting table",
    "Inset: collaborative analysis. 9:7.",
    "top-view-of-people-writing-on-papers-7698796/",
  ),
  connected: {
    capital: suppliedPhotos.financialObjectives,
    assets: sv(
      "connect-assets",
      1200,
      900,
      "Curved glass facade of a contemporary building at dusk",
      "Assets. 4:3.",
      "modern-curved-glass-building-at-dusk-in-copenhagen-34287513/",
    ),
    strategy: sv(
      "connect-strategy",
      1200,
      900,
      "Office corridor with tall windows overlooking a city",
      "Strategy. 4:3.",
      "a-modern-interior-with-a-wall-of-windows-with-the-view-of-the-city-17460303/",
    ),
  },
  stages: [
    sv(
      "stage-01",
      1400,
      1000,
      "Person in a dark shirt reviewing printed papers",
      "Understanding. 7:5.",
      "man-hand-smartphone-dark-7534805/",
    ),
    sv(
      "stage-02",
      1400,
      1000,
      "Magnifying glass resting on printed charts beside pens and glasses",
      "Evaluation. 7:5.",
      "magnifying-glass-on-top-of-document-6801648/",
    ),
    suppliedPhotos.corporateStrategy,
    suppliedPhotos.marketResearch,
    sv(
      "stage-05",
      1400,
      1000,
      "Glass office buildings under a deep blue evening sky",
      "Review. 7:5.",
      "modern-office-buildings-at-dusk-19818119/",
    ),
  ],
  relationships: sv(
    "relationships",
    2400,
    1100,
    "Light lounge with upholstered seating, timber shelving and tall windows",
    "Panoramic corporate interior. ≈2.2:1.",
    "modern-minimalist-lounge-interior-with-large-windows-33944301/",
  ),
  closing: sv(
    "closing",
    2400,
    800,
    "Lit office windows in a building facade at night",
    "Compact evening panorama. 3:1.",
    "night-office-building-exterior-in-london-31379838/",
  ),
} as const;

/* ── MB-10 /services/[slug] ───────────────────────────────────────────── */

const sdv = (path: string, alt: string, source: string, hero = false) =>
  photo(
    `services/detail/${path}`,
    hero ? 2400 : 1200,
    hero ? 1350 : 900,
    alt,
    hero ? "Service hero panorama. 16:9." : "Area of expertise. 4:3.",
    `https://www.pexels.com/photo/${source}`,
  );

const sdx = sectorDetailImages;
const svx = servicesPageImages;

/**
 * Service detail photography: a new hero per service; the overview reuses
 * `serviceImages`; area previews mix new photographs with suitable library
 * images (never repeated within a page). Illustrative only.
 */
export const serviceDetailImages: Record<
  ServiceSlug,
  {
    hero: ManagedImage;
    /** Overview photograph when it should differ from `serviceImages`. */
    overview?: ManagedImage;
    areas: readonly ManagedImage[];
  }
> = {
  "real-estate": {
    hero: sdv(
      "real-estate/hero",
      "Glass and steel facade of a modern business centre",
      "modern-business-center-facade-in-city-in-daytime-7078021/",
      true,
    ),
    areas: [
      sdv(
        "real-estate/focus-1",
        "Hands holding up an architectural floor plan",
        "hand-pointing-at-room-on-house-plan-8469982/",
      ),
      sdx["real-estate"].focus[0]!,
      sdx["real-estate"].focus[1]!,
      investmentsImages.criteria[4]!,
    ],
  },
  "wealth-management": {
    hero: sdv(
      "wealth-management/hero",
      "Leather armchair beside shelves of books in a quiet study",
      "cozy-library-nook-with-leather-armchair-40501976/",
      true,
    ),
    areas: [
      suppliedPhotos.financialObjectives,
      sdv(
        "wealth-management/focus-2",
        "Open notebook and pen on a sunlit desk",
        "minimalist-open-notebook-and-pen-on-sunlit-desk-38041135/",
      ),
      sdx["precious-metals"].focus[1]!,
      aboutImages.principles[3]!,
    ],
  },
  "asset-management": {
    hero: sdv(
      "asset-management/hero",
      "Glass facade and entrance of a modern office building",
      "modern-office-building-with-glass-facade-in-frankfurt-40009147/",
      true,
    ),
    areas: [
      connectCapital,
      sdx["strategic-opportunities"].focus[2]!,
      investmentsImages.criteria[3]!,
      sdx["private-equity"].focus[2]!,
    ],
  },
  "venture-marketing": {
    hero: sdv(
      "venture-marketing/hero",
      "Open-plan office with glass partitions and tall windows",
      "modern-open-space-office-with-large-windows-28715052/",
      true,
    ),
    overview: suppliedPhotos.connectingBusinesses,
    areas: [
      suppliedPhotos.marketResearch,
      sdv(
        "venture-marketing/focus-2",
        "Laptop, notebook and phone on a timber desk in soft sunlight",
        "minimalist-workspace-with-laptop-and-notebook-34147402/",
      ),
      sdx["strategic-opportunities"].focus[1]!,
      svx.connected.strategy,
    ],
  },
  "mergers-acquisitions": {
    hero: sdv(
      "mergers-acquisitions/hero",
      "Empty meeting room with a long timber table and mesh chairs",
      "empty-conference-room-with-a-table-and-chairs-22718136/",
      true,
    ),
    areas: [
      suppliedPhotos.acquisitionOpportunities,
      svx.stages[1]!,
      sdx["private-equity"].focus[3]!,
      sdx["private-equity"].focus[1]!,
    ],
  },
  "corporate-strategic-advisory": {
    hero: sdv(
      "corporate-strategic-advisory/hero",
      "Glass tower rising beside a reflective facade against a blue sky",
      "tower-reflection-on-glass-building-in-frankfurt-39544779/",
      true,
    ),
    areas: [
      suppliedPhotos.corporateStrategy,
      svx.expertiseInset,
      sdx["strategic-opportunities"].focus[3]!,
      sdv(
        "corporate-strategic-advisory/focus-4",
        "Bright open workspace with desks and large indoor plants",
        "spacious-workplace-with-indoor-plants-4412921/",
      ),
    ],
  },
};

/* ── MB-11 /strategy ──────────────────────────────────────────────────── */

const st = (
  path: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  source: string,
) =>
  photo(
    `strategy/${path}`,
    width,
    height,
    alt,
    direction,
    `https://www.pexels.com/photo/${source}`,
  );

/** /strategy photography. Illustrative architecture and infrastructure only. */
export const strategyImages = {
  hero: st(
    "hero",
    2400,
    1350,
    "Glass towers rising toward a bright sky, seen from street level",
    "Dramatic upward perspective of European financial architecture. 16:9.",
    "white-concrete-buildings-442580/",
  ),
  perspective: suppliedPhotos.wayOfThinking,
  perspectiveInset: st(
    "perspective-inset",
    700,
    700,
    "White facade of stepped cubic forms casting soft shadows",
    "Geometric detail. 1:1.",
    "geometric-pattern-of-a-building-12977021/",
  ),
  chapters: {
    identify: st(
      "ch01",
      1100,
      1400,
      "Financial district towers at dusk with lit windows",
      "Chapter 01: financial district. 11:14.",
      "twilight-skyline-of-frankfurt-s-financial-district-31530239/",
    ),
    understand: st(
      "ch02",
      1600,
      1100,
      "Atrium with a glazed roof and suspended light installation, seen from below",
      "Chapter 02: commercial interior. 16:11.",
      "modern-atrium-with-geometric-ceiling-design-38825646/",
    ),
    understandInset: st(
      "ch02-inset",
      700,
      700,
      "Angular concrete interior beneath a faceted skylight",
      "Chapter 02 detail. 1:1.",
      "concrete-building-interior-in-closeup-photo-2081169/",
    ),
    evaluate: st(
      "ch03",
      2400,
      1350,
      "City skyline lit at night across a river",
      "Chapter 03: cinematic full bleed. 16:9.",
      "skyline-of-frankfurt-am-main-at-night-germany-19336060/",
    ),
    align: st(
      "ch04",
      1000,
      1300,
      "Repeating window grid across a tower facade",
      "Chapter 04: dominant architecture. 10:13.",
      "modern-skyscraper-facade-with-geometric-patterns-32335462/",
    ),
    alignInset: st(
      "ch04-inset",
      900,
      700,
      "Long skylit hall between concrete walls with a bridge across",
      "Chapter 04 inset. 9:7.",
      "concrete-building-with-glass-panels-on-ceiling-8474274/",
    ),
    develop: st(
      "ch05",
      2400,
      1100,
      "Sea bridge stretching to the horizon in black and white",
      "Chapter 05: panoramic infrastructure. ≈2.2:1.",
      "hong-kong-zhuhai-macao-bridge-14777648/",
    ),
  },
  closing: st(
    "closing",
    2400,
    800,
    "Glass towers reflecting a warm evening sky",
    "Compact evening panorama. 3:1.",
    "modern-skyscrapers-reflecting-sunset-in-paris-31710869/",
  ),
} as const;

/* ── MB-12 /team ──────────────────────────────────────────────────────── */

const tm = (
  path: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  source: string,
) =>
  photo(
    `team/${path}`,
    width,
    height,
    alt,
    direction,
    `https://www.pexels.com/photo/${source}`,
  );

/**
 * /team photography: the hero only (corporate interior). Team members are
 * never represented by stock portraits; profiles use initials until
 * authorised photographs are supplied. Not company offices.
 */
export const teamImages = {
  hero: tm(
    "hero",
    2400,
    1350,
    "Reception area of a contemporary business office with curved desk and lounge seating",
    "Contemporary corporate interior with depth and warm light. 16:9.",
    "reception-area-of-a-modern-business-office-5511103/",
  ),
} as const;

/* ── MB-13 /partners ──────────────────────────────────────────────────── */

const pt = (
  path: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  source: string,
) =>
  photo(
    `partners/${path}`,
    width,
    height,
    alt,
    direction,
    `https://www.pexels.com/photo/${source}`,
  );

/** /partners photography. Illustrative architecture only; no partners, offices or projects are implied. */
export const partnersImages = {
  hero: pt(
    "hero",
    2400,
    1350,
    "Panorama of a European business district rising beyond the city",
    "Monumental financial architecture, wide. 16:9.",
    "panoramic-view-of-paris-la-defense-skyline-32776112/",
  ),
  chapters: {
    investment: pt(
      "ch01",
      1000,
      1300,
      "Skybridge connecting two buildings, seen from below",
      "Chapter 01: connection between towers. 10:13.",
      "low-angle-shot-of-skybridge-between-two-buildings-10637293/",
    ),
    investmentDetail: pt(
      "ch01-detail",
      700,
      700,
      "Pale concrete staircase in soft sunlight",
      "Chapter 01 detail. 1:1.",
      "minimalist-concrete-staircase-in-sunlight-40535771/",
    ),
    corporate: pt(
      "ch02",
      1600,
      1100,
      "Bright open-plan office with long desks and shelving",
      "Chapter 02: corporate interior. 16:11.",
      "modern-luxury-office-interior-design-with-open-workspace-33342702/",
    ),
    corporateInset: pt(
      "ch02-inset",
      800,
      1000,
      "Shadows falling across concrete stairs and timber steps",
      "Chapter 02 inset. 4:5.",
      "abstract-shadows-on-concrete-stairs-41028767/",
    ),
    international: pt(
      "ch03",
      2400,
      1200,
      "Aerial view of a waterfront city skyline at twilight",
      "Chapter 03: international cityscape. 2:1.",
      "aerial-view-of-singapore-skyline-at-twilight-28539711/",
    ),
    strategic: pt(
      "ch04",
      1000,
      1300,
      "Glazed bridge linking two white office buildings",
      "Chapter 04: dominant architecture. 10:13.",
      "modern-architectural-bridge-between-skyscrapers-29079181/",
    ),
    strategicInset: pt(
      "ch04-inset",
      900,
      700,
      "Cable-stayed bridge over a river at twilight",
      "Chapter 04 inset. 9:7.",
      "modern-cable-stayed-bridge-at-twilight-31264083/",
    ),
  },
  stages: [
    pt(
      "stage-01",
      1600,
      900,
      "Two colleagues meeting in a bright white office corridor",
      "Connect: a first conversation. 16:9.",
      "business-meeting-in-modern-office-hallway-39204852/",
    ),
    pt(
      "stage-02",
      1600,
      900,
      "Woman listening across a table during a business conversation",
      "Understand: listening first. 16:9.",
      "two-people-talking-in-an-office-setting-23496868/",
    ),
    pt(
      "stage-03",
      1600,
      900,
      "White cable-stayed bridge in front of residential towers",
      "Explore. 16:9.",
      "modern-cable-stayed-bridge-with-city-skyline-39019621/",
    ),
    pt(
      "stage-04",
      1600,
      900,
      "City skyline seen across rooftops on a grey day",
      "Collaborate. 16:9.",
      "panoramic-view-of-london-skyline-with-tower-structures-40726543/",
    ),
  ],
  closing: pt(
    "closing",
    2400,
    800,
    "Fan of bridge cables against a warm evening sky",
    "Compact panorama: geometric bridge cables. 3:1.",
    "cable-stayed-bridge-at-sunset-over-river-41439917/",
  ),
} as const;

const cp = (
  path: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  source: string,
) =>
  photo(
    `corporate/${path}`,
    width,
    height,
    alt,
    direction,
    `https://www.pexels.com/photo/${source}`,
  );

/** /corporate photography (MB-14). Illustrative architecture only; not the company's premises. */
export const corporateImages = {
  hero: cp(
    "hero",
    2400,
    1350,
    "Glass and steel facade of a contemporary office building against a pale sky",
    "Corporate architecture under a dark gradient. 16:9.",
    "facade-of-office-building-15175963/",
  ),
  governance: cp(
    "governance",
    1400,
    1600,
    "Quiet lobby with timber-clad columns, stone floor and tall windows",
    "Natural materials, calm corporate interior. 7:8.",
    "modern-lobby-with-wooden-interior-and-large-windows-32674962/",
  ),
} as const;

const ct = (
  path: string,
  width: number,
  height: number,
  alt: string,
  direction: string,
  source: string,
) =>
  photo(
    `contact/${path}`,
    width,
    height,
    alt,
    direction,
    `https://www.pexels.com/photo/${source}`,
  );

/** /contact photography (MB-15). Illustrative architecture only; not the company's premises. */
export const contactImages = {
  hero: ct(
    "hero",
    2400,
    1350,
    "Curved glass office building beneath an evening sky",
    "Contemporary architecture at dusk under a dark gradient. 16:9.",
    "modern-glass-building-at-dusk-40667305/",
  ),
  panel: ct(
    "panel",
    900,
    600,
    "Stone facade with a few warmly lit office windows at dusk",
    "Compact architectural detail for the navy contact panel. 3:2.",
    "light-in-office-building-19954875/",
  ),
} as const;
