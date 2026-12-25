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
  /** Titles and descriptions for search results and shared links. */
  meta: {
    homeTitle: string;
    homeDescription: string;
    resumeDescription: string;
    contactDescription: string;
  };
  hero: {
    heading: string;
    text: string;
    /** The label must appear once in `text`, where it becomes a link. */
    textLink: Link;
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
  /** The /contact page. It also uses the heading and hours of `contact`. */
  contactPage: { text: string; emailPrompt: string; form: ContactFormCopy };
};

export type ContactFormCopy = {
  fields: {
    name: FieldCopy;
    email: FieldCopy & { invalid: string };
    message: FieldCopy;
  };
  submit: string;
  submitting: string;
  sent: string;
  /** The link label must appear once in `text`, where it becomes the email link. */
  failed: { text: string; linkLabel: string };
};

/** A form field's label and its error messages. */
type FieldCopy = { label: string; missing: string; tooLong: string };

export type Experience = {
  heading: string;
  jobs: {
    company: string;
    companyType: string;
    workplace: string;
    period: string;
    summary: string;
    roles: { title: string; period: string }[];
    /** The product worked on in this job. */
    projectSlug: string;
    /** Résumé bullets for the whole job. Each starts with a verb. */
    resumePoints: string[];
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

/** Steps joined by arrows. */
export type Diagram = {
  caption: string;
  steps: { title: string; text: string }[];
  /** Labels an extra arrow from the last step back to the first. */
  returnLabel?: string;
};

/** Copy can mark code with backticks, for example `req`. */
export type CaseStudySection = {
  id:
    | "problem"
    | "public-pages"
    | "reports"
    | "how-it-works"
    | "hard-part"
    | "testing"
    | "next";
  heading: string;
  paragraphs?: string[];
  /** Short texts, each beside the image that has the same `item` title. */
  items?: { title: string; text: string }[];
  diagram?: Diagram;
};

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  /** The main image of the project. Set on exactly one image per project. */
  lead?: true;
  /** A closer crop of the lead image, for its smaller place on the homepage. */
  homeCrop?: { src: string; width: number; height: number };
  /** The part of the project page that shows it. The lead image needs none. */
  section?: CaseStudySection["id"];
  /** The title of the item in that section that the image sits beside. */
  item?: string;
};

export type Project = {
  slug: string;
  name: string;
  type: string;
  summary: string;
  /** At most about 40 characters, so it fits on one line of the share image. */
  tagline: string;
  /**
   * For team work at a company. The page then opens with this role and
   * Omar's part, so it is clear what was his.
   */
  employment?: { intro: string; role: string; team: string };
  credit: Draft<{ text: string }>;
  myPart: Draft<{ text: string }>[];
  /** Résumé bullets. Left out for work that the résumé lists as a job. */
  resumePoints?: string[];
  layers: Draft<{ name: LayerName }>[];
  /** Left out when Omar chose not to list one. */
  stack?: Draft<{ items: string[] }>;
  links: Link[];
  images: Draft<ProjectImage>[];
  /** In page order. */
  sections: Draft<CaseStudySection>[];
};

export type Work = { heading: string; projects: Project[] };

export type Portrait = {
  /** `bust` and `body` need the file at `model`. See public/models/README.md. */
  mode: "photo" | "bust" | "body";
  photo: string;
  alt: string;
  model: string;
  /** Applied after the model is fitted to the box, so 1 fills it. */
  scale: number;
  /** Right, up and towards the viewer. The box is 2 units high. */
  position: [x: number, y: number, z: number];
  /** In degrees. Use it if the model does not face the viewer. */
  rotationY: number;
  /** Names of animations inside the model, for `body` only. */
  idleClip: string;
  greetClip: string;
};
