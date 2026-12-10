import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import cvData from '../cv-data';

type RGB = [number, number, number];
const INK: RGB = [20, 20, 22];
const MUTED: RGB = [90, 90, 96];
const TRADE: Record<string, RGB> = { it: [35, 70, 200], method: [242, 183, 5], people: [207, 52, 30] };

// Text PDF built from cv-data: selectable, ATS-readable, identical on every device.
export const handleDownloadPdf = async () => {
  try {
    const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    const W = pdf.internal.pageSize.getWidth();
    const H = pdf.internal.pageSize.getHeight();
    const M = 16;
    const CW = W - M * 2;
    let y = M;

    const ensure = (h: number) => {
      if (y + h > H - M) {
        pdf.addPage();
        y = M;
      }
    };
    const color = (c: RGB) => pdf.setTextColor(c[0], c[1], c[2]);
    const text = (t: string, size: number, opts: { bold?: boolean; italic?: boolean; c?: RGB; x?: number; w?: number; gap?: number } = {}) => {
      const x = opts.x ?? M;
      pdf.setFont('helvetica', opts.bold ? (opts.italic ? 'bolditalic' : 'bold') : opts.italic ? 'italic' : 'normal');
      pdf.setFontSize(size);
      color(opts.c ?? INK);
      const lines = pdf.splitTextToSize(t, opts.w ?? CW - (x - M)) as string[];
      const lh = size * 0.3528 * 1.35;
      for (const line of lines) {
        ensure(lh);
        pdf.text(line, x, y + lh * 0.75);
        y += lh;
      }
      y += opts.gap ?? 0;
    };
    const shape = (trade: string, x: number, cy: number, s = 3) => {
      const c = TRADE[trade] ?? INK;
      pdf.setFillColor(c[0], c[1], c[2]);
      if (trade === 'it') pdf.rect(x, cy - s / 2, s, s, 'F');
      else if (trade === 'method') pdf.triangle(x + s / 2, cy - s / 2, x + s, cy + s / 2, x, cy + s / 2, 'F');
      else pdf.circle(x + s / 2, cy, s / 2, 'F');
    };
    const heading = (t: string) => {
      ensure(16);
      y += 5;
      pdf.setDrawColor(INK[0], INK[1], INK[2]);
      pdf.setLineWidth(0.6);
      pdf.line(M, y, W - M, y);
      y += 2;
      text(t.toUpperCase(), 10.5, { bold: true, gap: 1.5 });
    };
    const bullet = (t: string, trade?: string) => {
      ensure(6);
      if (trade) shape(trade, M, y + 2.4, 2.6);
      else {
        pdf.setFillColor(INK[0], INK[1], INK[2]);
        pdf.rect(M + 0.6, y + 1.9, 1.2, 1.2, 'F');
      }
      text(t, 10, { x: M + 5.5, gap: 1.2 });
    };

    const { profile } = cvData;
    // Header: the three signs, name, role, contacts.
    shape('it', M, y + 3, 5);
    shape('method', M + 6.5, y + 3, 5);
    shape('people', M + 13, y + 3, 5);
    y += 9;
    text(profile.name, 26, { bold: true, gap: 1 });
    text(profile.title, 12, { gap: 1 });
    const contacts = profile.contacts.filter((c) => c.type !== 'company').map((c) => c.url.replace(/^mailto:|^https?:\/\/(www\.)?/g, ''));
    text([profile.location, ...contacts].join('  ·  '), 9, { c: MUTED, gap: 3 });

    cvData.trades.forEach((t) => {
      ensure(6);
      shape(t.key, M, y + 2.4, 3);
      text(`${t.name} — ${t.years} anni`, 10.5, { bold: true, x: M + 6, gap: 0.6 });
    });

    heading('Profilo');
    cvData.whyMission.statements.forEach((s) => text(s, 11, { gap: 1.5 }));
    text(cvData.whatValue.intro, 10, { c: MUTED, gap: 1 });

    heading('Esperienza');
    cvData.experience.forEach((exp) => {
      text(exp.company, 11.5, { bold: true, gap: 1 });
      exp.roles.forEach((r) => bullet(r));
      y += 2;
    });

    heading(cvData.whatResults.title);
    cvData.whatResults.items.forEach((i) => bullet(i.text, i.trade));

    heading(cvData.whatValue.title);
    cvData.whatValue.areas.forEach((a) => bullet(a.name, a.trade));

    heading(cvData.howCompetencies.title);
    text(cvData.howCompetencies.items.map((c) => c.name).join('  ·  '), 10, { gap: 1 });

    heading(cvData.howMethod.title);
    text(cvData.howMethod.intro, 10, { gap: 1.5 });
    cvData.howMethod.pdca.forEach((q) => bullet(`${q.title.charAt(0) + q.title.slice(1).toLowerCase()}: ${q.subtitle}`));

    heading('Formazione e certificazioni');
    cvData.certifications.forEach((c) => {
      ensure(6);
      const top = y;
      text(c.date, 9.5, { c: MUTED, w: 30 });
      const afterDate = y;
      y = top;
      text(c.name, 10, { x: M + 32, gap: 0 });
      y = Math.max(y, afterDate) + 1.2;
    });

    heading('Referenze (LinkedIn)');
    cvData.testimonials.forEach((t) => {
      const first = t.text.split(/(?<=[.!?])\s/)[0];
      pdf.setFont('helvetica', 'italic');
      pdf.setFontSize(10);
      const qLines = (pdf.splitTextToSize(`“${first}”`, CW) as string[]).length;
      ensure(qLines * 10 * 0.3528 * 1.35 + 9);
      text(`“${first}”`, 10, { italic: true, gap: 0.6 });
      text(`${t.name}, ${t.role}`, 9, { c: MUTED, gap: 2.5 });
    });

    heading('Contatti');
    text(contacts.join('  ·  '), 10);

    pdf.save("CV Luca D'Amico.pdf");
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
};

export const handleDownloadDocx = async () => {
    try {
      const doc = new Document({
        sections: [
          {
            children: [
              // Profile
              new Paragraph({ text: cvData.profile.name, heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER }),
              new Paragraph({ text: cvData.profile.title, alignment: AlignmentType.CENTER }),
              new Paragraph({ text: cvData.profile.location, alignment: AlignmentType.CENTER }),
              new Paragraph({ text: '' }),
              new Paragraph({ children: [new TextRun({ text: cvData.profile.finalFormula, italics: true })], alignment: AlignmentType.CENTER }),
              new Paragraph({ text: '' }),

              // WHY
              new Paragraph({ text: cvData.whyMission.title, heading: HeadingLevel.HEADING_2 }),
              ...cvData.whyMission.statements.map((s) => new Paragraph({ text: s, bullet: { level: 0 } })),
              new Paragraph({ text: '' }),

              // WHAT
              new Paragraph({ text: cvData.whatValue.title, heading: HeadingLevel.HEADING_2 }),
              new Paragraph({ children: [new TextRun({ text: cvData.whatValue.intro, italics: true })] }),
              ...cvData.whatValue.areas.map((area) => new Paragraph({ text: area.name, bullet: { level: 0 }})),
              new Paragraph({ text: '' }),
              new Paragraph({ text: cvData.whatResults.title, heading: HeadingLevel.HEADING_3 }),
              ...cvData.whatResults.items.map((item) => new Paragraph({ text: item.text, bullet: { level: 0 } })),
              new Paragraph({ text: '' }),

              // HOW Method
              new Paragraph({ text: cvData.howMethod.title, heading: HeadingLevel.HEADING_2 }),
              new Paragraph({ children: [new TextRun({ text: cvData.howMethod.intro, italics: true })] }),
              ...cvData.howMethod.pdca.flatMap((quad) => [
                new Paragraph({ children: [new TextRun({ text: `${quad.title} - ${quad.subtitle}`, bold: true })] }),
                ...quad.items.map((item) => new Paragraph({ 
                  text: item,
                  bullet: { level: 0 } 
                })),
                new Paragraph({ text: '' }),
              ]),
              
              // HOW Principles
              new Paragraph({ text: cvData.howPrinciples.title, heading: HeadingLevel.HEADING_3 }),
              new Paragraph({ children: [new TextRun({ text: cvData.howPrinciples.definitionOfValue.title, bold: true })] }),
              new Paragraph({ children: [new TextRun({ text: cvData.howPrinciples.definitionOfValue.subtitle, italics: true })] }),
              ...cvData.howPrinciples.definitionOfValue.items.map((item) => new Paragraph({ text: item, bullet: { level: 0 } })),
              new Paragraph({ text: '' }),

              // HOW Competencies
              new Paragraph({ text: cvData.howCompetencies.title, heading: HeadingLevel.HEADING_2 }),
              ...cvData.howCompetencies.items.map((c) => new Paragraph({ text: c.name, bullet: { level: 0 }})),
              new Paragraph({ text: '' }),
              
              // Experience
              new Paragraph({ text: 'Esperienze Professionali', heading: HeadingLevel.HEADING_3 }),
              ...cvData.experience.flatMap((exp) => [
                  new Paragraph({ children: [new TextRun({ text: exp.company, bold: true })] }),
                  ...exp.roles.map((role) => new Paragraph({ text: role, bullet: { level: 0 } })),
                  new Paragraph({ text: '' }),
              ]),

              // Certifications
              new Paragraph({ text: 'Formazione & Certificazioni', heading: HeadingLevel.HEADING_3 }),
              ...cvData.certifications.map((cert) => new Paragraph({ 
                children: [
                  new TextRun({ text: `${cert.name} ` }),
                  new TextRun({ text: `(${cert.date})`, italics: true, color: "808080" })
                ],
                bullet: { level: 0 } 
              })),
              new Paragraph({ text: '' }),
              
              // WHO
              new Paragraph({ text: cvData.whoIHelp.title, heading: HeadingLevel.HEADING_2 }),
              ...cvData.whoIHelp.items.map((item) => new Paragraph({ text: item, bullet: { level: 0 } })),
              new Paragraph({ text: '' }),
              
              // WHERE
              new Paragraph({ text: cvData.whereIApplyIt.title, heading: HeadingLevel.HEADING_2 }),
              ...cvData.whereIApplyIt.items.map((item) => new Paragraph({ text: item, bullet: { level: 0 } })),
              new Paragraph({ text: '' }),
            ],
          },
        ],
      });

      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = "CV Luca D'Amico.docx";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

    } catch (error) {
      console.error("Error generating DOCX:", error);
    }
  };
