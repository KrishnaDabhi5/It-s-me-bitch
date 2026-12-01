import { metrics } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Metrics() {
  return (
    <section id="experience" className="bg-ink py-20 text-paper sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          invert
          eyebrow="Performance & experience"
          title="Real numbers, clearly defined."
          text="A few figures you can check, each clearly defined."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06} className="bg-ink p-7">
              <p className="font-display text-5xl font-medium text-paper">{m.value}</p>
              <p className="mt-3 font-medium">{m.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/60">{m.note}</p>
            </Reveal>
          ))}
        </div>


      </div>
    </section>
  );
}
