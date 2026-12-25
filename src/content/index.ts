import "server-only";
import { experience } from "./experience";
import { portrait } from "./portrait";
import { profile } from "./profile";
import { work } from "./projects";
import { skills } from "./skills";
import type { Ready } from "./types";

export type { LayerName, Ready } from "./types";

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isPending = (value: unknown) =>
  isObject(value) && value.todo !== undefined;

function removePending(value: unknown): unknown {
  if (typeof value === "string" && /\bTODO\b/.test(value)) {
    // Fails the build if a TODO is typed into normal copy by mistake.
    throw new Error(`Use a "todo" field, not TODO inside copy: "${value}"`);
  }
  if (Array.isArray(value)) {
    return value.filter((item) => !isPending(item)).map(removePending);
  }
  if (isObject(value)) {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key, item]) => key !== "todo" && !isPending(item))
        .map(([key, item]) => [key, removePending(item)]),
    );
  }
  return value;
}

const drafts = { profile, experience, skills, work, portrait };

/**
 * The only way pages and components should read content. Anything that still
 * has a `todo` is left out. ESLint blocks imports of the draft files.
 */
export function getContent() {
  return removePending(drafts) as Ready<typeof drafts>;
}

export const getProject = (slug: string) =>
  getContent().work.projects.find((project) => project.slug === slug);
