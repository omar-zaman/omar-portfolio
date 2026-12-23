import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { getContent } from "@/content";

const { profile } = getContent();

export const metadata: Metadata = {
  title: `Page not found | ${profile.name}`,
  description: "This address does not match any page on this site.",
};

export default function NotFound() {
  return (
    <Section tone="light" labelledBy="not-found-heading">
      <h1 id="not-found-heading">Page not found</h1>
      <p className="mt-4 max-w-copy">
        This address does not match any page on this site. The link may be old,
        or the address may have a typing mistake.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ButtonLink variant="secondary" href="/#work">
          See my work
        </ButtonLink>
      </div>
    </Section>
  );
}
