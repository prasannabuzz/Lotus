"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "phone" | "service" | "description", string>>;
  values?: Record<string, string>;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[+()\d\s-]{6,20}$/;

/**
 * Validates an inquiry and forwards it to CONTACT_WEBHOOK_URL as JSON.
 * The webhook can be any endpoint that accepts a POST: a form service,
 * an automation tool, a CRM, or a small function that sends email.
 */
export async function submitInquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (key: string) => String(formData.get(key) ?? "").trim();

  const values = {
    name: get("name"),
    company: get("company"),
    email: get("email"),
    phone: get("phone"),
    service: get("service"),
    budget: get("budget"),
    description: get("description"),
  };

  // Honeypot: real visitors never fill this hidden field.
  if (get("website")) return { status: "success" };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone && !phonePattern.test(values.phone)) errors.phone = "Please enter a valid phone number.";
  if (!values.service) errors.service = "Please choose the service you are interested in.";
  if (values.description.length < 20) errors.description = "Please tell us a little more about your project (at least 20 characters).";
  if (values.description.length > 5000) errors.description = "Please keep the description under 5,000 characters.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;

  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] CONTACT_WEBHOOK_URL is not set. Inquiry received in development:", values);
      return { status: "success" };
    }
    console.error("[contact] CONTACT_WEBHOOK_URL is not set. Inquiry was not delivered.");
    return {
      status: "error",
      message: "We could not send your message right now. Please try again later.",
      values,
    };
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, source: "lotus-website", submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);
    return { status: "success" };
  } catch (err) {
    console.error("[contact] Delivery failed:", err);
    return {
      status: "error",
      message: "We could not send your message right now. Please try again in a few minutes.",
      values,
    };
  }
}
