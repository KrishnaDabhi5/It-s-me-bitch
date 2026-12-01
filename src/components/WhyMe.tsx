import { Brain, FileText, Handshake, MessageSquare, Repeat, ShieldCheck, type LucideIcon } from "lucide-react";
import { strengths, comparison } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<string, LucideIcon> = {
  brain: Brain,
  message: MessageSquare,
  shield: ShieldCheck,
  handshake: Handshake,
  repeat: Repeat,
  file: FileText,
};

export default function WhyMe() {
  return (
    <section id="why" className="border-y border-line bg-paper-2/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why work with me"
          title="Winning clients is a conversation, not a form submission."
          text="My strength is not typing proposals faster. It is understanding what a client really needs and guiding the conversation to a confident yes."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.07}>
                <div className="h-full rounded-2xl border border-line bg-paper p-6 transition-colors duration-200 hover:border-ink/30">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent-dark">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-display mt-5 text-xl font-medium">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16 overflow-hidden rounded-2xl border border-line bg-paper">
          <div className="hidden grid-cols-[0.8fr_1fr_1.2fr] bg-paper-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted md:grid">
            <span />
            <span>Typical bidding service</span>
            <span className="text-accent">Working with me</span>
          </div>
          {comparison.map((row) => (
            <div key={row.topic} className="grid gap-1 border-t border-line px-6 py-5 first:border-t-0 md:grid-cols-[0.8fr_1fr_1.2fr] md:gap-6">
              <span className="font-medium">{row.topic}</span>
              <span className="text-sm text-muted">
                <span className="mr-2 text-xs uppercase tracking-wider md:hidden">Typical:</span>
                {row.typical}
              </span>
              <span className="text-sm text-ink">
                <span className="mr-2 text-xs uppercase tracking-wider text-accent md:hidden">Me:</span>
                {row.me}
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
