import Reveal from "./Reveal";
import Button from "./Button";
import { whatsappLink } from "@/data/site";

export default function FinalCta() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <Reveal className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-accent-dark px-6 py-16 text-center text-paper sm:px-12 sm:py-20">
        <h2 className="font-display mx-auto max-w-3xl text-3xl font-medium leading-[1.1] sm:text-5xl">
          Let&apos;s turn your next conversation into a client.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-paper/75">
          Tell me about your business and where your pipeline is stuck. I&apos;ll reply personally with honest thoughts on
          whether and how I can help.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="#contact" variant="light">
            Discuss your requirements
          </Button>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-paper/30 px-6 py-3 text-[15px] font-medium transition-colors hover:bg-paper/10"
          >
            Message on WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
