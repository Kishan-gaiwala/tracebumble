import type { Metadata } from "next";
import { WorksheetStudio } from "@/components/WorksheetStudio";
import { SeoContentSection } from "@/components/SeoContentSection";

export const metadata: Metadata = {
  title: "Free Cursive Name Tracing Generator — Printable PDF Worksheets",
  description:
    "Create free printable cursive name tracing worksheets on US primary lined paper. Instant 8.5×11 PDF download & AirPrint with zero sign-ups or ads.",
  keywords: [
    "cursive name tracing generator",
    "printable cursive name worksheet",
    "cursive handwriting practice sheet",
    "free cursive tracing PDF",
    "kids cursive name practice",
  ],
  alternates: { canonical: "/cursive-name-tracing-generator" },
  openGraph: {
    locale: "en_US",
    type: "website",
    url: "https://tracebumble.com/cursive-name-tracing-generator",
    title: "Free Cursive Name Tracing Generator | TraceBumble",
    description:
      "Type any name to generate a custom cursive tracing worksheet on US Letter 8.5×11 paper. 100% free, ad-free, and instant PDF.",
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
      name: "Cursive Name Tracing Generator",
      item: "https://tracebumble.com/cursive-name-tracing-generator",
    },
  ],
};

export default function CursiveNameTracingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WorksheetStudio
        storageKey="tracebumble_cursive_v1"
        initialConfig={{
          mode: "name",
          nameText: "Sophia",
          fontStyle: "cursive",
          mascot: "unicorn",
          ageGroup: "kindergarten",
          learningStyle: "progressive",
        }}
      />
      <SeoContentSection
        heading="Free Cursive Name Tracing Worksheet Generator"
        subheading="Practice smooth cursive letter connections with progressive solid-to-dotted tracing guides on US Letter (8.5×11) paper."
      />
    </>
  );
}
