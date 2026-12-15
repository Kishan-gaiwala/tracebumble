import type { Metadata } from "next";
import { WorksheetStudio } from "@/components/WorksheetStudio";
import { SeoContentSection } from "@/components/SeoContentSection";

export const metadata: Metadata = {
  title: "Phone Number Tracing for Kids — Free Printable Safety Sheet",
  description:
    "Teach your 4- or 5-year-old Mom and Dad's phone number with a free printable tracing worksheet. 100% private (nothing saved online), US Letter 8.5×11 AirPrint & PDF.",
  keywords: [
    "phone number tracing for kids",
    "teach child phone number worksheet",
    "emergency phone number printable",
    "preschool safety worksheet",
    "memorize mom phone number kids",
  ],
  alternates: { canonical: "/phone-number-tracing-for-kids" },
  openGraph: {
    locale: "en_US",
    type: "website",
    url: "https://tracebumble.com/phone-number-tracing-for-kids",
    title: "Phone Number Tracing Worksheet for Kids | TraceBumble",
    description:
      "Help your preschooler or kindergartener memorize Mom or Dad's cell phone number with progressive dotted tracing lines. 100% private & free.",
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
      name: "Phone Number Tracing for Kids",
      item: "https://tracebumble.com/phone-number-tracing-for-kids",
    },
  ],
};

export default function PhoneNumberTracingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WorksheetStudio
        storageKey="tracebumble_phone_v1"
        initialConfig={{
          mode: "emergency",
          emergencyFocus: "phone",
          emergencyPhone: "(555) 234-5678",
          mascot: "bee",
          ageGroup: "preschool",
          learningStyle: "progressive",
        }}
      />
      <SeoContentSection
        heading="Phone Number Tracing Worksheets for Kids (Emergency Safety)"
        subheading="Teach your child Mom or Dad's cell phone number safely. Everything stays 100% in your browser—nothing is ever uploaded or stored online."
      />
    </>
  );
}
