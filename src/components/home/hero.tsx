import { ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/link";
import { getContent } from "@/content";

/** Not a <Section>: it needs tighter spacing so everything fits on one screen. */
export function Hero() {
  const { hero } = getContent().profile;
  const [before, after] = hero.text.split(hero.textLink.label);

  return (
    <section
      aria-labelledby="hero-heading"
      data-tone="dark"
      className="pt-8 pb-12 md:pt-20 md:pb-24"
    >
      <div className="page-container page-grid hero-enter">
        <h1 id="hero-heading" className="lg:col-span-11">
          {hero.heading}
        </h1>
        <p className="mt-5 max-w-copy md:col-span-6 md:mt-14">
          {before}
          <TextLink href={hero.textLink.href}>{hero.textLink.label}</TextLink>
          {after}
        </p>
        <div className="mt-5 md:col-span-6 md:mt-14 lg:col-span-5 lg:col-start-8">
          <p className="font-semibold text-balance">{hero.availability}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <ButtonLink href={hero.primaryAction.href}>
              {hero.primaryAction.label}
            </ButtonLink>
            <ButtonLink variant="secondary" href={hero.secondaryAction.href}>
              {hero.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
