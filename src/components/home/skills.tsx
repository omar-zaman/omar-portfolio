import { Section } from "@/components/layout/section";
import { getContent } from "@/content";

export function Skills() {
  const { heading, groups } = getContent().skills;

  return (
    <Section tone="light" labelledBy="skills-heading">
      <h2 id="skills-heading">{heading}</h2>

      <div className="mt-10 border-b border-text-muted/30">
        {groups.map(({ name, items }) => (
          <div
            key={name}
            className="border-t border-text-muted/30 py-5 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6"
          >
            <h3>{name}</h3>
            <ul className="mt-1 flex flex-wrap gap-x-7 gap-y-1 sm:mt-0.5">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
