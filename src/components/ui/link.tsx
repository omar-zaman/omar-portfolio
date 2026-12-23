import NextLink from "next/link";
import type { ComponentPropsWithoutRef } from "react";

export type AnchorProps = ComponentPropsWithoutRef<"a"> & { href: string };

/**
 * An unstyled <a>. Pages on this site also get client-side navigation.
 * Links with a #hash stay native, because next/link scrolls to the section
 * without moving keyboard focus there. So do links to files, such as images.
 */
export function Anchor({ href, ...props }: AnchorProps) {
  return href.startsWith("/") && !/[#.]/.test(href) ? (
    <NextLink href={href} {...props} />
  ) : (
    <a href={href} {...props} />
  );
}

const variants = {
  /** For links in text. The colour and underline come from globals.css. */
  text: "active:text-inherit",
  /** For navigation, where the position already shows that it is a link. */
  nav: "text-inherit no-underline hover:underline active:text-(--tone-link)",
};

type TextLinkProps = AnchorProps & { variant?: keyof typeof variants };

export function TextLink({
  variant = "text",
  className = "",
  ...props
}: TextLinkProps) {
  return (
    <Anchor
      className={`rounded-xs transition-colors duration-200 ease-out ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
