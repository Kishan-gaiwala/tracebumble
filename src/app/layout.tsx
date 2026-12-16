import type { Metadata, Viewport } from "next";
import "@fontsource/andika/400.css";
import "@fontsource/andika/700.css";
import "@fontsource/dancing-script/400.css";
import "@fontsource/dancing-script/700.css";
import "./globals.css";

const SITE_URL = "https://www.tracebumble.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F59E0B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "TraceBumble — Free Custom Name Tracing & Kids Printable Worksheets",
    template: "%s | TraceBumble",
  },
  description:
    "Create free custom name tracing, emergency phone number, home address, and sight word worksheets for preschool and kindergarten kids. No sign-up required—print US Letter PDFs in 10 seconds.",
  keywords: [
    "name tracing worksheet generator",
    "free printable name tracing",
    "preschool handwriting practice",
    "kindergarten sight words printable",
    "phone number tracing for kids",
    "home address practice sheet",
    "US primary lined paper printable",
    "airprint kids worksheets",
  ],
  authors: [{ name: "TraceBumble" }],
  creator: "TraceBumble",
  publisher: "TraceBumble",
  category: "Education",
  alternates: {
    canonical: "/",
  },
  other: {
    "p:domain_verify": "6ef7165071c96ad890f0969e1ba5c50e",
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "96x96" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/favicon.png", type: "image/png", sizes: "96x96" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "TraceBumble",
    title: "TraceBumble — Free Custom Name Tracing Worksheet Maker",
    description:
      "Instant, ad-free custom name tracing and early learning worksheets for kids ages 3–6. No account needed—print right from your phone or computer.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TraceBumble — Free Custom Name Tracing Worksheet Maker",
    description:
      "Create custom printable name tracing, phone number, and sight word worksheets in 10 seconds. 100% free, no login.",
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
