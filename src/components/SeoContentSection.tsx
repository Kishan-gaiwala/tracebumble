import React from "react";
import Link from "next/link";
import { ShieldCheck, Printer, Sparkles, BookOpenCheck } from "lucide-react";

export const WORKSHEET_PAGES = [
  {
    href: "/name-tracing-worksheet",
    label: "Name Tracing Worksheet",
    desc: "Preschool & Kindergarten custom name sheets",
  },
  {
    href: "/phone-number-tracing-for-kids",
    label: "Phone Number Tracing",
    desc: "Teach kids Mom & Dad's cell number",
  },
  {
    href: "/home-address-practice-sheet",
    label: "Home Address Practice",
    desc: "Safety street address tracing sheets",
  },
  {
    href: "/cursive-name-tracing-generator",
    label: "Cursive Name Tracing",
    desc: "Printable cursive handwriting sheets",
  },
  {
    href: "/sight-words-tracing-generator",
    label: "Sight Words Generator",
    desc: "Pre-K Dolch & Kindergarten word lists",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Is TraceBumble really 100% free with no sign-up or email wall?",
    a: "Yes! Unlike other worksheet generators that lock downloads behind an account wall after one or two sheets, TraceBumble is 100% free and unlimited. You never need to create an account or enter an email address.",
  },
  {
    q: "Is it safe to type my child's name, phone number, or home address?",
    a: "Yes. TraceBumble is 100% client-side and COPPA-safe. Everything is generated right inside your browser—nothing you type is ever sent to a server or stored online. You can also click 'Clear Saved Data' anytime to wipe local browser drafts.",
  },
  {
    q: "What paper size and font style do the worksheets use?",
    a: "Every sheet is formatted for standard US Letter paper (8.5\" × 11\") with authentic US Primary 3-Line Ruled Guides. We use single-story manuscript letterforms (like single-story 'a' and 'g') taught in US Pre-K and Kindergarten classrooms.",
  },
  {
    q: "Can I print directly from my iPhone or iPad using AirPrint?",
    a: "Yes! Tap 'Print / AirPrint' on your iPhone, iPad, or Android device, or tap 'Download PDF' to save a crisp 8.5\" × 11\" US Letter PDF packet for home or classroom printing.",
  },
  {
    q: "How do I make worksheets for my whole Pre-K or Kindergarten class?",
    a: "In Name Tracing mode, turn on 'Multiple Kids / Classroom Packet' and paste your student roster separated by commas. TraceBumble will instantly build a multi-page PDF packet so you can print every student's sheet at once.",
  },
];

interface SeoContentSectionProps {
  heading?: string;
  subheading?: string;
}

export function SeoContentSection({
  heading = "Free Printable Name Tracing & Early Learning Worksheets",
  subheading = 'Built for US parents, homeschoolers, and Pre-K & Kindergarten teachers. Create ad-free, ink-saving US Letter (8.5" × 11") handwriting sheets in seconds.',
}: SeoContentSectionProps) {
  return (
    <section
      aria-label="Parent and Teacher Guides"
      className="no-print border-t border-amber-200/60 bg-white py-14 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl space-y-14">
        {/* Value Proposition Grid */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            {heading}
          </h1>
          <p className="mt-3 text-base text-gray-600">{subheading}</p>
        </div>

        {/* Internal Links to Specialized Long-Tail Worksheet Tools */}
        <div className="rounded-3xl border border-amber-200/70 bg-amber-50/50 p-5 sm:p-6">
          <h2 className="text-base font-bold text-gray-900 mb-3">
            More Free Printable Worksheets for Kids
          </h2>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {WORKSHEET_PAGES.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="rounded-2xl border border-amber-200 bg-white p-3 hover:border-amber-500 hover:shadow-xs transition"
              >
                <div className="text-xs font-bold text-gray-900">
                  {p.label}
                </div>
                <div className="mt-0.5 text-[11px] text-gray-500">
                  {p.desc}
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Sparkles,
              title: "Single-Story Letters",
              text: "Uses child-friendly single-story 'a' and 'g' letterforms taught in US elementary schools.",
            },
            {
              icon: ShieldCheck,
              title: "100% COPPA-Safe",
              text: "Zero servers, zero accounts, zero tracking of your child's name, phone, or address.",
            },
            {
              icon: Printer,
              title: "Home Ink-Saver",
              text: "Crisp black outlines and light gray tracing guides—no dark backgrounds that waste ink.",
            },
            {
              icon: BookOpenCheck,
              title: "4-in-1 Life Skills",
              text: "Practice names, emergency phone & address, Pre-K Dolch sight words, and ABCs / 123s.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-gray-200 bg-[#FAF8F5] p-5"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-bold text-gray-900">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-sm text-gray-600">{card.text}</p>
              </div>
            );
          })}
        </div>

        {/* Helpful US Parent & Teacher Guides */}
        <div className="grid gap-8 md:grid-cols-3">
          <article className="space-y-2">
            <h2 className="text-lg font-bold text-gray-900">
              3 Fun Ways to Teach Your Preschooler to Write Their Name
            </h2>
            <p className="text-sm leading-relaxed text-gray-600">
              Start with big, low-pressure strokes! Let your 3- or 4-year-old trace the <strong>Bubble Letters</strong> mode with rainbow crayons before moving to dotted lines. Always celebrate effort by letting them color their mascot buddy and three stars at the bottom.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="text-lg font-bold text-gray-900">
              Why Emergency Phone Number Worksheets Matter for Kids
            </h2>
            <p className="text-sm leading-relaxed text-gray-600">
              By Kindergarten, child-safety experts recommend kids memorize one parent&apos;s cell phone number and their street address. Writing it out on our <strong>Safety Info</strong> worksheet builds muscle memory and confidence in a calm, playful way.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="text-lg font-bold text-gray-900">
              Pre-K Dolch &amp; Kindergarten Sight Words Practice
            </h2>
            <p className="text-sm leading-relaxed text-gray-600">
              Use our one-click <strong>Pre-K Dolch</strong> and <strong>Kindergarten</strong> word lists to reinforce reading and handwriting together. Each row pairs a solid model word with progressive dotted guides on authentic US 3-line primary paper.
            </p>
          </article>
        </div>

        {/* FAQ Accordion */}
        <div className="rounded-3xl border border-gray-200 bg-[#FAF8F5] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-5">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-gray-200">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group py-4 first:pt-0 last:pb-0">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-gray-900 text-sm sm:text-base list-none">
                  <span>{item.q}</span>
                  <span className="ml-4 text-amber-600 font-bold group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} TraceBumble.com • 100% Free, Ad-Free &amp; COPPA-Safe Printable Worksheets for US Families &amp; Classrooms.
          </p>
        </footer>
      </div>
    </section>
  );
}
