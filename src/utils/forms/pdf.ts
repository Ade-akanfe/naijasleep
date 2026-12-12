import {
  PDFDocument,
  PDFPage,
  PDFFont,
  StandardFonts,
} from "pdf-lib";

export type FormAnswer = {
  label: string;
  value: string;
};

export async function loadPdfTemplate(path: string): Promise<PDFDocument> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load PDF template (${response.status}): ${path}`);
  }
  return PDFDocument.load(await response.arrayBuffer());
}

export function drawPdfField(
  page: PDFPage,
  value: string | number | undefined,
  x: number,
  y: number,
  width: number,
  font: PDFFont,
  fontSize = 10,
) {
  const text = String(value ?? "").trim();
  if (!text) return;

  let fittedSize = fontSize;
  while (fittedSize > 6 && font.widthOfTextAtSize(text, fittedSize) > width) {
    fittedSize -= 0.5;
  }

  page.drawText(text, {
    x,
    y,
    size: fittedSize,
    font,
    maxWidth: width,
  });
}

export async function appendAnswerPages(
  pdf: PDFDocument,
  title: string,
  answers: FormAnswer[],
) {
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdf.embedFont(StandardFonts.HelveticaBold);
  const pageSize = pdf.getPages()[0]?.getSize() ?? { width: 595, height: 842 };
  const margin = 36;
  const lineHeight = 13;
  const fontSize = 9;
  const maxWidth = pageSize.width - margin * 2;
  let page: PDFPage | undefined;
  let y = 0;

  const addPage = () => {
    page = pdf.addPage([pageSize.width, pageSize.height]);
    y = pageSize.height - margin;
    page.drawText(title, {
      x: margin,
      y,
      size: 14,
      font: boldFont,
    });
    y -= 26;
  };

  const wrap = (text: string) => {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let line = "";

    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, fontSize) > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }

    if (line) lines.push(line);
    return lines;
  };

  for (const answer of answers) {
    const value = answer.value.trim();
    if (!value) continue;

    if (!page) addPage();
    const lines = wrap(`${answer.label}: ${value}`);
    for (const line of lines) {
      if (y < margin) addPage();
      page!.drawText(line, {
        x: margin,
        y,
        size: fontSize,
        font,
        maxWidth,
      });
      y -= lineHeight;
    }
    y -= 4;
  }
}

export function answerEntries(values: object): FormAnswer[] {
  return Object.entries(values).map(([key, value]) => ({
    label: key
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase()),
    value: Array.isArray(value)
      ? value.join(", ")
      : String(value ?? ""),
  }));
}
