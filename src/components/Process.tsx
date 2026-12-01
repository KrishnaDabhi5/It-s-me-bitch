import { steps } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How we work"
          title="A simple process you can follow."
          text="Five clear steps from first conversation to ongoing optimisation."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-5">
          {steps.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="bg-paper p-6">
              <span className="font-display text-4xl font-medium text-accent/70">0{i + 1}</span>
              <h3 className="mt-4 text-base font-semibold leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
