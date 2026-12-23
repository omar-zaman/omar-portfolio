import { getContent } from "@/content";
import { absoluteUrl } from "./site";

type Project = ReturnType<typeof getContent>["work"]["projects"][number];

const personId = () => absoluteUrl("/#person");

/**
 * The homepage as a ProfilePage about Omar. It has no `worksFor` or `jobTitle`,
 * because he has no current employer.
 */
export function profilePageData() {
  const { profile, portrait, experience, skills } = getContent();

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/"),
    name: profile.meta.homeTitle,
    mainEntity: {
      "@type": "Person",
      "@id": personId(),
      name: profile.name,
      description: profile.headline,
      url: absoluteUrl("/"),
      image: absoluteUrl(portrait.photo),
      email: `mailto:${profile.email}`,
      homeLocation: { "@type": "Place", name: profile.location },
      // Where he studies now. `alumniOf` would say that he has finished.
      affiliation: experience.education.map(({ school }) => ({
        "@type": "CollegeOrUniversity",
        name: school,
      })),
      knowsAbout: skills.groups.flatMap(({ items }) => items),
      knowsLanguage: profile.languages.map(({ name }) => name),
      sameAs: [profile.github, profile.linkedin],
    },
  };
}

/** A project page's project as a CreativeWork. */
export function projectData(project: Project) {
  const { profile } = getContent();
  const url = absoluteUrl(`/work/${project.slug}`);
  const leadImage = project.images.find(({ lead }) => lead);
  const person = {
    "@type": "Person",
    "@id": personId(),
    name: profile.name,
    url: absoluteUrl("/"),
  };

  // JSON.stringify leaves out the fields that are undefined.
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url,
    mainEntityOfPage: url,
    image: leadImage && absoluteUrl(leadImage.src),
    // A company's product has many authors, so there he is one contributor.
    ...(project.employment ? { contributor: person } : { creator: person }),
    creditText: project.credit?.text,
    keywords: project.stack?.items.join(", "),
    sameAs: project.links.map(({ href }) => href),
  };
}
