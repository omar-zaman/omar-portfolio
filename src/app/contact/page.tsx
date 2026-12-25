import { ContactForm } from "@/components/contact/contact-form";
import { VisitorTime } from "@/components/home/visitor-time";
import { Section } from "@/components/layout/section";
import { TextLink } from "@/components/ui/link";
import { getContent } from "@/content";
import { homeImage, pageMetadata } from "@/lib/page-metadata";

const { profile } = getContent();

export const metadata = pageMetadata({
  title: `Contact | ${profile.name}`,
  description: profile.meta.contactDescription,
  path: "/contact",
  image: homeImage,
});

export default function ContactPage() {
  const { contact, contactPage, email, hero, timeZone } = profile;

  return (
    <Section tone="dark" labelledBy="contact-page-heading">
      <div className="md:col-span-6">
        <h1 id="contact-page-heading">{contact.heading}</h1>
        <p className="mt-6 max-w-copy">{contactPage.text}</p>
        <p className="mt-8 font-semibold text-balance">{hero.availability}</p>
        <div className="mt-4">
          <p>{contact.hoursLine}</p>
          <VisitorTime hour={contact.startHour} timeZone={timeZone} />
        </div>
        <p className="mt-8 wrap-anywhere">
          {contactPage.emailPrompt}{" "}
          <TextLink href={`mailto:${email}`}>{email}</TextLink>
        </p>
      </div>

      <div className="mt-12 md:col-span-6 md:mt-2 lg:col-span-5 lg:col-start-8">
        <ContactForm copy={contactPage.form} email={email} />
      </div>
    </Section>
  );
}
