"use client";

import * as React from "react";
import { ArrowRight, CheckIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Personal inboxes are the single biggest source of junk B2B signups. */
const PERSONAL_DOMAINS = [
  "gmail.com",
  "hotmail.com",
  "outlook.com",
  "yahoo.com",
  "yahoo.com.mx",
  "live.com",
  "icloud.com",
  "protonmail.com",
];

function validate(email: string): string | null {
  const value = email.trim();
  if (!value) return "Escribe el correo con el que damos de alta a tu empresa.";
  if (!EMAIL_PATTERN.test(value))
    return "Ese correo no tiene un formato válido. Revisa que incluya @ y dominio.";

  const domain = value.split("@")[1]?.toLowerCase();
  if (domain && PERSONAL_DOMAINS.includes(domain))
    return "Usa tu correo corporativo: verificamos la empresa antes de dar acceso.";

  return null;
}

export function EarlyAccessForm({
  tone = "default",
  className,
}: {
  /** `inverted` is for the deep-pine CTA panel, where the surface flips. */
  tone?: "default" | "inverted";
  className?: string;
}) {
  const fieldId = React.useId();
  const errorId = `${fieldId}-error`;

  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState<Status>("idle");
  const inputRef = React.useRef<HTMLInputElement>(null);

  const inverted = tone === "inverted";
  const submitting = status === "submitting";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const validationError = validate(email);
    if (validationError) {
      setError(validationError);
      // Focus the offending field so keyboard and screen-reader users are
      // taken straight to what needs fixing.
      inputRef.current?.focus();
      return;
    }

    setError(null);
    setStatus("submitting");

    // Placeholder for the real signup endpoint.
    await new Promise((resolve) => setTimeout(resolve, 900));

    setStatus("success");
    toast.success("Solicitud registrada", {
      description: "Es una demo: no se envió ni se guardó ningún dato.",
    });
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "flex animate-in items-center gap-3 rounded-xl px-4 py-3.5 fade-in-0 zoom-in-95 duration-200",
          inverted
            ? "bg-white/10 text-primary-foreground ring-1 ring-white/15"
            : "bg-brand-soft text-foreground ring-1 ring-brand-line",
          className,
        )}
      >
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-full",
            inverted ? "bg-white/15 text-primary-foreground" : "bg-brand text-primary-foreground",
          )}
        >
          <CheckIcon className="size-4" strokeWidth={2.5} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium">Solicitud registrada</p>
          <p className={cn("text-sm", inverted ? "text-primary-foreground/70" : "text-muted-foreground")}>
            Te escribimos a {email.trim()} en menos de 48 horas hábiles.
          </p>
          {/*
            The submit handler is a setTimeout, not a request. Without this
            line the page promises a real visitor a reply that no one will
            send, which is a lie the design polish does not excuse.
          */}
          <p
            className={cn(
              "mt-1 text-xs",
              inverted ? "text-primary-foreground/60" : "text-muted-foreground",
            )}
          >
            Demo: el correo no se envió ni se almacenó.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className={cn("w-full", className)}>
      <Label
        htmlFor={fieldId}
        className={cn(
          "mb-2 text-xs font-medium tracking-[0.01em]",
          inverted ? "text-primary-foreground/70" : "text-muted-foreground",
        )}
      >
        Correo corporativo
      </Label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id={fieldId}
          ref={inputRef}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          placeholder="nombre@tuempresa.com"
          value={email}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            // Clear the error as soon as the user starts fixing it — keeping
            // a stale error on screen while they type feels punitive.
            if (error) setError(null);
          }}
          className={cn(
            "h-11 flex-1 rounded-xl px-4 text-base shadow-[var(--shadow-inset)] transition-[color,background-color,border-color,box-shadow] duration-200 md:text-sm",
            inverted &&
              "border-white/20 bg-white/10 text-primary-foreground placeholder:text-primary-foreground/45 focus-visible:border-white/40 focus-visible:ring-white/20",
          )}
        />

        <Button
          type="submit"
          disabled={submitting}
          className={cn(
            "press h-11 shrink-0 rounded-xl px-5 text-[0.9375rem] font-medium",
            inverted
              ? "bg-primary-foreground text-brand-deep hover:bg-primary-foreground/90"
              : "bg-brand text-primary-foreground hover:bg-brand-deep",
          )}
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Enviando
            </>
          ) : (
            <>
              Solicitar acceso
              <ArrowRight
                data-icon="inline-end"
                className="size-4 transition-transform duration-200 ease-out group-hover/button:translate-x-0.5"
              />
            </>
          )}
        </Button>
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className={cn(
            "mt-2 animate-in text-sm fade-in-0 slide-in-from-top-1 duration-150",
            inverted ? "text-red-200" : "text-destructive",
          )}
        >
          {error}
        </p>
      ) : (
        <p
          className={cn(
            "mt-2 text-sm",
            inverted ? "text-primary-foreground/60" : "text-muted-foreground",
          )}
        >
          Sin costo durante el piloto. Respondemos en menos de 48 horas hábiles.
        </p>
      )}
    </form>
  );
}
