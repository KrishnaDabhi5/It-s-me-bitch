import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import { site } from "@/data/site";

const facts = [
  ["Background", "Business Development Executive, SparkBeta Tech, Surat"],
  ["Experience", "Bidding, lead generation and deal conversion across about 8 freelancer profiles"],
  ["Now", "Independent, working directly with 2 Upwork clients"],
  ["Clients in", "India, USA, UK, Canada, Australia and Europe"],
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-start lg:sticky lg:top-28 lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink">
              <Image
                src="/krishna-dabhi-portrait.png"
                alt="Portrait of Krishna Dabhi"
                fill
                sizes="(min-width: 1024px) 420px, (min-width: 768px) 45vw, 100vw"
                className="object-cover object-[center_25%]"
              />
            </div>
            <dl className="divide-y lg:mt-6 divide-line rounded-2xl border border-line bg-white">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-3.5 text-sm">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <div>
          <SectionHeading eyebrow="About me" title="I learned business development where the pressure is real." />
          <Reveal delay={0.05} className="mt-6 space-y-5 text-[17px] leading-relaxed text-ink-2">
            <p>
              I&apos;m Krishna Dabhi, based in Surat, India. I started my career as a Business Development Executive at
              SparkBeta Tech, where I managed around eight freelancer profiles at the same time. My days were spent
              researching opportunities, writing proposals, talking to clients, following up, preparing quotations and
              working to turn conversations into signed projects.
            </p>
            <p>
              That job taught me something no template can: winning work is rarely about the proposal alone. It is about
              understanding what the client is really worried about, answering it clearly, and staying helpful until they
              feel confident saying yes. Communication, negotiation and relationship building are where I am strongest.
            </p>
            <p>
              Today I work independently with freelancers, agencies and founders, and I currently support two Upwork clients
              directly. I bring the same discipline to LinkedIn, helping professionals present themselves clearly and start
              relevant conversations with the right people.
            </p>
            <p>
              I don&apos;t promise guaranteed wins. I promise consistent effort, plain-spoken reporting and a partner who
              cares about your pipeline as much as you do.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact">Let&apos;s Work Together</Button>
            <Button href={site.calendly} external variant="secondary" arrow={false}>
              Book a call
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
