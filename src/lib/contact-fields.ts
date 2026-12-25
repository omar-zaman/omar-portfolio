/** The largest number of characters in each field of the contact form. */
export const limits = { name: 100, email: 254, message: 5000 };

export type FieldName = keyof typeof limits;
export type FieldValues = Record<FieldName, string>;

export const fieldNames = Object.keys(limits) as FieldName[];

/** A field that only bots fill in. The name means nothing to autofill. */
export const trapName = "extra-details";

export type ContactState =
  | { status: "idle" | "sent" }
  | { status: "failed"; values: FieldValues }
  | {
      status: "invalid";
      values: FieldValues;
      errors: Partial<FieldValues>;
    };

/** The text exactly as typed. Anything that is not text counts as empty. */
export function readFields(formData: FormData): FieldValues {
  const read = (name: FieldName) => {
    const value = formData.get(name);
    // Forms send line breaks as two characters, but maxLength counts one.
    return typeof value === "string" ? value.replace(/\r\n?/g, "\n") : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}
