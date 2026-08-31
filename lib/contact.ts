export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactResult = {
  ok: boolean;
  delivered: boolean;
  message: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(payload: ContactPayload): string | null {
  if (payload.name.trim().length < 2) {
    return "Please enter your name.";
  }
  if (!emailPattern.test(payload.email.trim())) {
    return "Please enter a valid email address.";
  }
  if (payload.subject.trim().length < 3) {
    return "Please add a subject.";
  }
  if (payload.message.trim().length < 12) {
    return "Please write a slightly longer message.";
  }
  return null;
}

/**
 * Delivery abstraction.
 * Wire this to Resend, Formspree, EmailJS (server-side), or a Route Handler.
 * Do not put API keys in client components.
 */
export async function sendContactMessage(
  payload: ContactPayload,
): Promise<ContactResult> {
  const error = validateContact(payload);
  if (error) {
    return { ok: false, delivered: false, message: error };
  }

  // Example (Resend):
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({ from, to, subject, text });

  // Example (Formspree): POST process.env.FORMSPREE_ENDPOINT with the payload.

  return {
    ok: true,
    delivered: false,
    message:
      "Form received. Email delivery is not connected yet — add a provider in lib/contact.ts.",
  };
}
