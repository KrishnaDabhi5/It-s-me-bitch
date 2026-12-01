import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  invert,
  center,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  invert?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${invert ? "text-[#8fd1b5]" : "text-accent"}`}>
        {eyebrow}
      </p>
      <h2 className="font-display mt-3 text-3xl font-medium leading-[1.1] sm:text-4xl md:text-[2.75rem]">{title}</h2>
      {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${invert ? "text-paper/70" : "text-ink-2"}`}>{text}</p>}
    </Reveal>
  );
}
