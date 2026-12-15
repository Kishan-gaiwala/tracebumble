import type { Metadata } from "next";
import { WorksheetStudio } from "@/components/WorksheetStudio";
import { SeoContentSection } from "@/components/SeoContentSection";

export const metadata: Metadata = {
  title: "Custom Pre-K & Kindergarten Sight Words Tracing Generator",
  description:
    "Generate free printable sight words tracing worksheets for Pre-K Dolch, Kindergarten, days of the week, and color words. Instant US Letter 8.5×11 PDF & AirPrint.",
  keywords: [
    "kindergarten sight words tracing generator",
    "sight words tracing",
    "pre-k dolch sight words printable",
    "kindergarten sight words worksheet",
    "free sight word handwriting PDF",
  ],
  alternates: { canonical: "/sight-words-tracing" },
  openGraph: {
    locale: "en_US",
    type: "website",
    url: "https://www.tracebumble.com/sight-words-tracing",
    title: "Custom Pre-K & Kindergarten Sight Words Tracing Generator | TraceBumble",
    description:
      "One-click Pre-K Dolch & Kindergarten sight word tracing sheets—or type your own weekly spelling list. Free, ad-free & AirPrint ready.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.tracebumble.com/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Sight Words Tracing",
      item: "https://www.tracebumble.com/sight-words-tracing",
    },
  ],
};

export default function SightWordsTracingSpecPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WorksheetStudio
        storageKey="tracebumble_sightwords_v1"
        initialConfig={{
          mode: "sightwords",
          sightWords: ["the", "and", "see", "you"],
          mascot: "dino",
          ageGroup: "kindergarten",
          learningStyle: "progressive",
        }}
      />
      <SeoContentSection
        heading="Custom Pre-K & Kindergarten Sight Words Tracing Generator"
        subheading="Use one-click Pre-K Dolch and Kindergarten word lists—or enter your own weekly spelling words—on US primary 3-line paper."
      />
    </>
  );
}
