import type { MetadataRoute } from "next";
import { getContent } from "@/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getContent().work.projects.map(({ slug }) => `/work/${slug}`);
  return ["/", ...projects, "/resume", "/contact"].map((path) => ({
    url: absoluteUrl(path),
  }));
}
