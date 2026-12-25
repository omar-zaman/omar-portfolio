import { notFound } from "next/navigation";
import { getContent, getProject } from "@/content";
import { shareImage } from "@/lib/share-image";

export const contentType = "image/png";

export function generateStaticParams() {
  return getContent().work.projects.map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return shareImage({ title: project.name, line: project.tagline });
}
