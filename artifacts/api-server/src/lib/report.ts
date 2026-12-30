import PDFDocument from "pdfkit";
import type { score } from "./diagnostic";

/** Contains no personal data. */
export function diagnosticPdf(result: ReturnType<typeof score>, date: Date): PDFKit.PDFDocument {
  const navy = "#071526", blue = "#245BFF", grey = "#52606F";
  const doc = new PDFDocument({ size: "A4", margin: 56, info: { Title: "Diagnostic de maturité Data & IA", Author: "Beaver Data Group" } });
  doc.rect(0, 0, doc.page.width, 150).fill(navy);
  doc.fillColor("#FFFFFF").font("Helvetica-Bold").fontSize(11).text("BEAVER DATA GROUP", 56, 44, { characterSpacing: 2 });
  doc.fontSize(22).text("Diagnostic de maturité Data & IA", 56, 68);
  doc.font("Helvetica").fontSize(10).text(`Auto-évaluation indicative du ${date.toLocaleDateString("fr-FR")}`, 56, 104);

  doc.fillColor(blue).font("Helvetica-Bold").fontSize(42).text(`${result.score}/100`, 56, 176);
  doc.fillColor(navy).fontSize(15).text(`Niveau : ${result.level}`);
  doc.fillColor(grey).font("Helvetica").fontSize(10.5).text(result.levelDescription, { width: 480 });

  doc.moveDown(1.2).fillColor(navy).font("Helvetica-Bold").fontSize(13).text("Résultat par dimension");
  let y = doc.y + 8;
  for (const d of result.dimensions) {
    doc.fillColor(navy).font("Helvetica").fontSize(10).text(d.dimension, 56, y, { width: 150 });
    doc.rect(215, y + 1, 260, 7).fill("#E4E9F0");
    if (d.score) doc.rect(215, y + 1, (260 * d.score) / 100, 7).fill(blue);
    doc.fillColor(grey).text(String(d.score), 490, y);
    y += 19;
  }

  doc.x = 56;
  doc.y = y + 14;
  doc.fillColor(navy).font("Helvetica-Bold").fontSize(13).text("Recommandations prioritaires");
  for (const r of result.recommendations) {
    doc.moveDown(0.6).fillColor(navy).font("Helvetica-Bold").fontSize(11).text(`${r.dimension} : ${r.title}`, { width: 480 });
    doc.fillColor(grey).font("Helvetica").fontSize(10).text(r.text, { width: 480 });
    doc.fillColor(blue).text("Offre associée", { link: `https://beaverdatagroup.fr/offres/${r.offerSlug}`, underline: true });
  }
  doc.moveDown(1).fillColor(grey).fontSize(8.5).text(result.method, { width: 480 });
  doc.moveDown(0.5).text("Pour échanger sur ces résultats : https://beaverdatagroup.fr/contact", { width: 480 });
  doc.end();
  return doc;
}
