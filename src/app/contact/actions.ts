"use server";

import { Resend } from "resend";
import { site } from "@/content/site";

export type ContactValues = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
};

export type ContactState = {
  ok: boolean;
  error?: string;
  // Echoed back on failure so the form can refill what the visitor typed.
  values?: ContactValues;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot: real visitors never see this field, bots tend to fill it in.
  if (formData.get("website")) return { ok: true };

  const get = (key: string) => String(formData.get(key) ?? "").trim();
  const values: ContactValues = {
    firstName: get("firstName"),
    lastName: get("lastName"),
    email: get("email"),
    message: get("message"),
  };
  const fail = (error: string): ContactState => ({ ok: false, error, values });

  if (!values.firstName || !values.lastName || !values.email || !values.message) {
    return fail("Please fill in all required fields.");
  }
  if (!EMAIL_RE.test(values.email) || values.email.length > 254) {
    return fail("Please enter a valid email address.");
  }
  if (values.firstName.length > 100 || values.lastName.length > 100) {
    return fail("Please shorten your name.");
  }
  if (values.message.length > 5000) {
    return fail("Your message is too long. Please keep it under 5,000 characters.");
  }

  const fallback = `Something went wrong sending your message. Please email ${site.email} or call ${site.phone}.`;
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("[contact] Missing RESEND_API_KEY, CONTACT_TO, or CONTACT_FROM");
    return fail(fallback);
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: values.email,
      subject: `New website message from ${values.firstName} ${values.lastName}`.replace(
        /[\r\n]/g,
        " "
      ),
      text: [
        `Name: ${values.firstName} ${values.lastName}`,
        `Email: ${values.email}`,
        "",
        values.message,
      ].join("\n"),
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return fail(fallback);
    }
  } catch (err) {
    console.error("[contact] Send failed:", err);
    return fail(fallback);
  }

  return { ok: true };
}
