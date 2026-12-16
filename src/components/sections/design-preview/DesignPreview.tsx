import type { ReactNode } from "react";

import { Reveal } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { ResponsiveGrid } from "@/components/ui/ResponsiveGrid";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { company } from "@/config/company";
import { investmentSectors } from "@/data/investment-sectors";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";

import { brandSwatches, supportSwatches, type Swatch } from "./palette";

/**
 * TEMPORARY — MB-01 design-system verification page.
 * Not the final homepage; delete when HP sections are built.
 */
export function DesignPreview() {
  return (
    <>
      <PreviewBanner />
      <Intro />
      <Palette />
      <Typography />
      <Components />
      <DarkBand />
      <GridDemo />
      <Closing />
    </>
  );
}

function PreviewBanner() {
  return (
    <div data-tone="dark" className="border-b border-line bg-obsidian">
      <Container
        size="wide"
        className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2"
      >
        <p className="text-micro tracking-micro font-medium text-gold uppercase">
          {company.shortName} · Design System Preview
        </p>
        <p className="text-micro tracking-micro text-fg-muted uppercase">
          Temporary · MB-01 · Not for publication
        </p>
      </Container>
    </div>
  );
}

function Intro() {
  return (
    <Section
      tone="light"
      aria-labelledby="intro-title"
      className="pt-[calc(var(--section-y)*1.1)]"
    >
      <Container>
        <ResponsiveGrid cols={12} gap="loose">
          <div className="col-span-4 md:col-span-8 lg:col-span-9">
            <Reveal>
              <SectionLabel index="00">{company.displayName}</SectionLabel>
              <EditorialHeading
                id="intro-title"
                as="h1"
                size="display"
                className="mt-8"
              >
                Capital, held with <em>patience</em> and precision.
              </EditorialHeading>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="text-body-lg text-fg-muted">
                The visual foundation for an institutional investment house:
                restrained, editorial and light-led, with midnight navy for
                weight and antique gold used sparingly.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button href="#palette" arrow>
                  View tokens
                </Button>
                <Button href="#components" variant="outline">
                  Components
                </Button>
              </div>
            </Reveal>
          </div>
        </ResponsiveGrid>
      </Container>
    </Section>
  );
}

function SwatchCard({ swatch }: { swatch: Swatch }) {
  const hairline = swatch.token === "--color-border-dark";
  return (
    <li className="flex min-w-0 flex-col border border-line bg-white">
      <div
        className={cn("relative aspect-[4/3] border-b border-line", swatch.bg)}
      >
        {hairline ? (
          <span
            aria-hidden="true"
            className="absolute inset-6 border border-border-dark"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4 md:p-5">
        <p className="font-serif text-h4 text-fg">{swatch.name}</p>
        <p className="text-small font-medium break-all text-fg tabular-nums">
          {swatch.hex}
        </p>
        <p className="text-small break-all text-fg-muted">
          <code className="font-sans">{swatch.token}</code>
        </p>
        <p className="mt-2 text-small text-fg-muted">{swatch.role}</p>
      </div>
    </li>
  );
}

function Palette() {
  return (
    <Section id="palette" tone="pearl" aria-labelledby="palette-title">
      <Container>
        <SectionHead
          index="01"
          label="Palette"
          id="palette-title"
          title={
            <>
              Midnight navy &amp; <em>antique gold</em>
            </>
          }
        >
          Brand colours are the only colours available in Tailwind; the default
          palette is reset. Semantic tokens (fg, fg-muted, accent, line) re-map
          automatically inside light and dark sections.
        </SectionHead>
        <Reveal stagger className="mt-14">
          <ul
            className="grid grid-cols-2 gap-(--grid-gap) lg:grid-cols-4"
            aria-label="Brand palette"
          >
            {brandSwatches.map((s) => (
              <SwatchCard key={s.token} swatch={s} />
            ))}
          </ul>
        </Reveal>
        <h3 className="mt-16 mb-6 text-micro tracking-micro font-sans font-medium text-accent uppercase">
          Supporting &amp; accessibility tones
        </h3>
        <ul
          className="grid grid-cols-2 gap-(--grid-gap) lg:grid-cols-4"
          aria-label="Supporting tones"
        >
          {supportSwatches.map((s) => (
            <SwatchCard key={s.token} swatch={s} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}

const typeScale = [
  { key: "display", label: "Display", spec: "44 → 84px · Playfair 400 · 1.04" },
  { key: "h1", label: "Heading 1", spec: "38 → 66px · Playfair 400 · 1.06" },
  { key: "h2", label: "Heading 2", spec: "32 → 50px · Playfair 400 · 1.10" },
  { key: "h3", label: "Heading 3", spec: "24 → 32px · Playfair 400 · 1.20" },
  { key: "h4", label: "Heading 4", spec: "20 → 24px · Playfair 400 · 1.30" },
] as const;

function Typography() {
  return (
    <Section tone="light" aria-labelledby="type-title">
      <Container>
        <SectionHead
          index="02"
          label="Typography"
          id="type-title"
          title={
            <>
              An editorial <em>hierarchy</em>
            </>
          }
        >
          Playfair Display for headings and italic emphasis; Inter for body,
          navigation, labels and buttons. All sizes are fluid with clamp().
        </SectionHead>

        <div className="mt-14 border-t border-line">
          {typeScale.map((t) => (
            <div
              key={t.key}
              className="grid grid-cols-1 gap-3 border-b border-line py-8 md:grid-cols-[13rem_1fr] md:gap-10"
            >
              <div>
                <p className="text-micro tracking-micro font-medium text-accent uppercase">
                  {t.label}
                </p>
                <p className="mt-2 text-small text-fg-muted">{t.spec}</p>
              </div>
              <EditorialHeading as="p" size={t.key} className="min-w-0">
                Long-horizon <em>stewardship</em>
              </EditorialHeading>
            </div>
          ))}

          <div className="grid grid-cols-1 gap-3 border-b border-line py-8 md:grid-cols-[13rem_1fr] md:gap-10">
            <div>
              <p className="text-micro tracking-micro font-medium text-accent uppercase">
                Body large
              </p>
              <p className="mt-2 text-small text-fg-muted">
                16 → 18px · Inter · 1.70
              </p>
            </div>
            <p className="max-w-[62ch] text-body-lg text-fg">
              Considered allocation across real assets and private markets,
              guided by discipline rather than momentum.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 border-b border-line py-8 md:grid-cols-[13rem_1fr] md:gap-10">
            <div>
              <p className="text-micro tracking-micro font-medium text-accent uppercase">
                Body
              </p>
              <p className="mt-2 text-small text-fg-muted">
                15 → 16px · Inter · 1.70
              </p>
            </div>
            <p className="max-w-[68ch] text-body text-fg-muted">
              Body copy is set in slate on light surfaces for a calm reading
              tone, and keeps a comfortable measure of roughly 60–70 characters.
              Inline links look{" "}
              <TextLink href="#type-title">like this</TextLink>.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 border-b border-line py-8 md:grid-cols-[13rem_1fr] md:gap-10">
            <div>
              <p className="text-micro tracking-micro font-medium text-accent uppercase">
                Small · Micro
              </p>
              <p className="mt-2 text-small text-fg-muted">
                13 → 14px · 10 → 11px, 0.24em
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-small text-fg-muted">
                Small text for captions, metadata and footnotes.
              </p>
              <SectionLabel>Micro-label · uppercase</SectionLabel>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Components() {
  return (
    <Section id="components" tone="pearl" aria-labelledby="components-title">
      <Container>
        <SectionHead
          index="03"
          label="Components"
          id="components-title"
          title={
            <>
              Quiet, <em>rectangular</em> controls
            </>
          }
        >
          Buttons are rectangular, uppercase and restrained. Every interactive
          element has a visible keyboard focus ring — press Tab to check.
        </SectionHead>

        <ResponsiveGrid cols={2} gap="loose" className="mt-14">
          <Panel title="Buttons">
            <div className="flex flex-wrap items-center gap-4">
              <Button arrow>Primary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="text" arrow>
                Text link
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button disabled>Disabled</Button>
              <Button variant="outline" arrow disabled>
                Disabled
              </Button>
            </div>
          </Panel>

          <Panel title="Section labels">
            <div className="flex flex-col gap-5">
              <SectionLabel>Corporate overview</SectionLabel>
              <SectionLabel index="04">Investment philosophy</SectionLabel>
            </div>
          </Panel>

          <Panel title="Dividers">
            <div className="flex flex-col gap-6">
              <Divider />
              <Divider variant="strong" />
              <Divider variant="accent" />
            </div>
          </Panel>

          <Panel title="Bordered panel" tone="porcelain">
            <p className="text-body text-slate-deep">
              Porcelain panels pair with{" "}
              <strong className="font-medium text-navy">slate-deep</strong> for
              muted text, because standard slate falls just below 4.5:1 on this
              fill.
            </p>
          </Panel>
        </ResponsiveGrid>
      </Container>
    </Section>
  );
}

function Panel({
  title,
  tone = "white",
  children,
}: {
  title: string;
  tone?: "white" | "porcelain";
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "min-w-0 border border-line p-6 md:p-8",
        tone === "porcelain" ? "bg-porcelain" : "bg-white",
      )}
    >
      <h3 className="mb-6 text-micro tracking-micro font-sans font-medium text-accent uppercase">
        {title}
      </h3>
      {children}
    </div>
  );
}

function DarkBand() {
  return (
    <Section tone="navy" aria-labelledby="navy-title">
      <Container>
        <ResponsiveGrid cols={12} gap="loose">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <SectionLabel index="04">Navy section</SectionLabel>
            <EditorialHeading id="navy-title" className="mt-8">
              Strategic depth, <em>measured</em> tone.
            </EditorialHeading>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:pt-16">
            <p className="text-body-lg text-fg-muted">
              On navy and obsidian, body copy moves to the on-dark grey,
              hairlines drop to 10% white, and gold becomes the primary action
              colour.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button arrow>Primary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="text">Text link</Button>
            </div>
          </div>
        </ResponsiveGrid>

        <ResponsiveGrid
          as="ul"
          cols={3}
          gap="none"
          className="mt-20 border-t border-l border-line"
        >
          {["Bordered panel", "Hairline 10% white", "Antique gold accent"].map(
            (label, i) => (
              <li key={label} className="border-r border-b border-line p-8">
                <p className="text-micro tracking-micro font-medium text-accent uppercase tabular-nums">
                  0{i + 1}
                </p>
                <p className="mt-6 font-serif text-h4">{label}</p>
              </li>
            ),
          )}
        </ResponsiveGrid>
      </Container>
    </Section>
  );
}

function GridDemo() {
  return (
    <Section tone="light" aria-labelledby="grid-title">
      <Container>
        <SectionHead
          index="05"
          label="Grid & data"
          id="grid-title"
          title={
            <>
              Nine <em>proposed</em> sectors
            </>
          }
        >
          A 4 / 8 / 12-column grid with fluid gaps. Cards below render the typed
          sector data and reveal in sequence on scroll (disabled under reduced
          motion).
        </SectionHead>

        <div
          aria-hidden="true"
          className="mt-14 grid grid-cols-4 gap-(--grid-gap) md:grid-cols-8 lg:grid-cols-12"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className={cn(
                "h-14 border border-gold/40 bg-gold/10",
                i >= 4 && "hidden md:block",
                i >= 8 && "md:hidden lg:block",
              )}
            />
          ))}
        </div>

        <Reveal
          stagger
          className="mt-10 grid grid-cols-1 border-t border-l border-line md:grid-cols-2 lg:grid-cols-3"
        >
          {investmentSectors.map((sector) => (
            <article
              key={sector.slug}
              className="flex min-h-48 flex-col justify-between border-r border-b border-line p-8"
            >
              <p className="text-micro tracking-micro font-medium text-accent tabular-nums">
                {String(sector.order).padStart(2, "0")}
              </p>
              <h3 className="mt-10 font-serif text-h4 text-fg">
                {sector.name}
              </h3>
            </article>
          ))}
        </Reveal>

        <Divider className="my-16" />

        <SectionLabel>Six proposed services</SectionLabel>
        <ul className="mt-8 grid grid-cols-1 gap-x-(--grid-gap) sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.slug}
              className="flex items-baseline gap-5 border-b border-line py-5"
            >
              <span className="text-micro tracking-micro text-accent tabular-nums">
                {String(s.order).padStart(2, "0")}
              </span>
              <span className="text-body text-fg">{s.name}</span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function Closing() {
  return (
    <Section tone="dark" aria-labelledby="closing-title">
      <Container size="narrow" className="text-center">
        <div className="flex justify-center">
          <SectionLabel>Obsidian section</SectionLabel>
        </div>
        <EditorialHeading id="closing-title" size="h2" className="mt-8">
          Reference, <em>not</em> a page.
        </EditorialHeading>
        <p className="mx-auto mt-6 max-w-[56ch] text-body-lg text-fg-muted">
          Development-only design-system reference. It returns 404 in production
          builds.
        </p>
        <Divider variant="accent" className="mx-auto mt-12" />
      </Container>
    </Section>
  );
}

function SectionHead({
  index,
  label,
  id,
  title,
  children,
}: {
  index: string;
  label: string;
  id: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <ResponsiveGrid cols={12} gap="loose">
      <div className="col-span-4 md:col-span-8 lg:col-span-6">
        <SectionLabel index={index}>{label}</SectionLabel>
        <EditorialHeading id={id} className="mt-8">
          {title}
        </EditorialHeading>
      </div>
      <p className="col-span-4 self-end text-body text-fg-muted md:col-span-6 lg:col-span-5 lg:col-start-8">
        {children}
      </p>
    </ResponsiveGrid>
  );
}
