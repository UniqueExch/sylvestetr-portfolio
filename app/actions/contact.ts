"use server";

import { sendContactMessage, type ContactPayload } from "@/lib/contact";

export type ContactFormState = {
  status: "idle" | "error" | "success";
  message: string;
};

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const payload: ContactPayload = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const result = await sendContactMessage(payload);
  return {
    status: result.ok ? "success" : "error",
    message: result.message,
  };
}
