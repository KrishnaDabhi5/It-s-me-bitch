"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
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
  return (
    <section id="top" className="grain relative overflow-hidden pt-28 sm:pt-36">
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-28">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-3.5 py-1.5 text-[13px] text-ink-2"
          >
            <BadgeCheck className="h-4 w-4 text-accent" aria-hidden />
            AI engineer · B.Tech in AI & Data Science · 8 freelancer profiles managed
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-6 text-[2.5rem] font-medium leading-[1.05] sm:text-6xl lg:text-[4.25rem]"
          >
            Turn Upwork bids and LinkedIn conversations into <span className="italic text-accent">paying clients.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2"
          >
            I&apos;m Krishna Dabhi, an AI engineer and business development partner for freelancers, agencies and founders. I handle the
            research, proposals, outreach, follow-ups and negotiation, so you can spend your time on the work you&apos;re
            best at.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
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
            initial={{ opacity: 0 }}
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
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-xl lg:max-w-none"
          aria-label="Illustrated workflow from shortlisted job to won contract"
        >
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgba(17,21,19,0.25)] sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">How a conversation becomes a client</p>
            <FlowSteps />
            <p className="mt-6 border-t border-line pt-4 text-xs text-muted">Illustrative workflow. Results depend on your profile, niche and rates.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type Geo = { start: number; end: number; centers: number[] };

/** Workflow steps whose connecting line fills, and whose dots turn into checks, as the page scrolls. */
function FlowSteps() {
  const prefersReduced = useReducedMotion();
  const [reduce, setReduce] = useState(false);
  useEffect(() => setReduce(!!prefersReduced), [prefersReduced]);
  const olRef = useRef<HTMLOListElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const geoRef = useRef<Geo | null>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [done, setDone] = useState(0);

  const { scrollY } = useScroll();
  const progress = useMotionValue(0);
  const smooth = useSpring(progress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  const update = (y: number) => {
    const g = geoRef.current;
    if (!g) return;
    progress.set(Math.min(1, Math.max(0, (y - g.start) / (g.end - g.start))));
  };

  useEffect(() => {
    const measure = () => {
      const ol = olRef.current;
      if (!ol) return;
      const centers = dotRefs.current.map((d) => {
        if (!d) return 0;
        const li = d.parentElement as HTMLElement;
        return li.offsetTop + d.offsetTop + d.offsetHeight / 2;
      });
      const top = ol.getBoundingClientRect().top + window.scrollY;
      const vh = window.innerHeight;
      const start = Math.max(0, top + centers[0] - vh * 0.8);
      const end = Math.max(start + vh * 0.35, top + centers[centers.length - 1] - vh * 0.45);
      geoRef.current = { start, end, centers };
      setGeo(geoRef.current);
      update(window.scrollY);
    };
    measure();
    // Re-measure once the card's entrance animation has settled, and on resize.
    const t = window.setTimeout(measure, 1200);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(scrollY, "change", update);
  useMotionValueEvent(smooth, "change", (v) => {
    const g = geoRef.current;
    if (!g) return;
    const first = g.centers[0];
    const len = g.centers[g.centers.length - 1] - first || 1;
    setDone(v < 0.02 ? 0 : g.centers.filter((c) => (c - first) / len <= v + 0.005).length);
  });

  const doneCount = reduce ? flow.length : done;
  const lineStyle = geo
    ? { top: geo.centers[0], height: geo.centers[geo.centers.length - 1] - geo.centers[0] }
    : { top: 16, bottom: 32 };

  return (
    <ol ref={olRef} className="relative mt-5">
      <span className="absolute left-[15px] w-px bg-line" style={lineStyle} aria-hidden />
      <motion.span
        className="absolute left-[15px] w-[2px] -translate-x-[0.5px] origin-top rounded-full bg-accent"
        style={{ ...lineStyle, scaleY: reduce ? 1 : smooth }}
        aria-hidden
      />
      {flow.map((s, i) => {
        const isDone = i < doneCount;
        return (
          <li key={s.label} className="relative flex gap-4 pb-6 last:pb-0">
            <span
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300 ${
                isDone ? "bg-accent text-white" : "bg-accent-soft text-accent-dark"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDone ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 22 }}
                  >
                    <Check className="h-4 w-4" aria-hidden />
                  </motion.span>
                ) : (
                  <motion.span key="num" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.15 }}>
                    {i + 1}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <div>
              <p className="font-medium leading-snug">{s.label}</p>
              <p className={`mt-0.5 text-sm transition-colors duration-300 ${isDone ? "text-ink-2" : "text-muted"}`}>{s.sub}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
