"use client";

import { useActionState, useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import Link from "./site-link";
import { submitInquiry, type ContactState } from "@/site/contact-actions";

const budgets = ["Not sure yet", "Under USD 5,000", "USD 5,000 to 20,000", "USD 20,000 to 50,000", "Above USD 50,000"];

const subscribe = () => () => {};

const inputClass =
  "mt-2 w-full rounded-md border bg-white px-4 py-3 text-navy placeholder:text-body/50 focus:outline-none focus:ring-2 focus:ring-blue/20";

function Field({
  label,
  name,
  error,
  optional = false,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => React.ReactNode;
}) {
  const id = `field-${name}`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label} {optional && <span className="font-normal text-body/70">(optional)</span>}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? `${id}-error` : undefined,
        className: `${inputClass} ${error ? "border-red-500 focus:border-red-500" : "border-line focus:border-blue"}`,
      })}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ services }: { services: { slug: string; title: string }[] }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitInquiry, { status: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);

  // Read ?service= / ?intent= / ?product= from the address bar to preselect the dropdown.
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const requested = params.get("service");
  const preselect =
    requested && services.some((s) => s.slug === requested)
      ? requested
      : params.get("intent") === "consultation"
        ? "consultation"
        : params.get("product")
          ? "product"
          : "";

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-line bg-mist p-10 text-center outline-none">
        <CircleCheck className="mx-auto h-12 w-12 text-blue" aria-hidden="true" />
        <h2 className="mt-5 text-2xl font-bold">Thank you. Your message is with us.</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed">
          A member of the Lotus team will review your inquiry and reply to the email address you provided.
        </p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form action={action} noValidate className="space-y-6">
      {state.status === "error" && state.message && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700 outline-none"
        >
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {state.message}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" error={e.name}>
          {(p) => <input {...p} name="name" type="text" autoComplete="name" required defaultValue={v.name} />}
        </Field>
        <Field label="Company" name="company" optional>
          {(p) => <input {...p} name="company" type="text" autoComplete="organization" defaultValue={v.company} />}
        </Field>
        <Field label="Email" name="email" error={e.email}>
          {(p) => <input {...p} name="email" type="email" autoComplete="email" required defaultValue={v.email} />}
        </Field>
        <Field label="Phone" name="phone" error={e.phone} optional>
          {(p) => <input {...p} name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} />}
        </Field>
        <Field key={`service-${v.service ?? preselect}`} label="Service interested in" name="service" error={e.service}>
          {(p) => (
            <select {...p} name="service" required defaultValue={v.service ?? preselect}>
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
              <option value="consultation">Consultation / not sure yet</option>
              <option value="product">Lotus products (YatraHyve, Simrayu)</option>
              <option value="other">Something else</option>
            </select>
          )}
        </Field>
        <Field label="Project budget" name="budget" optional>
          {(p) => (
            <select {...p} name="budget" defaultValue={v.budget ?? ""}>
              <option value="">Prefer not to say</option>
              {budgets.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <Field label="Project description" name="description" error={e.description}>
        {(p) => (
          <textarea
            {...p}
            name="description"
            rows={6}
            required
            defaultValue={v.description}
            placeholder="What are you trying to achieve, and by when?"
          />
        )}
      </Field>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-sm leading-relaxed text-body/80">
          We use these details only to respond to your inquiry. See our{" "}
          <Link href="/privacy" className="font-medium text-blue underline-offset-4 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={pending}
          className="btn group inline-flex items-center justify-center gap-2 rounded-md bg-blue px-7 py-4 font-semibold text-white transition-colors hover:bg-navy disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              Start a Conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
