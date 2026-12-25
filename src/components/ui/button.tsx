import { Anchor, type AnchorProps } from "./link";

const variants = {
  primary:
    "border-transparent bg-(--tone-button) text-(--tone-button-text) hover:bg-(--tone-button-hover) active:bg-(--tone-button-active)",
  secondary:
    "border-(--tone-link) text-(--tone-link) hover:bg-(--tone-raised) active:bg-(--tone-pressed)",
};

const base =
  "inline-flex min-h-11 items-center justify-center rounded-md border px-5 py-2 font-semibold no-underline transition-colors duration-200 ease-out";

/** A link that looks like a button. Renders a real <a>. */
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: AnchorProps & { variant?: keyof typeof variants }) {
  return (
    <Anchor className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}
