"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { buttonClass } from "@/components/ui/button";
import { sendContactMessage } from "@/lib/actions/contact";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";

type Status = "idle" | "success" | "validation" | "rate_limited" | "server";

const FIELD_ORDER: (keyof ContactInput)[] = ["name", "email", "message"];

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-base transition-colors duration-150 placeholder:text-muted hover:border-foreground/30 focus:border-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-secondary/25 aria-[invalid=true]:border-accent";

export function ContactForm() {
  const t = useTranslations("Contact");
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  async function onSubmit(values: ContactInput) {
    setStatus("idle");
    try {
      const result = await sendContactMessage(values);
      if (result.ok) {
        reset();
        setStatus("success");
      } else {
        setStatus(result.error);
      }
    } catch {
      setStatus("server");
    }
  }

  const invalidFields = FIELD_ORDER.filter((name) =>
    Boolean(errors[name]?.message),
  );
  const invalidCount = invalidFields.length;

  useEffect(() => {
    if (submitCount > 0 && invalidCount > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [submitCount, invalidCount]);

  const fieldError = (name: keyof ContactInput) => {
    const key = errors[name]?.message;
    return key ? (
      <p id={`${id}-${name}-error`} className="mt-2 text-sm text-accent-text">
        {t(`errors.${key}` as "errors.validation")}
      </p>
    ) : null;
  };

  const a11y = (name: keyof ContactInput) => ({
    id: `${id}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative flex flex-col gap-6 rounded-2xl border border-border/90 bg-surface/95 p-6 shadow-[var(--shadow-card)] sm:p-8 dark:ring-1 dark:ring-white/[0.04] dark:ring-inset"
    >
      {submitCount > 0 && invalidFields.length > 0 && (
        <div
          ref={errorSummaryRef}
          role="alert"
          tabIndex={-1}
          aria-labelledby={`${id}-error-summary`}
          className="rounded-xl border border-accent/40 bg-accent-solid/8 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <p
            id={`${id}-error-summary`}
            className="flex items-center gap-2 text-sm font-semibold text-accent-text"
          >
            <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
            {t("errors.validation")}
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-sm">
            {invalidFields.map((name) => (
              <li key={name}>
                <a
                  href={`#${id}-${name}`}
                  className="text-foreground underline underline-offset-4 hover:text-accent-text"
                >
                  {t(`errors.${errors[name]?.message}` as "errors.validation")}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div>
        <label
          htmlFor={`${id}-name`}
          className="mb-2 block text-sm font-medium"
        >
          {t("name")}{" "}
          <span aria-hidden="true" className="text-accent">
            *
          </span>
        </label>
        <input
          type="text"
          autoComplete="name"
          required
          className={inputClass}
          {...a11y("name")}
          {...register("name")}
        />
        {fieldError("name")}
      </div>

      <div>
        <label
          htmlFor={`${id}-email`}
          className="mb-2 block text-sm font-medium"
        >
          {t("email")}{" "}
          <span aria-hidden="true" className="text-accent">
            *
          </span>
        </label>
        <input
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          className={inputClass}
          {...a11y("email")}
          {...register("email")}
        />
        {fieldError("email")}
      </div>

      <div>
        <label
          htmlFor={`${id}-message`}
          className="mb-2 block text-sm font-medium"
        >
          {t("message")}{" "}
          <span aria-hidden="true" className="text-accent">
            *
          </span>
        </label>
        <textarea
          rows={6}
          required
          className={`${inputClass} resize-y`}
          {...a11y("message")}
          {...register("message")}
        />
        {fieldError("message")}
      </div>

      {/* Honeypot: disembunyikan dari pengunjung dan pembaca layar, diisi bot. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor={`${id}-website`}>{t("honeypot")}</label>
        <input
          id={`${id}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClass("primary", "lg")}
        >
          {isSubmitting ? t("sending") : t("submit")}
        </button>

        <div role="status" aria-live="polite" className="text-sm">
          {status === "success" && (
            <p className="flex items-center gap-2 font-medium text-foreground">
              <CheckCircle2
                aria-hidden="true"
                className="size-4 shrink-0 text-success"
              />
              {t("success")}
            </p>
          )}
          {(status === "validation" ||
            status === "rate_limited" ||
            status === "server") && (
            <p className="text-accent-text">{t(`errors.${status}`)}</p>
          )}
        </div>
      </div>
    </form>
  );
}
