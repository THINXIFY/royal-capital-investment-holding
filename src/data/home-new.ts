import { routes } from "@/config/navigation";
import {
  aboutImages,
  contactImages,
  corporateImages,
  investmentsImages,
  partnersImages,
  servicesPageImages,
  strategyImages,
  type ManagedImage,
} from "@/data/images";

/**
 * Content for the proposed homepage at /home-new (awaiting client approval).
 * The live homepage (/) and its data are untouched.
 *
 * Photography reuses licensed photographs already in the image manifest;
 * each is used once on this page. Alt text is restated here to describe the
 * picture itself. None of these photographs shows the company's own office.
 */

const img = (base: ManagedImage, alt: string, position?: string) => ({
  ...base,
  alt,
  ...(position ? { position } : {}),
});

/** Photograph supplied by the client, graded by scripts/process-supplied-photography.mjs. */
const supplied = (
  name: string,
  width: number,
  height: number,
  alt: string,
  position?: string,
): ManagedImage => ({
  src: `/images/home-new/${name}.webp`,
  width,
  height,
  alt,
  direction: "Supplied by the client for the proposed homepage (Our Story).",
  placeholder: false,
  credit: {
    source: "Supplied by the client",
    licence: "Supplied by the client; licence held by the client",
  },
  ...(position ? { position } : {}),
});

export const homeNewIds = {
  hero: "home-hero",
  story: "hn-story",
  defines: "hn-defines",
  purpose: "hn-purpose",
  difference: "hn-difference",
  future: "hn-future",
  explore: "hn-explore",
  connect: "hn-connect",
} as const;

export const homeNewHero = {
  label: "Swiss Investment Holding Company",
  title: ["A Clear Vision.", "A Long-Term Perspective."] as const,
  description:
    "Royal Capital Investment Holding AG brings together investment perspectives, strategic thinking and a long-term approach to business opportunities across international markets.",
  primary: { label: "Discover Royal Capital", href: routes.about },
  secondary: { label: "Explore Our Expertise", href: routes.investments },
  facts: [
    { label: "Seat", value: "Zug, Switzerland" },
    { label: "Outlook", value: "International" },
    { label: "Approach", value: "Long-term" },
  ],
} as const;

export const homeNewStory = {
  label: "Our Story",
  title: ["Rooted in Switzerland.", "Focused on Tomorrow."] as const,
  body: [
    "Based in Zug, Switzerland, Royal Capital Investment Holding AG embraces a long-term perspective on investment and corporate development. Our approach combines considered decision-making, international perspectives and a commitment to professional relationships.",
    "We believe meaningful opportunities begin with understanding, clear objectives and a shared vision for the future.",
  ],
  cta: { label: "Discover our company", href: routes.about },
  place: "Zug · Switzerland",
  /** Geographic coordinates of Zug, set vertically beside the photograph. */
  coordinates: "47.17° N · 8.52° E",
  image: supplied(
    "our-story-large",
    1500,
    1000,
    "Business professionals standing in front of a modern glass and timber office building",
    "52% 62%",
  ),
  detail: supplied(
    "our-story-small",
    400,
    500,
    "Swiss flag above the Grossmünster tower in Zürich, overlooking the lake",
  ),
} as const;

export const homeNewDefines = {
  label: "What Defines Us",
  aside: "Three principles, one perspective.",
  title: ["Perspective.", "Discipline.", "Purpose."] as const,
  pillars: [
    {
      number: "01",
      title: "Strategic Perspective",
      body: "Understanding markets, businesses and emerging opportunities from a broader perspective.",
    },
    {
      number: "02",
      title: "Disciplined Thinking",
      body: "Approaching opportunities through considered evaluation, research and clear objectives.",
    },
    {
      number: "03",
      title: "Long-Term Relationships",
      body: "Focusing on professional collaboration, mutual understanding and lasting business relationships.",
    },
  ],
} as const;

export const homeNewPurpose = {
  label: "Vision & Mission",
  title: ["Guided by a", "Greater Purpose."] as const,
  vision: {
    label: "Our Vision",
    body: "To pursue long-term value through a thoughtful investment perspective, strategic collaboration and an international outlook.",
    image: img(
      aboutImages.vision,
      "Diagonal rhythm of glass and metal panels on a modern façade",
      "40% 50%",
    ),
  },
  mission: {
    label: "Our Mission",
    body: "To approach business and investment opportunities with discipline, integrity and a clear understanding of long-term objectives.",
    /** The three qualities named in the mission statement. */
    principles: ["Discipline", "Integrity", "Clarity"],
    image: img(
      corporateImages.hero,
      "Dark glass office building photographed from below against a pale sky",
      "50% 40%",
    ),
  },
} as const;

export const homeNewDifference = {
  label: "Our Difference",
  title: ["A Considered Approach.", "A Broader Perspective."] as const,
  intro:
    "Four principles shape how we look at every opportunity. Scroll, swipe or use the chapter controls.",
  chapters: [
    {
      number: "01",
      name: "Long-Term Thinking",
      kicker: "Our Difference",
      theme: "navy",
      body: "Looking beyond immediate opportunities to consider sustainable business objectives.",
      image: img(
        aboutImages.principles[3],
        "Cable-stayed bridge stretching across calm water towards the horizon",
        "35% 50%",
      ),
    },
    {
      number: "02",
      name: "Diversified Perspectives",
      kicker: "Our Difference",
      theme: "dark",
      body: "Examining opportunities across industries, markets and asset classes.",
      image: img(
        partnersImages.chapters.international,
        "Aerial view of a city waterfront at dusk, lit by many districts",
      ),
    },
    {
      number: "03",
      name: "Professional Integrity",
      kicker: "Our Difference",
      theme: "navy",
      body: "Placing transparency, accountability and responsible conduct at the centre of business relationships.",
      image: img(
        aboutImages.principles[1],
        "Regular grid of windows on a glass office façade",
      ),
    },
    {
      number: "04",
      name: "International Outlook",
      kicker: "Our Difference",
      theme: "dark",
      body: "Considering opportunities within the wider context of global markets and economic developments.",
      image: img(
        investmentsImages.hero,
        "Financial district skyline seen across a river under a cloudy sky",
        "50% 55%",
      ),
    },
  ],
} as const;

export const homeNewFuture = {
  label: "Built for the Long Term",
  title: ["The Future Begins", "with Perspective."] as const,
  description:
    "We believe lasting value begins with thoughtful decisions, a clear direction and a long-term vision.",
  image: img(
    strategyImages.chapters.evaluate,
    "City skyline at night, its towers reflected in a river",
    "50% 60%",
  ),
} as const;

export const homeNewExplore = {
  label: "Explore",
  intro:
    "An introduction to our areas of investment interest, our services and the principles behind our work.",
  title: ["Discover", "What We Do."] as const,
  panels: [
    {
      title: "Investment Sectors",
      body: "Explore our areas of investment interest across diverse industries.",
      href: routes.investments,
      image: img(
        partnersImages.hero,
        "Panorama of a European capital with a business district on the horizon",
      ),
    },
    {
      title: "Our Services",
      body: "Discover our approach to investment and corporate services.",
      href: routes.services,
      image: img(
        servicesPageImages.hero,
        "Bright, open office floor with floor-to-ceiling windows",
      ),
    },
    {
      title: "Investment Strategy",
      body: "Understand the principles that guide our investment perspective.",
      href: routes.strategy,
      image: img(
        strategyImages.hero,
        "Glass towers photographed from street level, rising towards the sun",
        "50% 40%",
      ),
    },
  ],
} as const;

export const homeNewConnect = {
  label: "Let’s Connect",
  /** Decorative background (also the Contact page hero). */
  image: img(contactImages.hero, "", "50% 45%"),
  title: ["Meaningful Opportunities", "Begin with a Conversation."] as const,
  description:
    "Connect with Royal Capital Investment Holding AG to discuss business opportunities, corporate enquiries and prospective collaborations.",
  primary: { label: "Contact Us", href: routes.contact },
  secondary: { label: "Corporate Information", href: routes.corporate },
} as const;
