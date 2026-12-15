import type { Metadata } from "next";
import { WorksheetStudio } from "@/components/WorksheetStudio";
import { SeoContentSection } from "@/components/SeoContentSection";

export const metadata: Metadata = {
  title: "Free Printable Name Tracing Worksheet for Kids (No Sign-Up)",
  description:
    "Make a custom printable name tracing worksheet in seconds. US Letter 8.5×11 PDF & AirPrint with cute dino & unicorn coloring buddies. 100% free, no email needed.",
  keywords: [
    "name tracing worksheet",
    "printable name tracing worksheet",
    "preschool name tracing sheet",
    "kindergarten name writing practice",
    "free name tracing PDF",
  ],
  alternates: { canonical: "/name-tracing-worksheet" },
  openGraph: {
    locale: "en_US",
    type: "website",
    url: "https://tracebumble.com/name-tracing-worksheet",
    title: "Free Printable Name Tracing Worksheet for Kids | TraceBumble",
    description:
      "Type your child's name and print a custom US Letter 8.5×11 tracing sheet with a dinosaur, unicorn, or bumblebee coloring buddy. Zero sign-ups.",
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
      name: "Name Tracing Worksheet",
      item: "https://tracebumble.com/name-tracing-worksheet",
    },
  ],
};

export default function NameTracingWorksheetPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WorksheetStudio
        storageKey="tracebumble_name_v1"
        initialConfig={{
          mode: "name",
          nameText: "Emma",
          mascot: "unicorn",
          ageGroup: "preschool",
          learningStyle: "progressive",
        }}
      />
      <SeoContentSection
        heading="Free Printable Name Tracing Worksheet for Preschool & Kindergarten"
        subheading="Type your child's name above, pick a dinosaur or unicorn coloring buddy, and print on standard US Letter (8.5×11) paper in seconds."
      />
    </>
  );
}
