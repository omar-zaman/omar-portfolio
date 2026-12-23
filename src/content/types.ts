/**
 * How missing facts work
 *
 * Any object can be written as a `Draft`. If it has a `todo`, a fact is still
 * missing, and the whole object is hidden from the site. To publish it, fill in
 * its fields and delete the `todo`.
 */
type Pending = { todo: string };

export type Draft<T extends object> =
  | (T & { todo?: undefined })
  | (Partial<T> & Pending);

type MaybeMissing<T> = [Extract<T, Pending>] extends [never] ? never : undefined;

/** `T` after unfinished objects are removed. This is what pages receive. */
export type Ready<T> = T extends Pending
  ? never
  : T extends readonly unknown[]
    ? { [K in keyof T]: Ready<T[K]> }
    : T extends object
      ? {
          [K in keyof T as K extends "todo" ? never : K]:
            | Ready<T[K]>
            | MaybeMissing<T[K]>;
        }
      : T;

export type LayerName = "Interface" | "Logic" | "API" | "Database";

export type Link = { label: string; href: string };

export type Profile = {
  name: string;
  location: string;
  timeZone: string;
  headline: string;
  email: string;
  github: string;
  linkedin: string;
  availability: string;
  languages: { name: string; level: string }[];
  hero: {
    heading: string;
    text: string;
    primaryAction: Link;
    secondaryAction: Link;
    availability: string;
  };
  about: { heading: string; text: string };
  contact: {
    heading: string;
    text: string;
    hoursLine: string;
    /** 24-hour start time in `timeZone`, used to convert for the visitor. */
    startHour: number;
  };
};

export type Experience = {
  heading: string;
  jobs: {
    company: string;
    companyType: string;
    workplace: string;
    period: string;
    summary: string;
    roles: { title: string; period: string }[];
  }[];
  education: {
    degree: string;
    school: string;
    period: string;
    status: string;
  }[];
  hackathons: {
    name: string;
    place: string;
    role: string;
    entry: string;
    projectSlug: string;
  }[];
};

export type Skills = {
  heading: string;
  groups: { name: LayerName | "Across every layer"; items: string[] }[];
  /** Copy for the "One screen, four layers" section. */
  layers: {
    heading: string;
    text: string;
    items: { name: LayerName; text: string }[];
  };
};

export type CaseStudySection = {
  id: "problem" | "how-it-works" | "hard-part" | "result" | "next";
  heading: string;
  paragraphs?: string[];
  points?: string[];
};

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  /** The main image of the project. Set on exactly one image per project. */
  lead?: true;
};

export type Project = {
  slug: string;
  name: string;
  type: string;
  summary: string;
  credit: Draft<{ text: string }>;
  myPart: Draft<{ text: string }>[];
  layers: Draft<{ name: LayerName }>[];
  /** Left out when Omar chose not to list one. */
  stack?: Draft<{ items: string[] }>;
  links: Link[];
  images: Draft<ProjectImage>[];
  /** In page order: problem, how it works, hard part, result, next. */
  sections: Draft<CaseStudySection>[];
};

export type Work = { heading: string; projects: Project[] };

export type Portrait = {
  mode: "photo" | "bust" | "body";
  photo: string;
  alt: string;
  model: string;
  scale: number;
  position: [number, number, number];
  rotationY: number;
  idleClip: string;
  greetClip: string;
};
