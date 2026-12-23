import type { ReactNode } from "react";
import type { Diagram, ProjectImage } from "@/content/types";
import { FlowDiagram } from "./flow-diagram";
import { ProjectFigure } from "./project-figure";

type CaseStudyPartProps = {
  id: string;
  heading: string;
  items?: { title: string; text: string }[];
  diagram?: Diagram;
  images: ProjectImage[];
  children: ReactNode;
};

/** One part of a case study: heading beside text, with visuals at full width below. */
export function CaseStudyPart({
  id,
  heading,
  items = [],
  diagram,
  images,
  children,
}: CaseStudyPartProps) {
  const ownImages = images.filter(({ item }) => !item);
  const paired = ownImages.length > 1;

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="page-grid mt-16 first:mt-0 md:mt-24"
    >
      <h2 id={`${id}-heading`} className="lg:col-span-4">
        {heading}
      </h2>
      <div className="mt-4 max-w-copy space-y-4 lg:col-span-8 lg:col-start-5 lg:mt-1">
        {children}
      </div>
      {items.map(({ title, text }) => {
        const image = images.find(({ item }) => item === title);
        return (
          <div key={title} className="page-grid mt-10 md:mt-14">
            <div className="lg:col-span-4 lg:pr-6">
              <h3>{title}</h3>
              <p className="mt-1 max-w-copy">{text}</p>
            </div>
            {image && (
              <ProjectFigure
                image={image}
                zoomable
                sizes="(min-width: 1240px) 792px, (min-width: 1024px) 66vw, 100vw"
                className="mt-4 lg:col-span-8 lg:mt-1"
              />
            )}
          </div>
        );
      })}
      {diagram && (
        <div className="mt-10">
          <FlowDiagram {...diagram} />
        </div>
      )}
      {ownImages.map((image) => (
        <ProjectFigure
          key={image.src}
          image={image}
          zoomable
          sizes={
            paired
              ? "(min-width: 1240px) 588px, (min-width: 768px) 50vw, 100vw"
              : "(min-width: 1240px) 1200px, 100vw"
          }
          className={`mt-10 ${paired ? "md:col-span-6" : ""}`}
        />
      ))}
    </section>
  );
}
