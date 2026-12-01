import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "ghost";
  external?: boolean;
  arrow?: boolean;
  className?: string;
};

const styles = {
  primary: "bg-ink text-paper hover:bg-accent-dark",
  secondary: "border border-ink/20 text-ink hover:border-ink hover:bg-ink/5",
  light: "bg-paper text-ink hover:bg-white",
  ghost: "text-accent-dark hover:text-ink",
};

export default function Button({ href, children, variant = "primary", external, arrow = true, className = "" }: Props) {
  const cls = `group inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium transition-colors duration-200 ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
