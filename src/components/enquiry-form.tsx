"use client";

import { useActionState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions";
import { countries, levels } from "@/content/site";

const initial: EnquiryState = { status: "idle", attempt: 0, values: {}, errors: {} };

export function EnquiryForm({ destination = "" }: { destination?: string }) {
  const [state, action, pending] = useActionState(sendEnquiry, initial);

  if (state.status === "sent") {
    return <p role="status" className="self-start rounded-lg border border-line bg-accent-tint p-4 text-heading">{state.message}</p>;
  }

  const props = (name: string) => ({
    name,
    id: `enquiry-${name}`,
    className: "field",
    defaultValue: state.values[name] ?? (name === "destination" ? destination : ""),
    "aria-invalid": state.errors[name] ? true : undefined,
    "aria-describedby": state.errors[name] ? `enquiry-${name}-error` : undefined,
  });
  const field = (name: string, label: string, control: React.ReactNode) => (
    <div>
      <label htmlFor={`enquiry-${name}`} className="font-semibold">{label}</label>
      {control}
      {state.errors[name] && <p id={`enquiry-${name}-error`} className="text-danger">{state.errors[name]}</p>}
    </div>
  );

  return (
    // The key remounts the form after each attempt so typed values are kept.
    <form data-section="Enquiry form" key={state.attempt} action={action} noValidate className="grid gap-4 sm:grid-cols-2">
      {field("name", "Full name", <input {...props("name")} autoComplete="name" required />)}
      {field("phone", "Phone", <input {...props("phone")} type="tel" autoComplete="tel" required />)}
      <div className="sm:col-span-2">
        {field("email", "Email", <input {...props("email")} type="email" autoComplete="email" required />)}
      </div>
      {field("level", "Level of study",
        <select {...props("level")} required>
          <option value="">Choose a level</option>
          {levels.map((l) => <option key={l}>{l}</option>)}
        </select>,
      )}
      {field("destination", "Destination",
        <select {...props("destination")} required>
          <option value="">Choose a country</option>
          {countries.map((c) => <option key={c.slug}>{c.name}</option>)}
        </select>,
      )}
      <div className="sm:col-span-2">
        {field("message", "Message (optional)", <textarea {...props("message")} rows={3} />)}
      </div>
      {/* Hidden from people; bots tend to fill it in. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="sm:col-span-2">
        {state.message && <p role="alert" className="mb-3 text-danger">{state.message}</p>}
        {/* EXPERIMENT: tactile button (fx-press) */}
        <button type="submit" className="btn fx-press" disabled={pending}>{pending ? "Sending…" : "Send enquiry"}</button>
      </div>
    </form>
  );
}
