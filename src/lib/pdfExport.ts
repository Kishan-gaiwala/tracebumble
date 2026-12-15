import { jsPDF } from "jspdf";

let cachedFontCss: string | null = null;

async function arrayBufferToBase64(buffer: ArrayBuffer): Promise<string> {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function getEmbeddedAndikaCss(): Promise<string> {
  if (cachedFontCss) return cachedFontCss;

  try {
    const [regRes, boldRes, cursRegRes, cursBoldRes] = await Promise.all([
      fetch("/fonts/andika-latin-400-normal.woff2"),
      fetch("/fonts/andika-latin-700-normal.woff2"),
      fetch("/fonts/dancing-script-latin-400-normal.woff2"),
      fetch("/fonts/dancing-script-latin-700-normal.woff2"),
    ]);

    if (!regRes.ok || !boldRes.ok) {
      return "";
    }

    const [regBuf, boldBuf, cursRegBuf, cursBoldBuf] = await Promise.all([
      regRes.arrayBuffer(),
      boldRes.arrayBuffer(),
      cursRegRes.ok ? cursRegRes.arrayBuffer() : Promise.resolve(null),
      cursBoldRes.ok ? cursBoldRes.arrayBuffer() : Promise.resolve(null),
    ]);

    const [regB64, boldB64, cursRegB64, cursBoldB64] = await Promise.all([
      arrayBufferToBase64(regBuf),
      arrayBufferToBase64(boldBuf),
      cursRegBuf ? arrayBufferToBase64(cursRegBuf) : Promise.resolve(""),
      cursBoldBuf ? arrayBufferToBase64(cursBoldBuf) : Promise.resolve(""),
    ]);

    cachedFontCss = `
      @font-face {
        font-family: 'Andika';
        font-style: normal;
        font-weight: 400;
        src: url(data:font/woff2;base64,${regB64}) format('woff2');
      }
      @font-face {
        font-family: 'Andika';
        font-style: normal;
        font-weight: 700;
        src: url(data:font/woff2;base64,${boldB64}) format('woff2');
      }
      ${
        cursRegB64
          ? `@font-face {
        font-family: 'Dancing Script';
        font-style: normal;
        font-weight: 400;
        src: url(data:font/woff2;base64,${cursRegB64}) format('woff2');
      }`
          : ""
      }
      ${
        cursBoldB64
          ? `@font-face {
        font-family: 'Dancing Script';
        font-style: normal;
        font-weight: 700;
        src: url(data:font/woff2;base64,${cursBoldB64}) format('woff2');
      }`
          : ""
      }
    `;
    return cachedFontCss;
  } catch {
    return "";
  }
}

async function renderSvgToPngDataUrl(
  svgElement: SVGSVGElement,
  embeddedCss: string
): Promise<string> {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("width", "2550");
  clone.setAttribute("height", "3300");

  if (embeddedCss) {
    const styleEl = document.createElementNS("http://www.w3.org/2000/svg", "style");
    styleEl.textContent = embeddedCss;
    clone.insertBefore(styleEl, clone.firstChild);
  }

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgString], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = (err) => reject(err);
      image.src = url;
    });

    const canvas = document.createElement("canvas");
    canvas.width = 2550; // 8.5in * 300dpi
    canvas.height = 3300; // 11in * 300dpi
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D context unavailable");

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function downloadWorksheetsPdf(
  svgElements: SVGSVGElement[],
  filename = "TraceBumble-Worksheet.pdf"
): Promise<void> {
  if (svgElements.length === 0) return;

  const embeddedCss = await getEmbeddedAndikaCss();

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "in",
    format: "letter", // 8.5in x 11in US Letter
    compress: true,
  });

  for (let i = 0; i < svgElements.length; i++) {
    if (i > 0) {
      pdf.addPage("letter", "portrait");
    }
    const pngDataUrl = await renderSvgToPngDataUrl(svgElements[i], embeddedCss);
    pdf.addImage(pngDataUrl, "PNG", 0, 0, 8.5, 11, undefined, "FAST");
  }

  pdf.save(filename);
}
