import { ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/link";
import { getContent } from "@/content";
import { homeImage, pageMetadata } from "@/lib/page-metadata";

const { profile } = getContent();

export const metadata = pageMetadata({
  title: `Résumé | ${profile.name}`,
  description: profile.meta.resumeDescription,
  path: "/resume",
  image: homeImage,
});

/** Printed links show their address, because paper cannot be clicked. */
const address = (href: string) =>
  href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * One column of real text with standard headings, so applicant tracking
 * systems can read it. The print styles in globals.css fit it on one A4 page.
 * `npm run resume:pdf` saves that page as the file behind "Download PDF".
 */
export default function ResumePage() {
  const { experience, skills, work } = getContent();
  const employers = experience.jobs.map(({ projectSlug }) => projectSlug);
  // Professional work is listed under Experience, so it is not repeated.
  const projects = work.projects.filter(({ slug }) => !employers.includes(slug));

  return (
    <article className="resume page-container py-12 md:py-16">
      <header>
        <h1>{profile.name}</h1>
        <p className="resume-headline">{profile.headline}</p>
        <p>{profile.location}</p>
        <p>
          <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
          {" | "}
          <TextLink href={profile.github}>{address(profile.github)}</TextLink>
          {" | "}
          <TextLink href={profile.linkedin}>
            {address(profile.linkedin)}
          </TextLink>
        </p>
        <p className="mt-6 print:hidden">
          <ButtonLink href="/resume/Omar-Zaman-Resume.pdf" download>
            Download PDF
          </ButtonLink>
        </p>
      </header>

      <section>
        <h2>Summary</h2>
        <p>{profile.hero.text}</p>
      </section>

      <section>
        <h2>Experience</h2>
        {experience.jobs.map((job) => {
          const product = work.projects.find(
            ({ slug }) => slug === job.projectSlug,
          );
          return (
            <div key={job.company}>
              <h3>
                {job.company}, {job.workplace.toLowerCase()} | {job.period}
              </h3>
              {job.roles.map(({ title, period }) => (
                <p key={title}>
                  <strong>{title}</strong> | {period}
                </p>
              ))}
              <p>
                {job.companyType}. {job.summary}{" "}
                {product?.links.map(({ href }) => (
                  <TextLink key={href} href={href}>
                    {address(href)}
                  </TextLink>
                ))}
              </p>
              <ul>
                {job.resumePoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      <section>
        <h2>Projects</h2>
        {projects.map((project) => (
          <div key={project.slug} className="resume-entry">
            <h3>
              {project.name}
              {project.links.map(({ href }) => (
                <span key={href}>
                  {" | "}
                  <TextLink href={href}>{address(href)}</TextLink>
                </span>
              ))}
            </h3>
            {project.credit && <p>{project.credit.text}</p>}
            {project.resumePoints && (
              <ul>
                {project.resumePoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            {project.stack && <p>Stack: {project.stack.items.join(", ")}</p>}
          </div>
        ))}
      </section>

      <section>
        <h2>Skills</h2>
        {skills.groups.map(({ name, items }) => (
          <p key={name}>
            <strong>{name}:</strong> {items.join(", ")}
          </p>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {experience.education.map(({ degree, school, period, status }) => (
          <div key={degree}>
            <h3>
              {degree} | {period}
            </h3>
            <p>
              {school}. {status}
            </p>
          </div>
        ))}
      </section>

      <section>
        <h2>Hackathon</h2>
        {experience.hackathons.map(({ name, place, role, entry }) => (
          <p key={name}>
            <strong>{name}</strong>, {place} | {role} | {entry}
          </p>
        ))}
      </section>

      <section>
        <h2>Languages</h2>
        <p>
          {profile.languages
            .map(({ name, level }) => `${name} (${level})`)
            .join(", ")}
        </p>
      </section>

      <section>
        <h2>Availability</h2>
        <p>{profile.availability}</p>
      </section>
    </article>
  );
}
