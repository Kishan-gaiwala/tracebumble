import type { Metadata, Viewport } from "next";
import "@fontsource/andika/400.css";
import "@fontsource/andika/700.css";
import "@fontsource/dancing-script/400.css";
import "@fontsource/dancing-script/700.css";
import "./globals.css";

const SITE_URL = "https://tracebumble.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F59E0B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Free Printable Name Tracing Worksheets | TraceBumble",
    template: "%s | TraceBumble",
  },
  description:
    "Create free, ad-free printable name tracing, emergency phone number, sight words, and ABC worksheets (US Letter 8.5×11 PDF). No sign-up, COPPA-safe.",
  keywords: [
    "free printable name tracing worksheets",
    "name tracing worksheet generator",
    "preschool name tracing printable",
    "kindergarten handwriting practice sheets",
    "emergency phone number worksheet for kids",
    "pre-k dolch sight words worksheets",
    "US primary lined paper printable",
    "homeschool handwriting worksheets",
    "custom name tracing PDF",
    "airprint kids worksheets",
  ],
  authors: [{ name: "TraceBumble" }],
  creator: "TraceBumble",
  publisher: "TraceBumble",
  category: "Education",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "TraceBumble",
    title: "Free Printable Name Tracing Worksheets for Kids | TraceBumble",
    description:
      "100% free, ad-free US Letter (8.5×11) name tracing, safety info, sight words, and alphabet worksheets. Zero sign-ups, COPPA-safe, AirPrint ready.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Printable Name Tracing Worksheets | TraceBumble",
    description:
      "Create custom US Letter tracing worksheets in seconds. Names, phone numbers, sight words & ABCs. 100% free & child-safe.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
