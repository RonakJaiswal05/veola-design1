import { validateEnquiry, type EnquiryInput } from "@/lib/enquiry";

/**
 * Enquiry endpoint. Validates and logs the payload server-side.
 * No email is sent yet: Indorama's sales inboxes are still to be confirmed.
 * Accepts JSON (from the client form) or a plain form post (no-JS fallback).
 */
export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");

  let input: EnquiryInput = {};
  try {
    if (isJson) {
      input = (await request.json()) as EnquiryInput;
    } else {
      const form = await request.formData();
      input = Object.fromEntries(form.entries()) as EnquiryInput;
    }
  } catch {
    return Response.json({ ok: false, errors: { form: "The enquiry could not be read." } }, { status: 400 });
  }

  // Invisible spam trap: real visitors never fill this field.
  const trapped = typeof input.website === "string" && input.website.trim() !== "";

  const result = validateEnquiry(input);
  if (!result.ok) {
    if (isJson) return Response.json({ ok: false, errors: result.errors }, { status: 422 });
    return Response.redirect(new URL("/enquire?error=1#enquiry-form", request.url), 303);
  }

  if (!trapped) {
    console.log(
      "[enquiry]",
      JSON.stringify({ receivedAt: new Date().toISOString(), ...result.data }),
    );
  }

  if (isJson) return Response.json({ ok: true, redirect: "/enquire/thank-you" });
  return Response.redirect(new URL("/enquire/thank-you", request.url), 303);
}
