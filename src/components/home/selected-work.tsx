import { Section } from "@/components/layout/section";
import { TextLink } from "@/components/ui/link";
import { ProjectFigure } from "@/components/work/project-figure";
import { getContent } from "@/content";

type Project = ReturnType<typeof getContent>["work"]["projects"][number];

function LeadImage({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  className?: string;
}) {
  const image = project.images.find(({ lead }) => lead);
  return (
    image && (
      <ProjectFigure
        image={{ ...image, ...image.homeCrop }}
        sizes={sizes}
        className={className}
      />
    )
  );
}

function Intro({ project, large }: { project: Project; large?: boolean }) {
  return (
    <>
      <h3 className={large ? "text-h2" : undefined}>{project.name}</h3>
      <p className="mt-2 max-w-copy">{project.summary}</p>
      {/* The credit line says more than the type, so it replaces it. */}
      <p className="mt-2 max-w-copy text-(--tone-muted)">
        {project.credit?.text ?? project.type}
      </p>
    </>
  );
}

/** Omar's part is left out until its facts are confirmed in src/content. */
function Details({ project }: { project: Project }) {
  return (
    <>
      {project.myPart.length > 0 && (
        <>
          <h4>My part</h4>
          {project.myPart.length === 1 ? (
            <p className="mb-5">{project.myPart[0].text}</p>
          ) : (
            <ul className="mt-1 mb-5 list-disc pl-5 marker:text-(--tone-muted)">
              {project.myPart.map(({ text }) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          )}
        </>
      )}
      <h4>Layers</h4>
      <p>{project.layers.map(({ name }) => name).join(", ")}</p>
      <TextLink
        href={`/work/${project.slug}`}
        className="mt-3 inline-block py-2 font-semibold"
      >
        More about {project.name}
      </TextLink>
    </>
  );
}

/** Lead item: full-width image with two columns of text below. */
function LeadProject({ project }: { project: Project }) {
  return (
    <article className="page-grid mt-10">
      <LeadImage project={project} sizes="(min-width: 1240px) 1200px, 100vw" />
      <div className="mt-6 md:col-span-6">
        <Intro project={project} large />
      </div>
      <div className="mt-6 md:col-span-5 md:col-start-8">
        <Details project={project} />
      </div>
    </article>
  );
}

/** Text beside a wide image. */
function SideProject({ project }: { project: Project }) {
  return (
    <article className="page-grid mt-16 items-center md:mt-28">
      <LeadImage
        project={project}
        sizes="(min-width: 1240px) 800px, (min-width: 1024px) 66vw, 100vw"
        className="lg:order-last lg:col-span-8"
      />
      <div className="mt-6 lg:col-span-4 lg:mt-0">
        <Intro project={project} />
        <div className="mt-5">
          <Details project={project} />
        </div>
      </div>
    </article>
  );
}

/** Image above text. The parent sets the width. */
function StackedProject({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  className: string;
}) {
  return (
    <article className={`mt-16 md:mt-28 ${className}`}>
      <LeadImage project={project} sizes={sizes} />
      <div className="mt-6">
        <Intro project={project} />
        <div className="mt-5">
          <Details project={project} />
        </div>
      </div>
    </article>
  );
}

export function SelectedWork() {
  const { heading, projects } = getContent().work;
  const [lead, second, third, fourth] = projects;

  return (
    <Section id="work" tone="light" labelledBy="work-heading">
      <h2 id="work-heading">{heading}</h2>
      <LeadProject project={lead} />
      <SideProject project={second} />
      <StackedProject
        project={third}
        sizes="(min-width: 1240px) 690px, (min-width: 768px) 58vw, 100vw"
        className="md:col-span-7"
      />
      <StackedProject
        project={fourth}
        sizes="(min-width: 1240px) 490px, (min-width: 768px) 42vw, 100vw"
        className="md:col-span-5"
      />
    </Section>
  );
}
