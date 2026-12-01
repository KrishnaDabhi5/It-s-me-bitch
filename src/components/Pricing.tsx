"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { pricing, included, excluded, whatsappLink } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Currency = "usd" | "inr";
type Tab = keyof typeof pricing;

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>("usd");
  const [tab, setTab] = useState<Tab>("upwork");

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz === "Asia/Calcutta" || tz === "Asia/Kolkata") setCurrency("inr");
    } catch {
      /* keep default */
    }
  }, []);

  const group = pricing[tab];
  const cols = group.plans.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2 lg:max-w-4xl";

  return (
    <section id="pricing" className="border-y border-line bg-paper-2/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Pricing & packages"
          title="Transparent monthly pricing."
          text="Fixed monthly retainers with no hidden fees. International prices are in USD, and clients in India pay in rupees."
        />

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Service" className="inline-flex rounded-full border border-line bg-paper p-1">
            {(Object.keys(pricing) as Tab[]).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={tab === k}
                onClick={() => setTab(k)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
                  tab === k ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
                }`}
              >
                {pricing[k].label}
              </button>
            ))}
          </div>

          <div role="group" aria-label="Currency" className="inline-flex rounded-full border border-line bg-paper p-1">
            {(
              [
                ["usd", "USD · International"],
                ["inr", "INR · India"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                aria-pressed={currency === k}
                onClick={() => setCurrency(k)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  currency === k ? "bg-accent text-white" : "text-ink-2 hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={`mt-8 grid gap-5 ${cols}`}>
          {group.plans.map((p, i) => {
            const price = currency === "usd" ? p.usd : p.inr;
            const isQuote = price === "Let's talk";
            return (
              <Reveal key={`${tab}-${p.name}`} delay={i * 0.06}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-7 ${
                    p.highlight ? "border-ink bg-ink text-paper" : "border-line bg-paper"
                  }`}
                >
                  {p.highlight && (
                    <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                      {tab === "bundle" ? "Best value" : "Recommended"}
                    </span>
                  )}
                  <h3 className="font-display text-2xl font-medium">{p.name}</h3>
                  <p className={`mt-1 text-sm ${p.highlight ? "text-paper/65" : "text-muted"}`}>{p.tagline}</p>
                  <p className="mt-6 flex items-baseline gap-1.5">
                    {price.startsWith("From ") && <span className={`text-sm ${p.highlight ? "text-paper/60" : "text-muted"}`}>From</span>}
                    <span className="font-display text-4xl font-medium">{price.replace(/^From /, "")}</span>
                    {!isQuote && <span className={`text-sm ${p.highlight ? "text-paper/60" : "text-muted"}`}>/ month</span>}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[15px] leading-snug">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlight ? "text-[#8fd1b5]" : "text-accent"}`} aria-hidden />
                        <span className={p.highlight ? "text-paper/90" : "text-ink-2"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-[15px] font-medium transition-colors ${
                      p.highlight ? "bg-paper text-ink hover:bg-white" : "bg-ink text-paper hover:bg-accent-dark"
                    }`}
                  >
                    {p.cta}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        {tab === "linkedin" && (
          <p className="mt-4 text-sm text-muted">
            * LinkedIn limits how many connection requests an account can send each week. I stay within those limits to protect your account.
          </p>
        )}

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal className="rounded-2xl border border-line bg-paper p-7">
            <h3 className="font-display text-xl font-medium">What&apos;s included</h3>
            <ul className="mt-4 space-y-3">
              {included.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] leading-snug text-ink-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06} className="rounded-2xl border border-line bg-paper p-7">
            <h3 className="font-display text-xl font-medium">What&apos;s not included</h3>
            <ul className="mt-4 space-y-3">
              {excluded.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] leading-snug text-ink-2">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Not sure which plan fits?{" "}
          <a href={whatsappLink("Hi Krishna, can you help me pick the right plan?")} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-dark underline underline-offset-4">
            Message me on WhatsApp
          </a>{" "}
          and I&apos;ll recommend one honestly, even if it&apos;s the smaller plan.
        </p>
      </div>
    </section>
  );
}
