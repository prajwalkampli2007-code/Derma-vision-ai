import jsPDF from "jspdf";

export type PDFReportData = {
  condition: string;
  severity: string;
  confidence: number;
  description: string;
  recommendations: string[];
  generalMedicines: string[];
  ayurvedicMedicines: string[];
  precautions: string[];
  disclaimer: string;
  imageDataUrl?: string;
};

export function generatePDFReport(data: PDFReportData): void {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageW = 210;
  const margin = 16;
  const contentW = pageW - margin * 2;
  let y = 0;

  function checkPage(needed: number) {
    if (y + needed > 272) {
      doc.addPage();
      y = 16;
      drawFooter();
    }
  }

  function printWrapped(text: string, x: number, startY: number, maxW: number, lineH: number): number {
    const lines = doc.splitTextToSize(text, maxW);
    lines.forEach((line: string) => {
      checkPage(lineH);
      doc.text(line, x, y);
      y += lineH;
    });
    return y;
  }

  function sectionHeading(label: string) {
    checkPage(10);
    y += 4;
    doc.setFillColor(33, 97, 140);
    doc.roundedRect(margin, y - 5, contentW, 9, 2, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text(label.toUpperCase(), margin + 4, y + 0.5);
    doc.setTextColor(30, 30, 30);
    y += 8;
  }

  function bulletList(items: string[]) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(40, 40, 40);
    items.forEach((item) => {
      checkPage(7);
      doc.setFillColor(33, 97, 140);
      doc.circle(margin + 3, y - 1.2, 1, "F");
      const lines = doc.splitTextToSize(item, contentW - 10);
      lines.forEach((line: string, i: number) => {
        if (i > 0) checkPage(6);
        doc.text(line, margin + 7, y);
        y += 5.5;
      });
    });
    y += 2;
  }

  function drawFooter() {
    const total = doc.getNumberOfPages();
    for (let i = 1; i <= total; i++) {
      doc.setPage(i);
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.3);
      doc.line(margin, 285, pageW - margin, 285);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(7.5);
      doc.setTextColor(120, 120, 120);
      doc.text(
        "DermaVision AI Report — For informational purposes only. Not a medical diagnosis.",
        margin,
        289
      );
      doc.text(`Page ${i} of ${total}`, pageW - margin, 289, { align: "right" });
    }
  }

  doc.setFillColor(22, 73, 119);
  doc.rect(0, 0, pageW, 38, "F");

  doc.setFillColor(255, 255, 255, 0.15);
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.5);
  doc.circle(margin + 8, 19, 8, "S");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text("DV", margin + 4.5, 20.5);

  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("DermaVision AI", margin + 22, 16);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Skin Analysis Report", margin + 22, 23);

  const dateStr = new Date().toLocaleDateString("en-IN", {
    day: "2-digit", month: "long", year: "numeric",
  });
  doc.setFontSize(8.5);
  doc.text(`Generated: ${dateStr}`, pageW - margin, 23, { align: "right" });

  y = 46;

  doc.setFillColor(240, 248, 255);
  doc.roundedRect(margin, y, contentW, 28, 3, 3, "F");
  doc.setDrawColor(180, 210, 240);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, contentW, 28, 3, 3, "S");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text("DETECTED CONDITION", margin + 6, y + 8);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(22, 73, 119);
  doc.text(data.condition, margin + 6, y + 17);

  const severityX = margin + 100;
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text("SEVERITY", severityX, y + 8);
  doc.setFontSize(12);
  doc.setTextColor(
    data.severity.toLowerCase() === "mild" ? 34 : data.severity.toLowerCase() === "moderate" ? 230 : 200,
    data.severity.toLowerCase() === "mild" ? 139 : data.severity.toLowerCase() === "moderate" ? 126 : 30,
    data.severity.toLowerCase() === "mild" ? 34 : data.severity.toLowerCase() === "moderate" ? 34 : 30
  );
  doc.text(data.severity, severityX, y + 17);

  const confX = margin + 150;
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text("CONFIDENCE", confX, y + 8);
  doc.setFontSize(12);
  doc.setTextColor(33, 97, 140);
  doc.text(`${data.confidence}%`, confX, y + 17);

  y += 38;

  sectionHeading("Overview");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(40, 40, 40);
  printWrapped(data.description, margin, y, contentW, 5.5);

  sectionHeading("Recommendations");
  bulletList(data.recommendations);

  sectionHeading("General Medicines (OTC)");
  bulletList(data.generalMedicines);

  sectionHeading("Ayurvedic Remedies");
  bulletList(data.ayurvedicMedicines);

  sectionHeading("Precautions");
  bulletList(data.precautions);

  sectionHeading("Important Disclaimer");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(80, 80, 80);
  printWrapped(data.disclaimer, margin, y, contentW, 5);

  drawFooter();
  doc.save(`${data.condition.replace(/\s+/g, "_")}_Report.pdf`);
}
