"use client";

import { submitContact, type ContactFormState } from "@/app/actions/contact";
import { PlaceholderLabel } from "@/components/placeholder-label";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/data/site";
import { validateContact } from "@/lib/contact";
import { mailtoHref } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Check, Copy, Mail } from "lucide-react";
import { useActionState, useState } from "react";

const initial: ContactFormState = { status: "idle", message: "" };

export function Contact() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const [clientError, setClientError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function onSubmit(formData: FormData) {
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    };
    const error = validateContact(payload);
    if (error) {
      setClientError(error);
      return;
    }
    setClientError(null);
    await action(formData);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's Build Something"
      description="Have a project, opportunity or idea you'd like to discuss? I'd be happy to hear from you."
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="space-y-4">
          <a
            href={mailtoHref(siteConfig.email)}
            className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm"
          >
            <span className="inline-flex items-center gap-2">
              <Mail className="size-4 text-accent" aria-hidden />
              {siteConfig.email}
            </span>
            {siteConfig.emailIsPlaceholder ? <PlaceholderLabel /> : null}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? "Copied" : "Copy email"}
          </button>
          <a
            href={siteConfig.linkedinUrl}
            className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm"
            rel="noreferrer"
          >
            <span className="inline-flex items-center gap-2">
              <LinkedInIcon className="size-4 text-accent" />
              LinkedIn
            </span>
            {siteConfig.linkedinIsPlaceholder ? <PlaceholderLabel /> : null}
          </a>
          <a
            href={siteConfig.githubUrl}
            className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm"
            rel="noreferrer"
          >
            <span className="inline-flex items-center gap-2">
              <GitHubIcon className="size-4 text-accent" />
              GitHub
            </span>
            {siteConfig.githubIsPlaceholder ? <PlaceholderLabel /> : null}
          </a>
        </div>

        <Card className="p-5 sm:p-6">
          <form action={onSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="subject" className="text-sm font-medium">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                required
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-1.5 w-full resize-y rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              />
            </div>
            {clientError ? (
              <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                {clientError}
              </p>
            ) : null}
            {state.status === "error" ? (
              <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                {state.message}
              </p>
            ) : null}
            {state.status === "success" ? (
              <p className="text-sm text-emerald-700 dark:text-emerald-400" role="status">
                {state.message}
              </p>
            ) : null}
            <Button type="submit" disabled={pending}>
              {pending ? "Sending…" : "Send message"}
            </Button>
          </form>
        </Card>
      </div>
    </Section>
  );
}
