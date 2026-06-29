"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";

const SERVICE_OPTIONS = [
  "Customized Signature Facial",
  "Confidence Peel",
  "Advanced Treatment Facial",
  "Dermaplaning Facial",
  "Diamond Glow Microdermabrasion Facial",
  "Body Treatment",
  "Nail Service",
  "Signature Package",
  "Membership Inquiry",
  "Not Sure Yet",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="relative border border-gold/40 bg-ink-800 p-12 md:p-16 text-center">
        <div
          className="mx-auto mb-8 inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold/60"
          style={{
            boxShadow: "0 0 40px rgba(240,217,138,0.4) inset",
          }}
        >
          <Check className="h-6 w-6 text-gold-shimmer" strokeWidth={1.5} />
        </div>
        <h2 className="font-display text-4xl md:text-5xl leading-tight">
          Your message is{" "}
          <span className="italic text-gold-shine">received</span>.
        </h2>
        <p className="mt-6 text-cream-muted font-light text-lg max-w-md mx-auto">
          We'll be in touch within one business day with availability and any
          notes for your visit.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative border border-gold/20 bg-ink-800/60 p-8 md:p-12 lg:p-16 space-y-8"
    >
      <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Field
          label="Name"
          id="name"
          required
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
        />
        <Field
          label="Email"
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Field
          label="Phone"
          id="phone"
          type="tel"
          value={form.phone}
          onChange={(v) => setForm({ ...form, phone: v })}
        />
        <div>
          <label
            htmlFor="service"
            className="block text-[10px] uppercase tracking-luxe text-cream-muted mb-3"
          >
            Service Interest
          </label>
          <div className="relative">
            <select
              id="service"
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full appearance-none bg-transparent border-b border-gold/30 py-3 pr-8 text-cream font-light focus:outline-none focus:border-gold-shimmer transition-colors cursor-pointer"
            >
              <option value="" className="bg-ink-900">
                Select a service —
              </option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-ink-900">
                  {opt}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gold">
              ▾
            </span>
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-[10px] uppercase tracking-luxe text-cream-muted mb-3"
        >
          Tell Us About Your Skin
        </label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Concerns, goals, preferred days/times, or just say hello…"
          className="w-full bg-transparent border-b border-gold/30 py-3 text-cream font-light focus:outline-none focus:border-gold-shimmer transition-colors placeholder:text-cream-muted/40 resize-none"
        />
      </div>

      <div className="hairline" />

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-2">
        <p className="text-[10px] uppercase tracking-luxe text-cream-muted">
          We respond within one business day
        </p>
        <button type="submit" className="gold-btn">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
          Send Inquiry
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  id,
  type = "text",
  required,
  value,
  onChange,
}: {
  label: string;
  id: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[10px] uppercase tracking-luxe text-cream-muted mb-3"
      >
        {label}
        {required && <span className="text-gold ml-1">*</span>}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-b border-gold/30 py-3 text-cream font-light focus:outline-none focus:border-gold-shimmer transition-colors"
      />
    </div>
  );
}
