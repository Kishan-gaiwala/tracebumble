import type { Metadata } from "next";
import { WorksheetStudio } from "@/components/WorksheetStudio";
import { SeoContentSection } from "@/components/SeoContentSection";

export const metadata: Metadata = {
  title: "Home Address Practice Sheet for Kids — Free Printable PDF",
  description:
    "Create a free printable home address tracing worksheet for Kindergarten and Pre-K kids. 100% COPPA-safe (never sent to a server), US Letter 8.5×11 PDF & AirPrint.",
  keywords: [
    "home address practice sheet",
    "address tracing worksheet for kids",
    "teach child home address printable",
    "kindergarten safety worksheet",
    "street address handwriting practice",
  ],
  alternates: { canonical: "/home-address-practice-sheet" },
  openGraph: {
    locale: "en_US",
    type: "website",
    url: "https://tracebumble.com/home-address-practice-sheet",
    title: "Home Address Practice Sheet for Kids | TraceBumble",
    description:
      "Help kids learn and write their home street address with custom dotted tracing sheets. 100% private, ad-free, and ready for AirPrint.",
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
      name: "Home Address Practice Sheet",
      item: "https://tracebumble.com/home-address-practice-sheet",
    },
  ],
};

export default function HomeAddressPracticePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WorksheetStudio
        storageKey="tracebumble_address_v1"
        initialConfig={{
          mode: "emergency",
          emergencyFocus: "address",
          emergencyAddress: "123 Maple Street",
          mascot: "truck",
          ageGroup: "kindergarten",
          learningStyle: "progressive",
        }}
      />
      <SeoContentSection
        heading="Home Address Practice Sheets for Kindergarten & Pre-K"
        subheading="Build confidence and safety awareness by helping your child trace and memorize their street address. 100% private—nothing leaves your device."
      />
    </>
  );
}
