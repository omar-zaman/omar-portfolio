import { cacheLife } from "next/cache";
import { TextLink } from "@/components/ui/link";
import { getContent } from "@/content";

/** Cached, so pages stay static and the year still updates by itself. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function Footer() {
  const { profile } = getContent();

  return (
    <footer
      data-tone="dark"
      className="print:hidden border-t border-(--tone-muted)/40 py-8"
    >
      <div className="page-container flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-(--tone-muted)">
          © <CurrentYear /> {profile.name}
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          <li>
            <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
          </li>
          <li>
            <TextLink href={profile.github}>GitHub</TextLink>
          </li>
          <li>
            <TextLink href={profile.linkedin}>LinkedIn</TextLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}
