import { testimonials } from "@/data/testimonials";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Client words" title="What clients say about working with me." />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <figure className="h-full rounded-2xl border border-line bg-white p-7">
                <blockquote className="font-display text-lg leading-relaxed sm:text-xl">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm text-ink-2">
                  <span className="font-semibold text-ink">{t.name}</span>, {t.role}
                  {t.source && <span className="text-muted"> · {t.link ? <a href={t.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{t.source}</a> : t.source}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
