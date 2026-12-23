import { Section } from "@/components/layout/section";
import { TextLink } from "@/components/ui/link";
import { getContent } from "@/content";

export function Experience() {
  const { experience, work } = getContent();

  return (
    <Section tone="light" labelledBy="experience-heading">
      <h2 id="experience-heading" className="lg:col-span-9">
        {experience.heading}
      </h2>

      {experience.jobs.map((job) => (
        <article key={job.company} className="mt-10">
          <div className="md:flex md:items-baseline md:justify-between md:gap-8">
            <h3>{job.company}</h3>
            <p className="text-(--tone-muted)">{job.period}</p>
          </div>
          <p className="mt-1">
            {job.companyType}, {job.workplace.toLowerCase()}. {job.summary}
          </p>

          {/* One bar, two stages, oldest first. The second lasted about twice as long. */}
          <ol className="mt-8 md:grid md:grid-cols-[1fr_2fr]">
            {job.roles.toReversed().map(({ title, period }, i) => (
              <li
                key={title}
                className={`border-l-8 pb-8 pl-5 last:pb-0 md:border-t-8 md:border-l-0 md:pt-5 md:pr-6 md:pb-0 md:pl-0 ${
                  i === 0 ? "border-blue-light" : "border-blue"
                }`}
              >
                <h4 className="text-h3">{title}</h4>
                <p className="text-(--tone-muted) first-letter:uppercase">
                  {period}
                </p>
              </li>
            ))}
          </ol>
        </article>
      ))}

      {experience.education.map(({ degree, school, period, status }) => (
        <article key={degree} className="mt-14 md:col-span-7 md:mt-20">
          <h3>{degree}</h3>
          <p className="mt-2">{school}</p>
          <p className="text-(--tone-muted)">{period}</p>
          <p className="text-(--tone-muted)">{status}</p>
        </article>
      ))}

      {experience.hackathons.map(({ name, place, role, entry, projectSlug }) => {
        const project = work.projects.find(({ slug }) => slug === projectSlug);
        return (
          <article key={name} className="mt-10 md:col-span-5 md:mt-20">
            <h3>{name}</h3>
            <p className="mt-2">
              {role}, {place}
            </p>
            <p className="text-(--tone-muted)">{entry}</p>
            {project && (
              <TextLink
                href={`/work/${project.slug}`}
                className="inline-block py-2"
              >
                More about {project.name}
              </TextLink>
            )}
          </article>
        );
      })}
    </Section>
  );
}
