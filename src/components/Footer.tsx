import { site, nav } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-medium">{site.name}</p>
          <p className="mt-1 text-sm text-muted">Upwork bidding &amp; LinkedIn management · {site.location}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-2">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="inline-block py-2 hover:text-ink">
              {n.label}
            </a>
          ))}
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-ink">
            LinkedIn
          </a>
        </nav>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.name}. Not affiliated with Upwork or LinkedIn.
      </div>
    </footer>
  );
}
