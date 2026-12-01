import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "./globals.css";
import { site } from "@/data/site";
import MotionProvider from "@/components/MotionProvider";

const title = "Krishna Dabhi | Upwork Bidding & LinkedIn Management for Freelancers and Agencies";
const description =
  "AI engineer and business development partner for freelancers, agencies and founders. Upwork bidding and account management, plus LinkedIn profile management and lead generation. Honest reporting, no guarantees you can't trust.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Krishna Dabhi" },
  description,
  keywords: [
    "Upwork bidding service",
    "Upwork account management",
    "Upwork proposal writer",
    "LinkedIn profile management",
    "LinkedIn lead generation",
    "business development for freelancers",
    "AI engineer business development",
    "AI-powered Upwork bidding",
    "Krishna Dabhi",
  ],
  authors: [{ name: site.name, url: site.linkedin }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f6f3ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
