import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import Services from "@/components/Services";
import WhyMe from "@/components/WhyMe";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import About from "@/components/About";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { faqs, site } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      jobTitle: "AI Engineer & Business Development Partner for Upwork and LinkedIn",
      alumniOf: { "@type": "CollegeOrUniversity", name: "SCET Surat" },
      ...(site.email ? { email: site.email } : {}),
      sameAs: [site.linkedin],
      address: { "@type": "PostalAddress", addressLocality: "Surat", addressCountry: "IN" },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: "Krishna Dabhi: Upwork Bidding & LinkedIn Management",
      url: site.url,
      provider: { "@id": `${site.url}/#person` },
      areaServed: ["IN", "US", "GB", "CA", "AU", "Europe"],
      serviceType: ["Upwork bidding and account management", "LinkedIn profile management and lead generation"],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Metrics />
        <Services />
        <WhyMe />
        <Process />
        <Pricing />
        <Testimonials />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
