/**
 * /strategy content (MB-11). Investment principles and perspectives only:
 * no results, transactions, holdings or guaranteed outcomes.
 */
export const strategySectionIds = {
  hero: "strategy-hero",
  perspective: "strategic-perspective",
  journey: "investment-journey",
  closing: "strategy-closing",
} as const;

export const strategyHero = {
  label: "Our investment strategy",
  title: ["How we", "invest."] as const,
  description:
    "A disciplined approach to identifying opportunities, understanding markets and building long-term value.",
} as const;

export const strategicPerspective = {
  label: "Our way of thinking",
  title: ["Perspective before action.", "Purpose before progress."] as const,
  paragraphs: [
    "Every opportunity begins with understanding. We assess market conditions, business fundamentals and long-term potential before we take the next step.",
    "Our strategy combines independent thinking, careful evaluation and a disciplined approach to investment.",
  ],
  principles: [
    { number: "01", title: "Independent Thinking" },
    { number: "02", title: "Disciplined Evaluation" },
    { number: "03", title: "Long-Term Perspective" },
  ],
} as const;

export type ChapterTheme = "navy" | "pearl" | "dark" | "porcelain";

export const investmentJourney = {
  label: "Our strategic approach",
  title: ["From opportunity", "to perspective."] as const,
  navLabel: "The investment journey",
  chapters: [
    {
      number: "01",
      name: "Identify",
      theme: "navy" as ChapterTheme,
      title: ["Recognising", "potential."] as const,
      body: "We look across industries and markets to identify opportunities shaped by changing business needs and long-term potential.",
      points: [
        "Market Opportunities",
        "Emerging Industries",
        "Commercial Potential",
      ],
    },
    {
      number: "02",
      name: "Understand",
      theme: "pearl" as ChapterTheme,
      title: ["Looking beneath", "the surface."] as const,
      body: "We study the business, its market and its commercial fundamentals to see an opportunity clearly.",
      points: [
        "Business Fundamentals",
        "Market Conditions",
        "Commercial Context",
      ],
    },
    {
      number: "03",
      name: "Evaluate",
      theme: "dark" as ChapterTheme,
      title: ["Clarity before", "decisions."] as const,
      body: "We weigh the potential, challenges and risks of each opportunity before any decision.",
      points: [
        "Risk Considerations",
        "Long-Term Potential",
        "Strategic Relevance",
      ],
    },
    {
      number: "04",
      name: "Align",
      theme: "porcelain" as ChapterTheme,
      title: ["Connecting capital", "with purpose."] as const,
      body: "We commit to opportunities that fit our corporate purpose, objectives and long-term priorities.",
      points: [
        "Strategic Alignment",
        "Capital Considerations",
        "Business Objectives",
      ],
    },
    {
      number: "05",
      name: "Develop",
      theme: "navy" as ChapterTheme,
      title: ["Thinking beyond", "today."] as const,
      body: "We take a long-term view of how businesses, industries and markets develop over time.",
      points: [
        "Responsible Development",
        "Evolving Opportunities",
        "Long-Term Value",
      ],
    },
  ],
} as const;

export const strategyClosing = {
  label: "A long-term perspective",
  title: ["Looking further.", "Thinking forward."] as const,
  description:
    "Explore our investment sectors and the principles that guide our business.",
} as const;
