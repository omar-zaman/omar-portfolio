import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Button, ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/link";
import { getContent } from "@/content";

// Temporary page for checking the design foundation and shell. Replace with the homepage.
export const metadata: Metadata = { robots: { index: false } };

// Full class names, so Tailwind can find them.
const colours = [
  { name: "ink", hex: "#151B25", swatch: "bg-ink" },
  { name: "ink-raised", hex: "#1E2633", swatch: "bg-ink-raised" },
  { name: "paper", hex: "#F3F5F8", swatch: "bg-paper" },
  { name: "white", hex: "#FFFFFF", swatch: "bg-white" },
  { name: "text", hex: "#18202C", swatch: "bg-text" },
  { name: "text-muted", hex: "#526072", swatch: "bg-text-muted" },
  { name: "text-inverse", hex: "#EDF1F6", swatch: "bg-text-inverse" },
  {
    name: "text-inverse-muted",
    hex: "#A3AFBF",
    swatch: "bg-text-inverse-muted",
  },
  { name: "blue", hex: "#2A5792", swatch: "bg-blue" },
  { name: "blue-light", hex: "#8DB4E8", swatch: "bg-blue-light" },
  { name: "amber", hex: "#E5A443", swatch: "bg-amber" },
  { name: "amber-dark", hex: "#8A5A0B", swatch: "bg-amber-dark" },
];

// The ids are here so the header links have somewhere to land.
const samples = [
  { id: undefined, tone: "dark", highlight: "text-amber" },
  { id: "work", tone: "light", highlight: "text-amber-dark" },
  { id: "about", tone: "light", highlight: "text-amber-dark" },
  { id: "contact", tone: "dark", highlight: "text-amber" },
] as const;

export default function DesignCheckPage() {
  const { profile } = getContent();

  return samples.map(({ id, tone, highlight }) => (
    <Section key={id ?? "top"} id={id} tone={tone}>
      {id ? <h2>Section: {id}</h2> : <h1>{profile.hero.heading}</h1>}
      <div className="mt-8 md:col-span-7">
        <h2>Heading 2 on {tone}</h2>
        <h3 className="mt-4">Heading 3 on {tone}</h3>
        <h4 className="mt-4">Heading 4 on {tone}</h4>
        <p className="mt-4 max-w-copy">{profile.hero.text}</p>
        <p className="mt-4 max-w-copy text-(--tone-muted)">
          Secondary text. <span className={highlight}>Highlight.</span>{" "}
          <code className="font-mono">src/app/globals.css</code>
        </p>
      </div>
      <div className="mt-8 flex flex-col items-start gap-4 md:col-span-5">
        <ButtonLink href="#work">Primary link</ButtonLink>
        <ButtonLink href="#work" variant="secondary">
          Secondary link
        </ButtonLink>
        <Button>Button</Button>
        <TextLink href={profile.github}>Text link</TextLink>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {colours.map(({ name, hex, swatch }) => (
          <li
            key={name}
            className="overflow-hidden rounded-md border border-(--tone-muted) bg-(--tone-raised)"
          >
            <div className={`h-14 ${swatch}`} />
            <p className="px-3 py-2 font-mono text-sm wrap-anywhere">
              {name}
              <span className="block text-(--tone-muted)">{hex}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  ));
}
