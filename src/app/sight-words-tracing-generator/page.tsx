import type { Metadata } from "next";
import { WorksheetStudio } from "@/components/WorksheetStudio";
import { SeoContentSection } from "@/components/SeoContentSection";

export const metadata: Metadata = {
  title: "Sight Words Tracing Generator — Free Pre-K Dolch & Kinder PDF",
  description:
    "Generate free printable sight words tracing worksheets for Pre-K Dolch, Kindergarten, days of the week, and color words. Instant US Letter 8.5×11 PDF & AirPrint.",
  keywords: [
    "sight words tracing generator",
    "pre-k dolch sight words printable",
    "kindergarten sight words worksheet",
    "custom spelling tracing sheet",
    "free sight word handwriting PDF",
  ],
  alternates: { canonical: "/sight-words-tracing-generator" },
  openGraph: {
    locale: "en_US",
    type: "website",
    url: "https://tracebumble.com/sight-words-tracing-generator",
    title: "Sight Words Tracing Worksheet Generator | TraceBumble",
    description:
      "One-click Pre-K Dolch & Kindergarten sight word tracing sheets—or type your own weekly spelling list. Free, ad-free & AirPrint ready.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://tracebumble.com/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Sight Words Tracing Generator",
      item: "https://tracebumble.com/sight-words-tracing-generator",
    },
  ],
};

export default function SightWordsTracingPage() {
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
          sightWords: ["the", "and", "see", "can", "big", "red"],
          mascot: "dino",
          ageGroup: "kindergarten",
          learningStyle: "progressive",
        }}
      />
      <SeoContentSection
        heading="Free Sight Words & Spelling Tracing Worksheet Generator"
        subheading="Use one-click Pre-K Dolch and Kindergarten word lists—or enter your own weekly spelling words—on US primary 3-line paper."
      />
    </>
  );
}
