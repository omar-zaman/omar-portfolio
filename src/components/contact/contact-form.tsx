"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendMessage } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/link";
import type { ContactFormCopy } from "@/content/types";
import {
  fieldNames,
  limits,
  readFields,
  trapName,
  type ContactState,
} from "@/lib/contact-fields";

/** Without this, a lost connection would replace the page and the typed text. */
async function sendOrFail(
  previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  try {
    return await sendMessage(previous, formData);
  } catch {
    return { status: "failed", values: readFields(formData) };
  }
}

// The server must render the Server Action itself. That is what lets the form
// submit with JavaScript off.
const action = typeof window === "undefined" ? sendMessage : sendOrFail;

const inputs = {
  name: { type: "text", autoComplete: "name" },
  email: { type: "email", autoComplete: "email" },
};

type ContactFormProps = { copy: ContactFormCopy; email: string };

export function ContactForm({ copy, email }: ContactFormProps) {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    action,
    { status: "idle" },
  );
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state.status === "sent") sentRef.current?.focus();
    if (state.status === "invalid") {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [state]);

  if (state.status === "sent") {
    return (
      <p ref={sentRef} role="status" tabIndex={-1} className="text-h3 font-semibold">
        {copy.sent}
      </p>
    );
  }

  const values = "values" in state ? state.values : undefined;
  const errors = state.status === "invalid" ? state.errors : {};
  const [beforeLink, afterLink] = copy.failed.text.split(copy.failed.linkLabel);

  return (
    <form
      ref={formRef}
      action={formAction}
      // The messages under the fields replace the browser's own.
      noValidate
      onSubmit={(event) => {
        if (pending) event.preventDefault();
      }}
      className="space-y-6"
    >
      {fieldNames.map((name) => {
        const error = errors[name];
        const errorId = `${name}-error`;
        const props = {
          id: name,
          name,
          required: true,
          maxLength: limits[name],
          // The form resets to these values after every answer.
          defaultValue: values?.[name],
          // Text typed while sending would be lost in that reset.
          readOnly: pending,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
          className:
            "mt-2 block w-full rounded-md border border-(--tone-muted)/70 bg-(--tone-raised) px-3 py-2 aria-invalid:border-amber",
        };
        return (
          <div key={name}>
            <label htmlFor={name} className="font-semibold">
              {copy.fields[name].label}
            </label>
            {name === "message" ? (
              <textarea rows={7} {...props} />
            ) : (
              <input {...inputs[name]} {...props} />
            )}
            {error && (
              <p id={errorId} className="mt-2 text-amber">
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Hidden from people, keyboards, screen readers and autofill. */}
      <input type="text" name={trapName} hidden tabIndex={-1} autoComplete="off" />

      {/* Removed while sending, so a second failure is announced again. */}
      {state.status === "failed" && !pending && (
        <p role="alert">
          {beforeLink}
          <TextLink href={`mailto:${email}`}>{copy.failed.linkLabel}</TextLink>
          {afterLink}
        </p>
      )}

      {/* Not `disabled`, which would drop keyboard focus. */}
      <Button
        type="submit"
        aria-disabled={pending}
        className="aria-disabled:cursor-default"
      >
        {pending ? copy.submitting : copy.submit}
      </Button>
    </form>
  );
}
