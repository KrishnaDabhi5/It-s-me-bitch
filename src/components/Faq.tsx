import { Plus } from "lucide-react";
import { faqs } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  return (
    <section id="faq" className="border-t border-line bg-paper-2/60 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions clients ask before we start."
          text="Can't find yours? Send it through the contact form and I'll answer personally."
        />
        <Reveal className="divide-y divide-line rounded-2xl border border-line bg-paper">
          {faqs.map((f) => (
            <details key={f.q} className="group [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-2xl px-6 py-5 font-medium leading-snug">
                {f.q}
                <Plus className="mt-0.5 h-5 w-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="-mt-2 px-6 pb-5 pr-14 text-[15px] leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
