import React from "react";
import { WorksheetStudio } from "@/components/WorksheetStudio";
import { FAQ_ITEMS, SeoContentSection } from "@/components/SeoContentSection";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "TraceBumble",
      url: "https://www.tracebumble.com/",
      inLanguage: "en-US",
      description:
        "Free, ad-free printable name tracing and early learning worksheets for US parents, homeschoolers, and Pre-K/Kindergarten teachers.",
    },
    {
      "@type": "WebApplication",
      name: "TraceBumble",
      url: "https://www.tracebumble.com/",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      browserRequirements:
        "Requires JavaScript. Works on iOS Safari, Android Chrome, and Desktop browsers.",
      inLanguage: "en-US",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      audience: {
        "@type": "EducationalAudience",
        educationalRole: ["parent", "teacher"],
      },
      featureList: [
        "Custom Name Tracing Worksheets (US Letter 8.5x11)",
        "Emergency Phone Number & Home Address Safety Worksheets",
        "Pre-K Dolch & Kindergarten Sight Words Generator",
        "Single-Story Manuscript Alphabet & Numbers (1-20)",
        "Multi-Kid Classroom Batch PDF Export",
        "COPPA-Safe 100% Client-Side Processing",
      ],
      description:
        "Free, ad-free, COPPA-safe printable name tracing, emergency phone number, Pre-K sight word, and alphabet/number worksheet generator formatted for US Letter 8.5x11 paper.",
    },
    {
      "@type": "HowTo",
      name: "How to Make a Free Printable Name Tracing Worksheet",
      description:
        "Create and print a custom US Letter 8.5x11 name tracing sheet for your preschooler or kindergartener in under 30 seconds.",
      totalTime: "PT1M",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Type your child's name or pick a mode",
          text: "Enter your child's first or full name, or switch to Safety Info, Sight Words, or ABC & 123 mode.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Pick a coloring buddy and age size",
          text: "Choose a kid-friendly black-outline mascot (Bumblebee, Dino, Rocket, Unicorn, or Dump Truck) and select Ages 3–4 or Ages 5–6 line spacing.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Print or download your US Letter PDF",
          text: "Tap Print / AirPrint to print right from your iPhone, iPad, or computer, or tap Save PDF for a crisp 8.5x11 printable file.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WorksheetStudio />
      <SeoContentSection
        heading="Free Custom Name Tracing Worksheet Generator"
        subheading='Built for US parents, homeschoolers, and Pre-K & Kindergarten teachers. Create ad-free, ink-saving US Letter (8.5" × 11") handwriting sheets in seconds.'
      />
    </>
  );
}
