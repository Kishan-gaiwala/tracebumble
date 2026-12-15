import React from "react";
import type { WorksheetConfig, LearningStyle } from "@/types/worksheet";
import { MascotArtwork } from "./Mascots";

interface WorksheetSvgProps {
  config: WorksheetConfig;
  /** Optional name override when rendering a batch page */
  nameOverride?: string;
  /** Optional id for SVG export */
  svgId?: string;
  className?: string;
}

type RowRenderType = "solid" | "dotted" | "light-dotted" | "bubble" | "blank";

interface RowSpec {
  label?: string;
  segments: {
    text: string;
    style: RowRenderType;
    x: number;
  }[];
  fontSize: number;
  showStartHint?: boolean;
}

const PAGE_W = 816; // 8.5 in at 96 dpi
const PAGE_H = 1056; // 11 in at 96 dpi
const MARGIN_X = 54;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 708

function estimateTextWidth(text: string, fontSize: number): number {
  // Average glyph advance for Andika is ~0.56 * fontSize
  return text.length * fontSize * 0.56;
}

function fitFontSize(text: string, baseFontSize: number, maxWidth: number): number {
  const est = estimateTextWidth(text, baseFontSize);
  if (est <= maxWidth) return baseFontSize;
  const scaled = Math.floor((maxWidth / est) * baseFontSize);
  return Math.max(24, scaled);
}

function getRowStyle(
  rowIndex: number,
  learningStyle: LearningStyle
): RowRenderType {
  if (learningStyle === "bubble") return "bubble";
  if (learningStyle === "dotted") return "dotted";
  // Progressive (Recommended):
  if (rowIndex === 0) return "solid";
  if (rowIndex === 1 || rowIndex === 2) return "dotted";
  if (rowIndex === 3 || rowIndex === 4) return "light-dotted";
  return "blank";
}

function buildRows(
  config: WorksheetConfig,
  rowCount: number,
  baseFontSize: number,
  nameOverride?: string
): RowSpec[] {
  const rows: RowSpec[] = [];

  if (config.mode === "name") {
    const rawName = (nameOverride ?? config.nameText).trim() || "Emma";
    const repeatCount = rawName.length <= 5 ? 3 : rawName.length <= 9 ? 2 : 1;
    const combined = Array(repeatCount).fill(rawName).join("   ");
    const fontSize = fitFontSize(combined, baseFontSize, CONTENT_W - 16);

    for (let i = 0; i < rowCount; i++) {
      const style = getRowStyle(i, config.learningStyle);
      rows.push({
        fontSize,
        showStartHint: i === 0 || i === 1,
        segments:
          style === "blank"
            ? []
            : [{ text: combined, style, x: MARGIN_X + 10 }],
      });
    }
    return rows;
  }

  if (config.mode === "emergency") {
    const phone = config.emergencyPhone.trim() || "(555) 234-5678";
    const address = config.emergencyAddress.trim() || "123 Maple Street";
    const phoneFont = fitFontSize(phone, baseFontSize * 0.92, CONTENT_W - 16);
    const addrFont = fitFontSize(address, baseFontSize * 0.86, CONTENT_W - 16);
    const focus = config.emergencyFocus ?? "both";

    if (focus === "phone") {
      for (let i = 0; i < rowCount; i++) {
        const style = getRowStyle(i, config.learningStyle);
        rows.push({
          label:
            i === 0
              ? "Mom or Dad's Phone Number (Model)"
              : style === "blank"
              ? "Write Phone Number Yourself"
              : "Trace Phone Number",
          fontSize: phoneFont,
          showStartHint: i === 0 || i === 1,
          segments:
            style === "blank" ? [] : [{ text: phone, style, x: MARGIN_X + 10 }],
        });
      }
      return rows;
    }

    if (focus === "address") {
      for (let i = 0; i < rowCount; i++) {
        const style = getRowStyle(i, config.learningStyle);
        rows.push({
          label:
            i === 0
              ? "My Home Street Address (Model)"
              : style === "blank"
              ? "Write Home Address Yourself"
              : "Trace Home Address",
          fontSize: addrFont,
          showStartHint: i === 0 || i === 1,
          segments:
            style === "blank" ? [] : [{ text: address, style, x: MARGIN_X + 10 }],
        });
      }
      return rows;
    }

    const schedule: { label: string; text: string; fontSize: number; style: RowRenderType }[] = [
      {
        label: "Phone Number (Model)",
        text: phone,
        fontSize: phoneFont,
        style: config.learningStyle === "bubble" ? "bubble" : "solid",
      },
      {
        label: "Trace Phone Number",
        text: phone,
        fontSize: phoneFont,
        style: config.learningStyle === "bubble" ? "bubble" : "dotted",
      },
      {
        label: "Home Address (Model)",
        text: address,
        fontSize: addrFont,
        style: config.learningStyle === "bubble" ? "bubble" : "solid",
      },
      {
        label: "Trace Home Address",
        text: address,
        fontSize: addrFont,
        style: config.learningStyle === "bubble" ? "bubble" : "dotted",
      },
      {
        label: "Write Phone Number Yourself",
        text: phone,
        fontSize: phoneFont,
        style: config.learningStyle === "progressive" ? "blank" : config.learningStyle === "bubble" ? "bubble" : "light-dotted",
      },
      {
        label: "Trace Address Again",
        text: address,
        fontSize: addrFont,
        style: config.learningStyle === "bubble" ? "bubble" : "light-dotted",
      },
      {
        label: "Write Home Address Yourself",
        text: address,
        fontSize: addrFont,
        style: config.learningStyle === "progressive" ? "blank" : config.learningStyle === "bubble" ? "bubble" : "dotted",
      },
    ];

    for (let i = 0; i < rowCount; i++) {
      const item = schedule[i % schedule.length];
      rows.push({
        label: item.label,
        fontSize: item.fontSize,
        showStartHint: i === 0 || i === 2,
        segments:
          item.style === "blank"
            ? []
            : [{ text: item.text, style: item.style, x: MARGIN_X + 10 }],
      });
    }
    return rows;
  }

  if (config.mode === "sightwords") {
    const words =
      config.sightWords.filter((w) => w.trim().length > 0).length > 0
        ? config.sightWords.filter((w) => w.trim().length > 0)
        : ["the", "and", "see", "can", "big", "red"];

    for (let i = 0; i < rowCount; i++) {
      if (i >= words.length) {
        rows.push({ fontSize: baseFontSize, segments: [] });
        continue;
      }
      const word = words[i].trim();
      const colWidth = CONTENT_W / 3;
      const fontSize = fitFontSize(word, baseFontSize * 0.9, colWidth - 18);

      if (config.learningStyle === "bubble") {
        rows.push({
          fontSize,
          showStartHint: i === 0,
          segments: [
            { text: word, style: "bubble", x: MARGIN_X + 10 },
            { text: word, style: "bubble", x: MARGIN_X + colWidth + 10 },
            { text: word, style: "bubble", x: MARGIN_X + colWidth * 2 + 10 },
          ],
        });
      } else if (config.learningStyle === "dotted") {
        rows.push({
          fontSize,
          showStartHint: i === 0,
          segments: [
            { text: word, style: "dotted", x: MARGIN_X + 10 },
            { text: word, style: "dotted", x: MARGIN_X + colWidth + 10 },
            { text: word, style: "dotted", x: MARGIN_X + colWidth * 2 + 10 },
          ],
        });
      } else {
        // Progressive per row: Solid -> Dotted -> Light Dotted
        rows.push({
          fontSize,
          showStartHint: i === 0,
          segments: [
            { text: word, style: "solid", x: MARGIN_X + 10 },
            { text: word, style: "dotted", x: MARGIN_X + colWidth + 10 },
            { text: word, style: "light-dotted", x: MARGIN_X + colWidth * 2 + 10 },
          ],
        });
      }
    }
    return rows;
  }

  // Alphabet & Numbers mode
  const sel = config.alphabetSelection || "Aa";
  if (sel === "1-10" || sel === "11-20") {
    const lineA = sel === "1-10" ? "1  2  3  4  5" : "11  12  13  14  15";
    const lineB = sel === "1-10" ? "6  7  8  9  10" : "16  17  18  19  20";
    const fontSize = fitFontSize(lineB, baseFontSize * 0.92, CONTENT_W - 16);
    for (let i = 0; i < rowCount; i++) {
      const style = getRowStyle(i, config.learningStyle);
      const text = i % 2 === 0 ? lineA : lineB;
      rows.push({
        fontSize,
        showStartHint: i === 0,
        segments:
          style === "blank" ? [] : [{ text, style, x: MARGIN_X + 10 }],
      });
    }
    return rows;
  }

  if (sel === "A-Z") {
    const lines = [
      "A  B  C  D  E  F  G",
      "H  I  J  K  L  M  N",
      "O  P  Q  R  S  T  U",
      "V  W  X  Y  Z",
    ];
    const fontSize = fitFontSize(lines[0], baseFontSize * 0.88, CONTENT_W - 16);
    for (let i = 0; i < rowCount; i++) {
      const text = lines[i % lines.length];
      const style: RowRenderType =
        config.learningStyle === "bubble"
          ? "bubble"
          : i < 4
          ? "dotted"
          : "blank";
      rows.push({
        fontSize,
        showStartHint: i === 0,
        segments:
          style === "blank" ? [] : [{ text, style, x: MARGIN_X + 10 }],
      });
    }
    return rows;
  }

  // Single-letter practice e.g. "Aa"
  const repeated = `${sel}    ${sel}    ${sel}    ${sel}`;
  const fontSize = fitFontSize(repeated, baseFontSize, CONTENT_W - 16);
  for (let i = 0; i < rowCount; i++) {
    const style = getRowStyle(i, config.learningStyle);
    rows.push({
      fontSize,
      showStartHint: i === 0 || i === 1,
      segments:
        style === "blank" ? [] : [{ text: repeated, style, x: MARGIN_X + 10 }],
    });
  }
  return rows;
}

export function WorksheetSvg({
  config,
  nameOverride,
  svgId,
  className = "",
}: WorksheetSvgProps) {
  const isPreschool = config.ageGroup === "preschool";
  const rowCount = isPreschool ? 5 : 7;
  const rowHeight = isPreschool ? 86 : 62;
  const rowGap = isPreschool ? 68 : 44;
  const baseFontSize = isPreschool ? 70 : 50;
  const startY = 178;

  const rows = buildRows(config, rowCount, baseFontSize, nameOverride);

  const isCursive = config.mode === "name" && config.fontStyle === "cursive";

  const headerTitle =
    config.mode === "name"
      ? isCursive
        ? "Cursive Name Tracing"
        : "My Name Tracing Practice"
      : config.mode === "emergency"
      ? config.emergencyFocus === "phone"
        ? "My Emergency Phone Number"
        : config.emergencyFocus === "address"
        ? "My Home Address Practice"
        : "My Safety Info"
      : config.mode === "sightwords"
      ? "Sight Words & Spelling"
      : "Alphabet & Numbers";

  const headerSubtitle =
    config.mode === "name"
      ? isCursive
        ? "Trace the cursive letters smoothly, then write your name!"
        : "Trace the letters slowly, then write your name on the blank lines!"
      : config.mode === "emergency"
      ? config.emergencyFocus === "phone"
        ? "Practice memorizing Mom or Dad's phone number for emergencies."
        : config.emergencyFocus === "address"
        ? "Practice writing and memorizing your home street address."
        : "Practice memorizing Mom or Dad's phone number and your home address."
      : config.mode === "sightwords"
      ? "Say each word out loud, trace it neatly, and practice!"
      : "Start at the dot and follow the lines carefully.";

  const topLineColor =
    config.guideStyle === "us-color"
      ? "#93C5FD"
      : config.guideStyle === "us-gray"
      ? "#9CA3AF"
      : "transparent";

  const midLineColor =
    config.guideStyle === "us-color"
      ? "#FCA5A5"
      : config.guideStyle === "us-gray"
      ? "#9CA3AF"
      : "transparent";

  const baseLineColor = "#374151";

  return (
    <svg
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${PAGE_W} ${PAGE_H}`}
      className={`w-full h-auto bg-white select-none ${className}`}
      role="img"
      aria-label={`${headerTitle} printable worksheet`}
    >
      {/* Pure White Page Background */}
      <rect x="0" y="0" width={PAGE_W} height={PAGE_H} fill="#FFFFFF" />

      {/* Header Section */}
      <g>
        {config.mode === "emergency" && (
          <g>
            <rect
              x={MARGIN_X}
              y={36}
              width="126"
              height="24"
              rx="12"
              fill="none"
              stroke="#111827"
              strokeWidth="1.6"
            />
            <text
              x={MARGIN_X + 63}
              y={52}
              textAnchor="middle"
              fontFamily="'Andika', sans-serif"
              fontSize="12"
              fontWeight="700"
              fill="#111827"
            >
              SAFETY BADGE
            </text>
          </g>
        )}

        <text
          x={MARGIN_X}
          y={config.mode === "emergency" ? 86 : 68}
          fontFamily="'Andika', sans-serif"
          fontSize="28"
          fontWeight="700"
          fill="#111827"
        >
          {headerTitle}
        </text>

        <text
          x={MARGIN_X}
          y={config.mode === "emergency" ? 110 : 94}
          fontFamily="'Andika', sans-serif"
          fontSize="13.5"
          fill="#4B5563"
        >
          {headerSubtitle}
        </text>

        {/* Name & Date line (auto-hidden in Name Tracing mode so it's not redundant) */}
        {config.mode !== "name" && (
          <g fontFamily="'Andika', sans-serif" fontSize="14" fill="#111827">
            <text x={MARGIN_X} y={142}>
              Name: ___________________________
            </text>
            <text x={MARGIN_X + 340} y={142}>
              Date: ______________
            </text>
          </g>
        )}

        {/* Thin header divider */}
        <line
          x1={MARGIN_X}
          y1={156}
          x2={config.mascot !== "none" ? PAGE_W - MARGIN_X - 122 : PAGE_W - MARGIN_X}
          y2={156}
          stroke="#E5E7EB"
          strokeWidth="1.5"
        />
      </g>

      {/* Top-Right Coloring Mascot */}
      {config.mascot !== "none" && (
        <g transform={`translate(${PAGE_W - MARGIN_X - 108}, 30)`}>
          <rect
            x="0"
            y="0"
            width="108"
            height="108"
            rx="14"
            fill="#FFFFFF"
            stroke="#D1D5DB"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <g transform="translate(4, 2)">
            <MascotArtwork mascot={config.mascot} />
          </g>
          <text
            x="54"
            y="122"
            textAnchor="middle"
            fontFamily="'Andika', sans-serif"
            fontSize="11"
            fill="#6B7280"
          >
            Color me!
          </text>
        </g>
      )}

      {/* Ruled Writing Rows */}
      {rows.map((row, idx) => {
        const topY = startY + idx * (rowHeight + rowGap);
        const midY = topY + rowHeight * 0.5;
        const baseY = topY + rowHeight;
        // Baseline for text sits right on baseY
        const textBaselineY = baseY - 2;

        return (
          <g key={idx}>
            {row.label && (
              <text
                x={MARGIN_X}
                y={topY - 8}
                fontFamily="'Andika', sans-serif"
                fontSize="11.5"
                fontWeight="700"
                fill="#4B5563"
              >
                {row.label}
              </text>
            )}

            {/* US Primary 3-Line Ruled Guides */}
            {config.guideStyle !== "baseline" && (
              <>
                <line
                  x1={MARGIN_X}
                  y1={topY}
                  x2={PAGE_W - MARGIN_X}
                  y2={topY}
                  stroke={topLineColor}
                  strokeWidth="1.5"
                />
                <line
                  x1={MARGIN_X}
                  y1={midY}
                  x2={PAGE_W - MARGIN_X}
                  y2={midY}
                  stroke={midLineColor}
                  strokeWidth="1.5"
                  strokeDasharray="7 6"
                />
              </>
            )}

            {/* Solid Baseline */}
            <line
              x1={MARGIN_X}
              y1={baseY}
              x2={PAGE_W - MARGIN_X}
              y2={baseY}
              stroke={baseLineColor}
              strokeWidth="1.8"
            />

            {/* Starting point dot & tiny directional hint */}
            {row.showStartHint && row.segments.length > 0 && (
              <g>
                <circle
                  cx={MARGIN_X + 2}
                  cy={topY + rowHeight * 0.24}
                  r="3.2"
                  fill={config.guideStyle === "us-color" ? "#2563EB" : "#4B5563"}
                />
                <path
                  d={`M ${MARGIN_X + 2} ${topY + rowHeight * 0.34} L ${MARGIN_X + 2} ${topY + rowHeight * 0.56} M ${MARGIN_X - 1} ${topY + rowHeight * 0.50} L ${MARGIN_X + 2} ${topY + rowHeight * 0.58} L ${MARGIN_X + 5} ${topY + rowHeight * 0.50}`}
                  fill="none"
                  stroke={config.guideStyle === "us-color" ? "#2563EB" : "#6B7280"}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* Text Segments */}
            {row.segments.map((seg, sIdx) => {
              const commonProps = {
                x: seg.x,
                y: textBaselineY,
                fontFamily: isCursive
                  ? "'Dancing Script', cursive"
                  : "'Andika', sans-serif",
                fontSize: isCursive ? row.fontSize * 1.06 : row.fontSize,
                fontWeight: seg.style === "solid" ? 700 : 400,
                letterSpacing: isCursive ? "0px" : "2px",
              };

              if (seg.style === "solid") {
                return (
                  <text key={sIdx} {...commonProps} fill="#111827">
                    {seg.text}
                  </text>
                );
              }

              if (seg.style === "dotted") {
                return (
                  <text
                    key={sIdx}
                    {...commonProps}
                    fill="none"
                    stroke="#6B7280"
                    strokeWidth="1.7"
                    strokeDasharray="3.2 4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {seg.text}
                  </text>
                );
              }

              if (seg.style === "light-dotted") {
                return (
                  <text
                    key={sIdx}
                    {...commonProps}
                    fill="none"
                    stroke="#9CA3AF"
                    strokeWidth="1.45"
                    strokeDasharray="2.5 4.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {seg.text}
                  </text>
                );
              }

              // Bubble (hollow outline letters for rainbow coloring)
              return (
                <text
                  key={sIdx}
                  {...commonProps}
                  fill="#FFFFFF"
                  stroke="#111827"
                  strokeWidth="2"
                  strokeLinejoin="round"
                >
                  {seg.text}
                </text>
              );
            })}
          </g>
        );
      })}

      {/* Motivational Footer */}
      <g transform={`translate(${MARGIN_X}, ${PAGE_H - 54})`}>
        <line
          x1="0"
          y1="-14"
          x2={CONTENT_W}
          y2="-14"
          stroke="#E5E7EB"
          strokeWidth="1.2"
        />
        <text
          x="0"
          y="10"
          fontFamily="'Andika', sans-serif"
          fontSize="15"
          fontWeight="700"
          fill="#111827"
        >
          I did it! Color your stars:
        </text>

        {/* 3 Outline Stars for Kids to Color */}
        {[0, 1, 2].map((starIdx) => (
          <path
            key={starIdx}
            transform={`translate(${218 + starIdx * 34}, -8) scale(0.95)`}
            d="M 12 2 L 15.09 8.26 L 22 9.27 L 17 14.14 L 18.18 21.02 L 12 17.77 L 5.82 21.02 L 7 14.14 L 2 9.27 L 8.91 8.26 Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        ))}

        <text
          x={CONTENT_W}
          y="10"
          textAnchor="end"
          fontFamily="'Andika', sans-serif"
          fontSize="11"
          fill="#9CA3AF"
        >
          Made free on TraceBumble.com
        </text>
      </g>
    </svg>
  );
}
