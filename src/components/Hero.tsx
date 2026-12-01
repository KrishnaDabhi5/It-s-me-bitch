"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, Check } from "lucide-react";
import Button from "./Button";

const flow = [
  { label: "Job shortlisted", sub: "Matched to your niche and budget" },
  { label: "Tailored proposal sent", sub: "Written for that client's brief" },
  { label: "Client replies", sub: "Questions answered, needs clarified" },
  { label: "Call and quotation", sub: "Scope, budget and timeline agreed" },
  { label: "Contract won", sub: "You deliver. I keep the pipeline moving." },
];

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="grain relative overflow-hidden pt-28 sm:pt-36">
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-28">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-3.5 py-1.5 text-[13px] text-ink-2"
          >
            <BadgeCheck className="h-4 w-4 text-accent" aria-hidden />
            Ex-Business Development Executive, SparkBeta Tech · 8 freelancer profiles managed
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-6 text-[2.5rem] font-medium leading-[1.05] sm:text-6xl lg:text-[4.25rem]"
          >
            Turn Upwork bids and LinkedIn conversations into <span className="italic text-accent">paying clients.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2"
          >
            I&apos;m Krishna Dabhi, a business development partner for freelancers, agencies and founders. I handle the
            research, proposals, outreach, follow-ups and negotiation, so you can spend your time on the work you&apos;re
            best at.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="#contact">Let&apos;s Work Together</Button>
            <Button href="#services" variant="secondary" arrow={false}>
              Explore My Services
            </Button>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-2"
          >
            {["Upwork from $450/mo · ₹15,000/mo in India", "Free 30-minute intro call", "Honest reporting, no guaranteed wins"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" aria-hidden />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
          aria-label="Illustrated workflow from shortlisted job to won contract"
        >
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgba(17,21,19,0.25)] sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">How a conversation becomes a client</p>
            <ol className="mt-5">
              {flow.map((s, i) => (
                <li key={s.label} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < flow.length - 1 && <span className="absolute left-[15px] top-8 h-[calc(100%-1.25rem)] w-px bg-line" aria-hidden />}
                  <span
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      i === flow.length - 1 ? "bg-accent text-white" : "bg-accent-soft text-accent-dark"
                    }`}
                  >
                    {i === flow.length - 1 ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
                  </span>
                  <div>
                    <p className="font-medium leading-snug">{s.label}</p>
                    <p className="mt-0.5 text-sm text-muted">{s.sub}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-line pt-4 text-xs text-muted">Illustrative workflow. Results depend on your profile, niche and rates.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
