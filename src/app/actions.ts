"use server";

import { countries, levels, site } from "@/content/site";

export type EnquiryState = {
  status: "idle" | "error" | "sent";
  attempt: number;
  values: Record<string, string>;
  errors: Record<string, string>;
  message?: string;
};

const limits = { name: 100, phone: 30, email: 200, level: 30, destination: 40, message: 1000 };
const thanks = "Thank you. Your enquiry has been sent.";

export async function sendEnquiry(prev: EnquiryState, data: FormData): Promise<EnquiryState> {
  const values = Object.fromEntries(
    Object.entries(limits).map(([key, max]) => [key, String(data.get(key) ?? "").trim().slice(0, max)]),
  ) as Record<keyof typeof limits, string>;
  const base = { attempt: prev.attempt + 1, values };

  if (data.get("company")) return { ...base, status: "sent", errors: {}, message: thanks };

  const errors: Record<string, string> = {};
  if (values.name.length < 2) errors.name = "Enter your name.";
  if (!/^\+?[\d\s-]{7,}$/.test(values.phone)) errors.phone = "Enter a phone number, at least 7 digits.";
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter an email address, like name@example.com.";
  if (!(levels as readonly string[]).includes(values.level)) errors.level = "Choose a level of study.";
  if (!countries.some((c) => c.name === values.destination)) errors.destination = "Choose a destination.";
  if (Object.keys(errors).length) return { ...base, status: "error", errors };

  const failed: EnquiryState = {
    ...base,
    status: "error",
    errors: {},
    message: `Your enquiry was not sent. Please try again or call ${site.phone}.`,
  };
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    // Never claim success in production if there is nowhere to deliver to.
    if (process.env.NODE_ENV === "production") return failed;
    console.info("Enquiry accepted (development only, not delivered).");
    return { ...base, status: "sent", errors: {}, message: thanks };
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, sentAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return failed;
  } catch {
    return failed;
  }
  return { ...base, status: "sent", errors: {}, message: thanks };
}
