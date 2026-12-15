"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Printer,
  Download,
  Sparkles,
  Phone,
  BookOpen,
  Type,
  Users,
  Trash2,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Check,
  ShieldCheck,
} from "lucide-react";
import type {
  AgeGroup,
  EmergencyFocus,
  FontStyle,
  GuideStyle,
  LearningStyle,
  MascotId,
  WorksheetConfig,
  WorksheetMode,
} from "@/types/worksheet";
import {
  ALPHABET_PRESETS,
  MASCOT_OPTIONS,
  SAMPLE_NAME_CHIPS,
  SIGHT_WORD_PRESETS,
} from "@/data/presets";
import { MascotArtwork, MascotThumbnail } from "./Mascots";
import { WorksheetSvg } from "./WorksheetSvg";
import { downloadWorksheetsPdf } from "@/lib/pdfExport";

const STORAGE_KEY = "tracebumble_draft_v1";

const DEFAULT_CONFIG: WorksheetConfig = {
  mode: "name",
  nameText: "Emma",
  emergencyPhone: "(555) 234-5678",
  emergencyAddress: "123 Maple Street",
  emergencyFocus: "both",
  sightWords: ["the", "and", "see", "can", "big", "red"],
  alphabetSelection: "Aa",
  learningStyle: "progressive",
  ageGroup: "preschool",
  guideStyle: "us-color",
  mascot: "bee",
  fontStyle: "manuscript",
  batchMode: false,
  batchNames: ["Emma", "Noah", "Olivia"],
};

interface WorksheetStudioProps {
  initialConfig?: Partial<WorksheetConfig>;
  storageKey?: string;
}

export function WorksheetStudio({
  initialConfig,
  storageKey = STORAGE_KEY,
}: WorksheetStudioProps) {
  const mergedDefault: WorksheetConfig = {
    ...DEFAULT_CONFIG,
    ...initialConfig,
  };
  const [config, setConfig] = useState<WorksheetConfig>(mergedDefault);
  const [batchInput, setBatchInput] = useState("Emma, Noah, Olivia");
  const [activeBatchIdx, setActiveBatchIdx] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [mobileControlsOpen, setMobileControlsOpen] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [clearedNotice, setClearedNotice] = useState(false);

  const printContainerRef = useRef<HTMLDivElement>(null);

  // Load saved local draft on mount (100% localStorage, zero network)
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const saved = window.localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<WorksheetConfig>;
          setConfig((prev) => ({ ...prev, ...parsed }));
          if (parsed.batchNames && parsed.batchNames.length > 0) {
            setBatchInput(parsed.batchNames.join(", "));
          }
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => {
      active = false;
    };
  }, [storageKey]);

  // Save draft locally on change
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(config));
    } catch {
      // Ignore storage errors
    }
  }, [config, storageKey]);

  const batchList =
    config.mode === "name" && config.batchMode
      ? batchInput
          .split(/[,\n]+/)
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

  const pagesToRender =
    batchList.length > 0 ? batchList : [undefined];

  const safeBatchIdx = Math.min(activeBatchIdx, pagesToRender.length - 1);

  const handleModeChange = (mode: WorksheetMode) => {
    setConfig((prev) => ({ ...prev, mode }));
    setActiveBatchIdx(0);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (!printContainerRef.current) return;
    setIsExporting(true);
    try {
      const svgs = Array.from(
        printContainerRef.current.querySelectorAll("svg.worksheet-print-svg")
      ) as SVGSVGElement[];
      if (svgs.length > 0) {
        const label =
          config.mode === "name"
            ? config.batchMode
              ? "TraceBumble-Class-Packet"
              : `TraceBumble-${(config.nameText || "Name").replace(/\s+/g, "-")}`
            : `TraceBumble-${config.mode}`;
        await downloadWorksheetsPdf(svgs, `${label}.pdf`);
      }
    } finally {
      setIsExporting(false);
    }
  };

  const handleClearSavedData = () => {
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore
    }
    setConfig(mergedDefault);
    setBatchInput("Emma, Noah, Olivia");
    setActiveBatchIdx(0);
    setClearedNotice(true);
    setTimeout(() => setClearedNotice(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-gray-900">
      {/* Top Brand & Trust Bar (hidden during print) */}
      <header className="no-print border-b border-amber-200/70 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 border-2 border-amber-400 shadow-xs group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 100 100" className="w-8 h-8" aria-hidden="true">
                <MascotArtwork mascot="bee" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Trace<span className="text-amber-500">Bumble</span>
              </span>
              <p className="text-xs text-gray-600">
                Free Printable Tracing Worksheets for Kids
              </p>
            </div>
          </Link>

          {/* Trust Signals Above the Fold */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-gray-700">
            <span className="inline-flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-emerald-600" /> 100% Free
            </span>
            <span className="inline-flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-emerald-600" /> No Sign-Up
            </span>
            <span className="inline-flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-emerald-600" /> US Letter 8.5&quot;×11&quot;
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Child-Safe (Nothing Saved Online)
            </span>
          </div>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main className="no-print mx-auto max-w-7xl px-4 pt-4 pb-24 sm:px-6 lg:pb-10">
        {/* Big Kid-Friendly Mode Pills */}
        <nav
          aria-label="Worksheet Modes"
          className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {[
            {
              id: "name" as WorksheetMode,
              label: "Name Tracing",
              sub: "First or full name",
              icon: Sparkles,
            },
            {
              id: "emergency" as WorksheetMode,
              label: "Safety Info",
              sub: "Phone & address",
              icon: Phone,
            },
            {
              id: "sightwords" as WorksheetMode,
              label: "Sight Words",
              sub: "Pre-K & Kinder",
              icon: BookOpen,
            },
            {
              id: "alphabet" as WorksheetMode,
              label: "ABC & 123",
              sub: "Letters & numbers",
              icon: Type,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = config.mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleModeChange(item.id)}
                className={`flex items-center gap-3 rounded-2xl border-2 px-3.5 py-3 text-left transition-all cursor-pointer ${
                  active
                    ? "border-amber-500 bg-amber-50 shadow-sm"
                    : "border-gray-200 bg-white hover:border-amber-300 hover:bg-amber-50/40"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    active
                      ? "bg-amber-500 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-gray-900 truncate">
                    {item.label}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {item.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Responsive Split View: Left Customizer + Right Paper Canvas */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Left Panel (380px on Desktop, Collapsible on Mobile) */}
          <section
            aria-label="Worksheet Controls"
            className="w-full lg:w-[380px] lg:shrink-0 lg:sticky lg:top-4 rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 shadow-xs"
          >
            {/* Mobile Collapse Header */}
            <button
              type="button"
              onClick={() => setMobileControlsOpen((v) => !v)}
              className="flex w-full items-center justify-between lg:hidden pb-2 font-bold text-gray-900"
            >
              <span className="flex items-center gap-2 text-base">
                <SlidersHorizontal className="h-4 w-4 text-amber-500" />
                Customize Worksheet
              </span>
              {mobileControlsOpen ? (
                <ChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </button>

            <div
              className={`space-y-5 ${
                mobileControlsOpen ? "block" : "hidden lg:block"
              }`}
            >
              {/* 1. Primary Text Input per Mode */}
              {config.mode === "name" && (
                <div>
                  <label
                    htmlFor="kid-name-input"
                    className="block text-sm font-bold text-gray-800 mb-1.5"
                  >
                    1. Type a Child&apos;s Name
                  </label>
                  <input
                    id="kid-name-input"
                    type="text"
                    value={config.nameText}
                    disabled={config.batchMode}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        nameText: e.target.value,
                      }))
                    }
                    placeholder="e.g. Emma"
                    className="w-full rounded-2xl border-2 border-gray-200 px-4 py-3 text-lg font-bold text-gray-900 focus:border-amber-500 focus:outline-none disabled:bg-gray-100 disabled:text-gray-400"
                  />

                  {/* One-click Sample Chips */}
                  {!config.batchMode && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="text-xs text-gray-500 self-center mr-1">
                        Try:
                      </span>
                      {SAMPLE_NAME_CHIPS.map((sample) => (
                        <button
                          key={sample}
                          type="button"
                          onClick={() =>
                            setConfig((prev) => ({ ...prev, nameText: sample }))
                          }
                          className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                            config.nameText === sample
                              ? "bg-amber-500 text-white"
                              : "bg-amber-50 text-amber-900 hover:bg-amber-100"
                          }`}
                        >
                          {sample}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Batch / Classroom Toggle */}
                  <div className="mt-3 rounded-2xl bg-gray-50 p-3 border border-gray-200/80">
                    <button
                      type="button"
                      onClick={() => {
                        setConfig((prev) => ({
                          ...prev,
                          batchMode: !prev.batchMode,
                        }));
                        setActiveBatchIdx(0);
                      }}
                      className="flex w-full items-center justify-between text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-2 text-xs font-bold text-gray-800">
                        <Users className="h-4 w-4 text-blue-600" />
                        Multiple Kids / Classroom Packet
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          config.batchMode
                            ? "bg-blue-600 text-white"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {config.batchMode ? "ON" : "OFF"}
                      </span>
                    </button>

                    {config.batchMode && (
                      <div className="mt-2.5">
                        <textarea
                          rows={2}
                          value={batchInput}
                          onChange={(e) => {
                            setBatchInput(e.target.value);
                            setActiveBatchIdx(0);
                          }}
                          placeholder="Emma, Noah, Olivia, Mason"
                          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                        />
                        <p className="mt-1 text-[11px] text-gray-500">
                          Separate names with commas. Exports as one{" "}
                          {Math.max(1, batchList.length)}-page PDF!
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {config.mode === "emergency" && (
                <div className="space-y-3">
                  <div>
                    <span className="block text-xs font-bold text-gray-700 mb-1.5">
                      Practice Focus
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: "both" as EmergencyFocus, label: "Phone + Addr" },
                        { id: "phone" as EmergencyFocus, label: "Phone Only" },
                        { id: "address" as EmergencyFocus, label: "Address Only" },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() =>
                            setConfig((prev) => ({
                              ...prev,
                              emergencyFocus: f.id,
                            }))
                          }
                          className={`rounded-xl border py-1.5 px-1 text-[11px] font-bold transition cursor-pointer ${
                            (config.emergencyFocus ?? "both") === f.id
                              ? "border-amber-500 bg-amber-50 text-amber-950"
                              : "border-gray-200 bg-white text-gray-700"
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {(config.emergencyFocus ?? "both") !== "address" && (
                    <div>
                      <label
                        htmlFor="phone-input"
                        className="block text-sm font-bold text-gray-800 mb-1"
                      >
                        Mom or Dad&apos;s Phone Number
                      </label>
                      <input
                        id="phone-input"
                        type="text"
                        value={config.emergencyPhone}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            emergencyPhone: e.target.value,
                          }))
                        }
                        placeholder="(555) 234-5678"
                        className="w-full rounded-2xl border-2 border-gray-200 px-4 py-2.5 text-base font-bold text-gray-900 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  )}
                  {(config.emergencyFocus ?? "both") !== "phone" && (
                    <div>
                      <label
                        htmlFor="address-input"
                        className="block text-sm font-bold text-gray-800 mb-1"
                      >
                        Home Street Address
                      </label>
                      <input
                        id="address-input"
                        type="text"
                        value={config.emergencyAddress}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            emergencyAddress: e.target.value,
                          }))
                        }
                        placeholder="123 Maple Street"
                        className="w-full rounded-2xl border-2 border-gray-200 px-4 py-2.5 text-base font-bold text-gray-900 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              )}

              {config.mode === "sightwords" && (
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1.5">
                    1. Pick a US Word List or Type Words
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {SIGHT_WORD_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({
                            ...prev,
                            sightWords: preset.words,
                          }))
                        }
                        className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={config.sightWords.join(", ")}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        sightWords: e.target.value
                          .split(",")
                          .map((w) => w.trim())
                          .slice(0, 7),
                      }))
                    }
                    placeholder="the, and, see, can, big, red"
                    className="w-full rounded-2xl border-2 border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-900 focus:border-amber-500 focus:outline-none"
                  />
                  <p className="mt-1 text-[11px] text-gray-500">
                    Up to 6–7 words separated by commas.
                  </p>
                </div>
              )}

              {config.mode === "alphabet" && (
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1.5">
                    1. Choose Letter or Numbers
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {ALPHABET_PRESETS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({
                            ...prev,
                            alphabetSelection: item.value,
                          }))
                        }
                        className={`rounded-xl border-2 py-2 text-sm font-bold transition cursor-pointer ${
                          config.alphabetSelection === item.value
                            ? "border-amber-500 bg-amber-50 text-amber-950"
                            : "border-gray-200 bg-white text-gray-700 hover:border-amber-300"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. Kid-Friendly Visual Coloring Mascot Picker */}
              <div>
                <span className="block text-sm font-bold text-gray-800 mb-2">
                  2. Pick a Coloring Buddy
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {MASCOT_OPTIONS.map((m) => {
                    const selected = config.mascot === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({
                            ...prev,
                            mascot: m.id as MascotId,
                          }))
                        }
                        className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-2 transition cursor-pointer ${
                          selected
                            ? "border-amber-500 bg-amber-50 shadow-xs"
                            : "border-gray-200 bg-white hover:border-amber-300"
                        }`}
                      >
                        <MascotThumbnail mascot={m.id} />
                        <span className="text-[11px] font-semibold text-gray-800">
                          {m.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Simple Age & Skill Level */}
              <div>
                <span className="block text-sm font-bold text-gray-800 mb-2">
                  3. Child&apos;s Age &amp; Line Size
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      id: "preschool" as AgeGroup,
                      title: "Ages 3–4",
                      desc: "Big lines (5 rows)",
                    },
                    {
                      id: "kindergarten" as AgeGroup,
                      title: "Ages 5–6",
                      desc: "Standard (7 rows)",
                    },
                  ].map((age) => {
                    const active = config.ageGroup === age.id;
                    return (
                      <button
                        key={age.id}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({ ...prev, ageGroup: age.id }))
                        }
                        className={`rounded-2xl border-2 p-2.5 text-left transition cursor-pointer ${
                          active
                            ? "border-amber-500 bg-amber-50"
                            : "border-gray-200 bg-white hover:border-amber-300"
                        }`}
                      >
                        <div className="text-sm font-bold text-gray-900">
                          {age.title}
                        </div>
                        <div className="text-[11px] text-gray-500">
                          {age.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Tracing Style & Line Colors (Simple Accordion so UI stays super clean for kids) */}
              <div className="border-t border-gray-100 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAdvanced((v) => !v)}
                  className="flex w-full items-center justify-between text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer"
                >
                  <span>Tracing &amp; Line Style Options</span>
                  {showAdvanced ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>

                {showAdvanced && (
                  <div className="mt-3 space-y-3">
                    {config.mode === "name" && (
                      <div>
                        <span className="block text-xs font-bold text-gray-700 mb-1.5">
                          Letter Style
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {[
                            { id: "manuscript" as FontStyle, label: "Print (Manuscript)" },
                            { id: "cursive" as FontStyle, label: "Cursive" },
                          ].map((fs) => (
                            <button
                              key={fs.id}
                              type="button"
                              onClick={() =>
                                setConfig((prev) => ({
                                  ...prev,
                                  fontStyle: fs.id,
                                }))
                              }
                              className={`rounded-xl border py-2 px-1 text-[11px] font-bold transition cursor-pointer ${
                                (config.fontStyle ?? "manuscript") === fs.id
                                  ? "border-blue-600 bg-blue-50 text-blue-800"
                                  : "border-gray-200 bg-white text-gray-700"
                              }`}
                            >
                              {fs.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <span className="block text-xs font-bold text-gray-700 mb-1.5">
                        Tracing Mode
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: "progressive" as LearningStyle, label: "Step-by-Step" },
                          { id: "dotted" as LearningStyle, label: "All Dotted" },
                          { id: "bubble" as LearningStyle, label: "Bubble Color" },
                        ].map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() =>
                              setConfig((prev) => ({
                                ...prev,
                                learningStyle: st.id,
                              }))
                            }
                            className={`rounded-xl border py-2 px-1 text-[11px] font-bold transition cursor-pointer ${
                              config.learningStyle === st.id
                                ? "border-blue-600 bg-blue-50 text-blue-800"
                                : "border-gray-200 bg-white text-gray-700"
                            }`}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-bold text-gray-700 mb-1.5">
                        Ruled Lines
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: "us-color" as GuideStyle, label: "Red & Blue" },
                          { id: "us-gray" as GuideStyle, label: "Grayscale" },
                          { id: "baseline" as GuideStyle, label: "Simple Line" },
                        ].map((g) => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() =>
                              setConfig((prev) => ({
                                ...prev,
                                guideStyle: g.id,
                              }))
                            }
                            className={`rounded-xl border py-2 px-1 text-[11px] font-bold transition cursor-pointer ${
                              config.guideStyle === g.id
                                ? "border-blue-600 bg-blue-50 text-blue-800"
                                : "border-gray-200 bg-white text-gray-700"
                            }`}
                          >
                            {g.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Desktop Action Buttons */}
              <div className="hidden lg:grid grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 active:scale-[0.99] transition cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Print Sheet
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isExporting}
                  className="flex items-center justify-center gap-2 rounded-2xl border-2 border-blue-600 bg-white px-4 py-3.5 text-sm font-bold text-blue-700 hover:bg-blue-50 active:scale-[0.99] transition disabled:opacity-60 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  {isExporting ? "Saving..." : "Save PDF"}
                </button>
              </div>

              {/* COPPA-Safe Clear Saved Data */}
              <div className="flex items-center justify-between pt-1 text-[11px] text-gray-500">
                <span>Saved only on this device</span>
                <button
                  type="button"
                  onClick={handleClearSavedData}
                  className="inline-flex items-center gap-1 font-semibold text-gray-600 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                  {clearedNotice ? "Cleared!" : "Clear Saved Data"}
                </button>
              </div>
            </div>
          </section>

          {/* Right Panel: Live 8.5x11 Paper Preview */}
          <section
            aria-label="Live Worksheet Preview"
            className="flex-1 flex flex-col items-center"
          >
            {/* Batch Page Switcher when >1 page */}
            {pagesToRender.length > 1 && (
              <div className="mb-3 flex items-center gap-3 rounded-full bg-white border border-gray-200 px-4 py-1.5 shadow-xs">
                <button
                  type="button"
                  onClick={() =>
                    setActiveBatchIdx((i) => Math.max(0, i - 1))
                  }
                  disabled={safeBatchIdx === 0}
                  className="p-1 text-gray-600 hover:text-gray-900 disabled:opacity-30 cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-bold text-gray-800">
                  Page {safeBatchIdx + 1} of {pagesToRender.length} (
                  {pagesToRender[safeBatchIdx]})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveBatchIdx((i) =>
                      Math.min(pagesToRender.length - 1, i + 1)
                    )
                  }
                  disabled={safeBatchIdx === pagesToRender.length - 1}
                  className="p-1 text-gray-600 hover:text-gray-900 disabled:opacity-30 cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* 8.5:11 Paper Sheet Canvas */}
            <div className="w-full max-w-[680px] rounded-lg bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] ring-1 ring-gray-200/80 overflow-hidden">
              <WorksheetSvg
                config={config}
                nameOverride={pagesToRender[safeBatchIdx]}
              />
            </div>

            <p className="mt-3 text-center text-xs text-gray-500">
              US Letter (8.5&quot; × 11&quot;) • Ink-saving black outlines • Ready for AirPrint &amp; home printers
            </p>
          </section>
        </div>
      </main>

      {/* Mobile / iPad Fixed Bottom Action Bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur-md px-4 py-3 lg:hidden">
        <div className="mx-auto flex max-w-lg gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-sm active:scale-[0.99]"
          >
            <Printer className="h-4 w-4" />
            Print / AirPrint
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isExporting}
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl border-2 border-blue-600 bg-white py-3.5 text-sm font-bold text-blue-700 active:scale-[0.99] disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {isExporting ? "Saving..." : "Download PDF"}
          </button>
        </div>
      </div>

      {/* Print-Only & PDF-Export Container (Renders ALL pages cleanly at 8.5in x 11in) */}
      <div
        ref={printContainerRef}
        className="print-only-container"
        aria-hidden="true"
      >
        {pagesToRender.map((pageName, idx) => (
          <div key={idx} className="print-page">
            <WorksheetSvg
              config={config}
              nameOverride={pageName}
              className="worksheet-print-svg"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
