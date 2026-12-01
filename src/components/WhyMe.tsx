import {
  Brain,
  Cpu,
  FileText,
  GraduationCap,
  Handshake,
  Languages,
  MessageSquare,
  Repeat,
  ShieldCheck,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { strengths, comparison, aiEdge } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<string, LucideIcon> = {
  brain: Brain,
  message: MessageSquare,
  shield: ShieldCheck,
  handshake: Handshake,
  repeat: Repeat,
  file: FileText,
  zap: Zap,
  cpu: Cpu,
  sparkles: Sparkles,
  languages: Languages,
};

export default function WhyMe() {
  return (
    <section id="why" className="border-y border-line bg-paper-2/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why work with me"
          title="Winning clients is a conversation, not a form submission."
          text="My strength isn't typing proposals faster. It's understanding what a client needs and guiding them to a confident yes."
        />

        <Reveal className="mt-12 rounded-3xl bg-ink p-6 text-paper sm:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8fd1b5]">The AI advantage</p>
              <h3 className="font-display mt-3 text-2xl font-medium leading-[1.15] sm:text-3xl">
                An AI engineer running your business development.
              </h3>
            </div>
            <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-paper/20 px-4 py-2 text-sm text-paper/85 md:self-auto">
              <GraduationCap className="h-4 w-4 text-[#8fd1b5]" aria-hidden />
              {aiEdge.credential}
            </p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aiEdge.points.map((pt) => {
              const Icon = icons[pt.icon];
              return (
                <div key={pt.title}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-paper/10 text-[#8fd1b5]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h4 className="mt-4 font-medium">{pt.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-paper/70">{pt.text}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-8 border-t border-paper/15 pt-5 text-sm text-paper/70">{aiEdge.note}</p>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

        <Reveal className="mt-10 overflow-hidden rounded-2xl border border-line bg-paper">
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
