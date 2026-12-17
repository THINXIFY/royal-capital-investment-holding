import { company, companyDescription, legalName } from "@/config/company";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { faqCategories } from "@/data/faq";
import { investmentSectors } from "@/data/investment-sectors";
import { sectorDescriptions, serviceDescriptions } from "@/data/seo";
import { services } from "@/data/services";
import { getCorporateRegister } from "@/lib/corporate-register";

export const dynamic = "force-static";

/** Plain-text summary of the website for AI assistants (llmstxt.org). */
export function GET() {
  const url = (path: string) => new URL(path, site.url).href;
  const link = (name: string, path: string, text: string) =>
    `- [${name}](${url(path)}): ${text}`;
  const text = [
    `# ${legalName}`,
    `> ${companyDescription}`,
    "## Company details",
    [
      ...getCorporateRegister().map((f) => `- ${f.label}: ${f.value}`),
      ...(company.management ?? []).map((m) => `- ${m.title}: ${m.name}`),
      ...(company.contact.email ? [`- Email: ${company.contact.email}`] : []),
    ].join("\n"),
    "## Main pages",
    [
      link("About", routes.about, "who we are and what we do"),
      link("Investment strategy", routes.strategy, "how we invest"),
      link("Team", routes.team, "leadership of the company"),
      link("Partnerships", routes.partners, "ways to work together"),
      link("Corporate information", routes.corporate, "registration details"),
      link("Contact", routes.contact, "enquiries"),
    ].join("\n"),
    "## Investment sectors",
    investmentSectors
      .map((s) =>
        link(s.name, routes.investment(s.slug), sectorDescriptions[s.slug]),
      )
      .join("\n"),
    "## Services",
    services
      .map((s) =>
        link(s.name, routes.service(s.slug), serviceDescriptions[s.slug]),
      )
      .join("\n"),
    "## Questions and answers",
    faqCategories
      .flatMap((c) => c.items)
      .map((i) => `### ${i.q}\n${i.a}`)
      .join("\n\n"),
  ].join("\n\n");
  return new Response(`${text}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
