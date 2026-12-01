import { Check } from "lucide-react";
import { services, whatsappLink, type ServiceData } from "@/data/site";
import Button from "./Button";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{title}</h4>
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-snug text-ink-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceBlock({ s }: { s: ServiceData }) {
  return (
    <Reveal>
      <article id={s.id} className="rounded-3xl border border-line bg-white p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{s.eyebrow}</p>
        <h3 className="font-display mt-3 max-w-3xl text-3xl font-medium leading-[1.1] sm:text-4xl">{s.title}</h3>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-2">{s.intro}</p>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <List title="What I provide" items={s.provides} />
          <div className="space-y-10">
            <List title="Who needs it" items={s.whoNeedsIt} />
            <List title="Problems I solve" items={s.problems} />
          </div>
        </div>

        <div className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">My workflow</h4>
            <ol className="mt-4 space-y-3">
              {s.workflow.map((w, i) => (
                <li key={w} className="flex gap-3 text-[15px] leading-snug text-ink-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent-dark">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{w}</span>
                </li>
              ))}
            </ol>
          </div>
          <List title="Expected deliverables" items={s.deliverables} />
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="#contact">{s.cta}</Button>
          <Button href={whatsappLink(s.ctaMessage)} external variant="secondary" arrow={false}>
            Ask on WhatsApp
          </Button>
        </div>
      </article>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Two services. Done properly."
          text="I only offer what I know deeply: winning work on Upwork and building a business presence on LinkedIn."
        />
        <div className="mt-12 space-y-8">
          {services.map((s) => (
            <ServiceBlock key={s.id} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
