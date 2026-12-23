import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/layout/json-ld";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/link";
import { CaseStudyPart } from "@/components/work/case-study-part";
import { Copy } from "@/components/work/copy";
import { LayerMap } from "@/components/work/layer-map";
import { ProjectFigure } from "@/components/work/project-figure";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/page-metadata";
import { projectData } from "@/lib/structured-data";

export function generateStaticParams() {
  return getContent().work.projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { profile, work } = getContent();
  const project = work.projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const path = `/work/${slug}`;
  return pageMetadata({
    title: `${project.name} | ${profile.name}`,
    // The type shows that this page is about Omar's work, not the product's own site.
    description: `${project.summary} ${project.type}.`,
    path,
    image: {
      url: `${path}/opengraph-image`,
      alt: `${project.name}. ${project.tagline}.`,
    },
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const { projects } = getContent().work;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const leadImage = project.images.find(({ lead }) => lead);
  const imagesFor = (id: string) =>
    project.images.filter(({ section }) => section === id);

  const { employment } = project;
  const facts = [
    // For employed work the credit line already gives the type.
    { label: "Type", text: employment ? undefined : project.type },
    { label: "Role", text: employment?.role },
    { label: "Team", text: employment?.team },
    { label: "Credit", text: project.credit?.text },
    { label: "Stack", text: project.stack?.items.join(", ") },
  ].filter(({ text }) => text);

  const myPart =
    project.myPart.length === 1 ? (
      <p>{project.myPart[0].text}</p>
    ) : (
      <ul className="list-disc space-y-1 pl-5 marker:text-(--tone-muted)">
        {project.myPart.map(({ text }) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    );

  return (
    <article>
      <Section tone="dark" labelledBy="project-heading">
        <h1 id="project-heading">{project.name}</h1>
        <p className="mt-4 max-w-copy text-h3 lg:col-span-9">
          {project.summary}
        </p>
        {employment && (
          <p className="mt-3 max-w-copy text-(--tone-muted)">
            {employment.intro}
          </p>
        )}

        <div
          className={
            employment
              ? "mt-8 md:col-span-6 md:mt-10 lg:col-span-4"
              : "mt-10 md:col-span-7 md:mt-14"
          }
        >
          <dl className="space-y-4">
            {facts.map(({ label, text }) => (
              <div key={label}>
                <dt className="text-(--tone-muted)">{label}</dt>
                <dd className="max-w-copy">{text}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 flex flex-wrap gap-3">
            {project.links.map(({ label, href }) => (
              <li key={href}>
                <ButtonLink href={href}>{label}</ButtonLink>
              </li>
            ))}
          </ul>
        </div>

        {employment && project.myPart.length > 0 && (
          <section
            aria-labelledby="my-part-heading"
            className="mt-10 md:col-span-6 lg:col-span-5"
          >
            <h2 id="my-part-heading" className="text-h3">
              What I did
            </h2>
            <div className="mt-2 max-w-copy">{myPart}</div>
          </section>
        )}

        {project.layers.length > 0 && (
          <section
            aria-labelledby="layer-map-heading"
            className={
              employment
                ? "mt-10 lg:col-span-3"
                : "mt-12 md:col-span-5 md:mt-14 lg:col-span-4 lg:col-start-9"
            }
          >
            <LayerMap worked={project.layers.map(({ name }) => name)} />
          </section>
        )}
      </Section>

      <Section tone="light">
        {leadImage && (
          <ProjectFigure
            image={leadImage}
            sizes="(min-width: 1240px) 1200px, 100vw"
            zoomable
            eager
            className="mb-16 md:mb-24"
          />
        )}
        <div>
          {!employment && project.myPart.length > 0 && (
            <CaseStudyPart
              id="my-part"
              heading="My part"
              images={imagesFor("my-part")}
            >
              {myPart}
            </CaseStudyPart>
          )}

          {project.sections.map(
            ({ id, heading, paragraphs, points, items, diagram }) => (
              <CaseStudyPart
                key={id}
                id={id}
                heading={heading}
                items={items}
                diagram={diagram}
                images={imagesFor(id)}
              >
                {paragraphs?.map((text) => (
                  <p key={text}>
                    <Copy>{text}</Copy>
                  </p>
                ))}
                {points && (
                  <ul className="list-disc space-y-1 pl-5 marker:text-(--tone-muted)">
                    {points.map((text) => (
                      <li key={text}>
                        <Copy>{text}</Copy>
                      </li>
                    ))}
                  </ul>
                )}
              </CaseStudyPart>
            ),
          )}
        </div>
      </Section>

      <Section tone="dark" labelledBy="next-project-heading">
        <h2 id="next-project-heading" className="text-h3">
          Next project
        </h2>
        <p className="mt-2">
          <TextLink
            href={`/work/${next.slug}`}
            className="inline-block py-1 text-h2 font-semibold"
          >
            {next.name}
          </TextLink>
        </p>
        <p className="mt-2 max-w-copy text-(--tone-muted)">{next.summary}</p>
      </Section>

      <JsonLd data={projectData(project)} />
    </article>
  );
}
