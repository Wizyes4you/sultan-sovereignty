import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { ArrowLeft, Check, Mail, MapPin } from "lucide-react";
import { SultanBackdrop } from "@/components/SultanBackdrop";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { COVENANT } from "@/lib/covenant";
import { useLocale } from "@/lib/locale-context";

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل ودعم المجتمع — سلطان" },
      {
        name: "description",
        content: "تواصل مع فريق سلطان للدعم أو الملاحظات أو التواصل المجتمعي.",
      },
      { property: "og:title", content: "تواصل ودعم المجتمع — سلطان" },
      {
        property: "og:description",
        content: "تواصل مع فريق سلطان للدعم أو الملاحظات أو التواصل المجتمعي.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: "https://sultan-sovereignty.vercel.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://sultan-sovereignty.vercel.app/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { locale, dir, copy } = useLocale();
  const c = copy.contact;

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(1, c.form.errors.nameRequired).max(100, c.form.errors.nameMax),
        email: z.string().trim().email(c.form.errors.emailInvalid).max(255, c.form.errors.emailMax),
        subject: z
          .string()
          .trim()
          .min(1, c.form.errors.subjectRequired)
          .max(200, c.form.errors.subjectMax),
        message: z
          .string()
          .trim()
          .min(1, c.form.errors.messageRequired)
          .max(2000, c.form.errors.messageMax),
      }),
    [c],
  );

  const [form, setForm] = useState<ContactForm>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = () => {
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactForm, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactForm;
        fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    // Simulate send — replace with real backend integration when ready
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setSubmitted(true);
  };

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const inputClass =
    "border-amber-500/20 bg-white/5 text-white placeholder:text-white/30 focus-visible:ring-amber-500/40";

  return (
    <main
      dir={dir}
      lang={locale}
      className="sultan-bg relative min-h-screen overflow-hidden text-white"
    >
      <SultanBackdrop />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col gap-8 px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 transition-colors hover:text-white"
          >
            {COVENANT.lockedTerms.brand}
          </Link>
          <LanguageSwitcher />
        </div>

        <div className="text-center">
          <p className="mb-2 text-xs text-amber-200/70">{c.eyebrow}</p>
          <h1 className="sultan-gold-text text-4xl font-bold sm:text-5xl">{c.title}</h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/70">{c.body}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sultan-glass rounded-2xl p-5 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
              <Mail aria-hidden className="h-5 w-5" />
            </div>
            <p className="text-xs text-amber-200/70">{c.githubLabel}</p>
            <a
              href="https://github.com/Wizyes4you/sultan-sovereignty"
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="mt-1 block text-sm font-medium text-white underline-offset-4 hover:underline"
            >
              Wizyes4you/sultan-sovereignty
            </a>
          </div>
          <div className="sultan-glass rounded-2xl p-5 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
              <MapPin aria-hidden className="h-5 w-5" />
            </div>
            <p className="text-xs text-amber-200/70">{c.platformLabel}</p>
            <p className="mt-1 text-sm font-medium text-white">{c.platformValue}</p>
          </div>
        </div>

        <div className="sultan-glass rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                <Check aria-hidden className="h-7 w-7" />
              </div>
              <h2 className="text-xl font-semibold text-white">{c.success.title}</h2>
              <p className="mt-2 text-sm leading-7 text-white/70">{c.success.body}</p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", subject: "", message: "" });
                }}
                className="mt-6 text-sm text-amber-300 underline underline-offset-2 hover:text-amber-200"
              >
                {c.success.again}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-medium text-amber-200/80"
                >
                  {c.form.name}
                </label>
                <Input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder={c.form.namePlaceholder}
                  className={inputClass}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p id="name-error" role="alert" className="mt-1 text-xs text-red-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium text-amber-200/80"
                >
                  {c.form.email}
                </label>
                <Input
                  id="email"
                  type="email"
                  dir="ltr"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder={c.form.emailPlaceholder}
                  className={inputClass}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="mt-1 text-xs text-red-300">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-xs font-medium text-amber-200/80"
                >
                  {c.form.subject}
                </label>
                <Input
                  id="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => updateField("subject", e.target.value)}
                  placeholder={c.form.subjectPlaceholder}
                  className={inputClass}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                />
                {errors.subject && (
                  <p id="subject-error" role="alert" className="mt-1 text-xs text-red-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-medium text-amber-200/80"
                >
                  {c.form.message}
                </label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder={c.form.messagePlaceholder}
                  rows={5}
                  className={inputClass}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="mt-1 text-xs text-red-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={sending}
                className="sultan-gold-btn h-11 w-full rounded-full text-sm font-semibold disabled:opacity-60"
              >
                {sending ? c.form.sending : c.form.submit}
              </Button>

              <p className="text-center text-[11px] text-white/40">{c.form.footnote}</p>
            </form>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-6 pb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-amber-200/70 transition-colors hover:text-amber-200"
          >
            <ArrowLeft aria-hidden className="h-4 w-4 rtl:rotate-180" />
            {c.backHome}
          </Link>
          <Link
            to="/privacy"
            className="inline-flex items-center gap-2 text-sm text-amber-200/70 transition-colors hover:text-amber-200"
          >
            {c.privacyLabel}
          </Link>
        </div>
      </div>
    </main>
  );
}
