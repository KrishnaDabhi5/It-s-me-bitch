"use client";

import { useState } from "react";
import { CalendarCheck, Mail, MessageCircle, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

function Linkedin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted/70 focus:border-accent";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // honeypot

    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      who: String(data.get("who") ?? ""),
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    if (!site.web3formsKey && !site.email) {
      setStatus("error");
      return;
    }

    if (!site.web3formsKey) {
      const body = `Name: ${payload.name}\nEmail: ${payload.email}\nI am a: ${payload.who}\nInterested in: ${payload.service}\n\n${payload.message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        "Website enquiry: " + payload.service,
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `New website enquiry: ${payload.service}`,
          from_name: "krishnadabhi website",
          ...payload,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="pb-20 sm:pb-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's talk about your pipeline."
            text="Share a few details and I'll respond personally, usually within one business day."
          />
          <Reveal delay={0.05} className="mt-8 space-y-3">
            {[
              { icon: CalendarCheck, label: "Book a call", value: "Free 30-minute intro call", href: site.calendly, ext: true },
              ...(site.email ? [{ icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
              { icon: MessageCircle, label: "WhatsApp", value: site.whatsappDisplay, href: whatsappLink(), ext: true },
              { icon: Linkedin, label: "LinkedIn", value: "Krishna Dabhi", href: site.linkedin, ext: true },
            ].map(({ icon: Icon, label, value, href, ext }) => (
              <a
                key={label}
                href={href}
                {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition-colors hover:border-ink/40"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-dark">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-muted">{label}</span>
                  <span className="font-medium">{value}</span>
                </span>
              </a>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-6 sm:p-8" noValidate={false}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Name
                <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
              </label>
              <label className="text-sm font-medium">
                Email
                <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
              </label>
              <label className="text-sm font-medium">
                I am a
                <select name="who" required defaultValue="" className={field}>
                  <option value="" disabled>Select one</option>
                  <option>Freelancer</option>
                  <option>Agency owner</option>
                  <option>Software company</option>
                  <option>Founder / business owner</option>
                  <option>Professional</option>
                </select>
              </label>
              <label className="text-sm font-medium">
                Interested in
                <select name="service" required defaultValue="" className={field}>
                  <option value="" disabled>Select one</option>
                  <option>Upwork bidding and management</option>
                  <option>LinkedIn management and lead generation</option>
                  <option>Both services</option>
                  <option>Not sure yet</option>
                </select>
              </label>
            </div>
            <label className="mt-5 block text-sm font-medium">
              Tell me about your business and goals
              <textarea
                name="message"
                required
                rows={5}
                className={field}
                placeholder="What do you do, who do you want to reach, and what's not working right now?"
              />
            </label>
            <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition-colors hover:bg-accent-dark disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
              Send my enquiry
            </button>

            <div aria-live="polite" className="mt-4 text-sm">
              {status === "sent" && (
                <p className="flex items-center gap-2 text-accent-dark">
                  <CheckCircle2 className="h-4 w-4" aria-hidden /> Thank you. I&apos;ve received your enquiry and will reply soon.
                </p>
              )}
              {status === "mailto" && (
                <p className="flex items-center gap-2 text-ink-2">
                  <Mail className="h-4 w-4" aria-hidden /> Your email app should open with the message ready to send.
                </p>
              )}
              {status === "error" && (
                <p className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="h-4 w-4" aria-hidden /> Something went wrong. Please use WhatsApp, LinkedIn or the booking link instead.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
