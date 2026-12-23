import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section tone="light" labelledBy="not-found-heading">
      <h1 id="not-found-heading">Page not found</h1>
      <p className="mt-4 max-w-copy">
        This address does not match any page on this site.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
      </div>
    </Section>
  );
}
