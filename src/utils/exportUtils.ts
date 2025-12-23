import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

export const exportToPDF = (transcript: string, title: string = 'Meeting Transcript') => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const maxWidth = pageWidth - margin * 2;
  
  // Add title
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(title, margin, 25);
  
  // Add date
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${new Date().toLocaleString()}`, margin, 35);
  
  // Add separator line
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, 40, pageWidth - margin, 40);
  
  // Add transcript
  doc.setFontSize(12);
  doc.setTextColor(30, 30, 30);
  const splitText = doc.splitTextToSize(transcript, maxWidth);
  
  let yPosition = 50;
  const lineHeight = 7;
  const pageHeight = doc.internal.pageSize.getHeight();
  
  splitText.forEach((line: string) => {
    if (yPosition + lineHeight > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
    }
    doc.text(line, margin, yPosition);
    yPosition += lineHeight;
  });
  
  doc.save(`${title.replace(/\s+/g, '_')}.pdf`);
};

export const exportToWord = async (transcript: string, title: string = 'Meeting Transcript') => {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: title,
            heading: HeadingLevel.TITLE,
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Generated on: ${new Date().toLocaleString()}`,
                color: '666666',
                size: 20,
              }),
            ],
            spacing: { after: 400 },
          }),
          ...transcript.split('\n').map(
            (line) =>
              new Paragraph({
                children: [
                  new TextRun({
                    text: line,
                    size: 24,
                  }),
                ],
                spacing: { after: 120 },
              })
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${title.replace(/\s+/g, '_')}.docx`);
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy text:', err);
    return false;
  }
};
