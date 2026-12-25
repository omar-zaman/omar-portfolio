"use server";

import { getContent } from "@/content";
import {
  fieldNames,
  limits,
  readFields,
  trapName,
  type ContactState,
  type FieldValues,
} from "@/lib/contact-fields";

// The browser's own rule for type="email", but the domain must have a dot.
const emailFormat =
  /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)+$/i;

/** Anyone can call this with any data, so nothing in `formData` is trusted. */
export async function sendMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Bots get the normal answer, so they do not learn that they were noticed.
  if (formData.get(trapName)) return { status: "sent" };

  const values = readFields(formData);
  const message: FieldValues = {
    // On one line, so a name cannot add lines to the subject or the email.
    name: values.name.replace(/[\s\p{Cc}]+/gu, " ").trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  };

  const errors = findErrors(message);
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", values, errors };
  }
  return (await sendEmail(message))
    ? { status: "sent" }
    : { status: "failed", values };
}

function findErrors(message: FieldValues) {
  const { fields } = getContent().profile.contactPage.form;
  const errors: Partial<FieldValues> = {};
  for (const name of fieldNames) {
    if (!message[name]) errors[name] = fields[name].missing;
    else if (message[name].length > limits[name]) {
      errors[name] = fields[name].tooLong;
    }
  }
  if (!errors.email && !emailFormat.test(message.email)) {
    errors.email = fields.email.invalid;
  }
  return errors;
}

/** Logs never include the visitor's details or the key. */
async function sendEmail({ name, email, message }: FieldValues) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set, so nothing was sent.");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio contact form <onboarding@resend.dev>",
        to: getContent().profile.email,
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Contact form: Resend answered with ${response.status}.`);
    }
    return response.ok;
  } catch (error) {
    // Only the name of the error, because its message can contain the key.
    const reason = error instanceof Error ? error.name : "unknown error";
    console.error(`Contact form: Resend could not be reached (${reason}).`);
    return false;
  }
}
