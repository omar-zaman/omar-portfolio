import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/link";
import { getContent } from "@/content";
import { VisitorTime } from "./visitor-time";

export function Contact() {
  const { contact, email, github, linkedin, timeZone } = getContent().profile;

  return (
    <Section id="contact" tone="dark" labelledBy="contact-heading">
      <h2 id="contact-heading">{contact.heading}</h2>
      <p className="mt-4 text-(--tone-muted)">{contact.text}</p>

      {/* Plain text, because text inside a link is hard to select. */}
      <p className="mt-10 text-[clamp(1.25rem,0.5rem+3.6vw,3.25rem)] leading-tight font-semibold tracking-tight wrap-anywhere">
        {email}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-7">
        <ButtonLink href={`mailto:${email}`}>Write an email</ButtonLink>
        <TextLink href={github} className="py-2">
          GitHub
        </TextLink>
        <TextLink href={linkedin} className="py-2">
          LinkedIn
        </TextLink>
      </div>

      <div className="mt-8 md:col-span-5">
        <p>{contact.hoursLine}</p>
        <VisitorTime hour={contact.startHour} timeZone={timeZone} />
      </div>
    </Section>
  );
}
