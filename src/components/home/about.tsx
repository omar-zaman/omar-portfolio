import Image from "next/image";
import { Section } from "@/components/layout/section";
import { getContent } from "@/content";

export function About() {
  const { profile, portrait } = getContent();

  return (
    <Section id="about" tone="light" labelledBy="about-heading">
      <div className="self-center md:col-span-7">
        <h2 id="about-heading">{profile.about.heading}</h2>
        <p className="mt-6 max-w-copy">{profile.about.text}</p>
      </div>
      <Image
        src={portrait.photo}
        alt={portrait.alt}
        width={975}
        height={1300}
        sizes="(min-width: 1240px) 390px, (min-width: 768px) 33vw, 320px"
        className="mt-10 h-auto w-full max-w-80 rounded-md border border-text-muted/30 md:col-span-4 md:col-start-9 md:mt-0 md:max-w-none"
      />
    </Section>
  );
}
