import Image from "next/image";
import { TextLink } from "@/components/ui/link";
import type { ProjectImage } from "@/content/types";

type ProjectFigureProps = {
  image: ProjectImage;
  sizes: string;
  /** Adds a link to the original file, for reading small text on a phone. */
  zoomable?: boolean;
  eager?: boolean;
  className?: string;
};

/** The whole screenshot at its own proportions, never cropped. */
export function ProjectFigure({
  image,
  sizes,
  zoomable,
  eager,
  className = "",
}: ProjectFigureProps) {
  return (
    <figure className={`relative ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="h-auto w-full rounded-md border border-text-muted/30"
      />
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-6 text-base text-(--tone-muted)">
        {image.caption}
        {zoomable && (
          // Stretched over the figure, so tapping the image works too.
          <TextLink href={image.src} className="after:absolute after:inset-0">
            Open full size
            <span className="sr-only">: {image.caption}</span>
          </TextLink>
        )}
      </figcaption>
    </figure>
  );
}
