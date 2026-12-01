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
    <Reveal className="h-full">
      <article id={s.id} className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{s.eyebrow}</p>
        <h3 className="font-display mt-3 text-2xl font-medium leading-[1.15] sm:text-3xl">{s.title}</h3>
        <p className="mt-4 leading-relaxed text-ink-2">{s.intro}</p>

        <div className="mt-8 grid flex-1 gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <List title="What I do" items={s.provides} />
          <List title="Who it's for" items={s.whoNeedsIt} />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {services.map((s) => (
            <ServiceBlock key={s.id} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
