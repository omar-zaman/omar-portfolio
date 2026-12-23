import type { ComponentPropsWithoutRef } from "react";
import { Anchor, type AnchorProps } from "./link";

const variants = {
  primary:
    "border-transparent bg-(--tone-button) text-(--tone-button-text) hover:bg-(--tone-button-hover) active:bg-(--tone-button-active)",
  secondary:
    "border-(--tone-link) text-(--tone-link) hover:bg-(--tone-raised) active:bg-(--tone-pressed)",
};

type Variant = { variant?: keyof typeof variants };

const buttonClass = (variant: keyof typeof variants, className: string) =>
  `inline-flex min-h-11 items-center justify-center rounded-md border px-5 py-2 font-semibold no-underline transition-colors duration-200 ease-out ${variants[variant]} ${className}`;

/** For actions on the page. To go somewhere, use ButtonLink. */
export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentPropsWithoutRef<"button"> & Variant) {
  return (
    <button
      type="button"
      className={buttonClass(variant, className)}
      {...props}
    />
  );
}

/** A link that looks like a button. Renders a real <a>. */
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: AnchorProps & Variant) {
  return <Anchor className={buttonClass(variant, className)} {...props} />;
}
