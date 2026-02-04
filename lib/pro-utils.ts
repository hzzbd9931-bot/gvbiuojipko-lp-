import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export interface ResearchData {
  title: string;
  specialty: string;
  content: string;
  date: Date;
  references?: string[];
  clinicalStudies?: string[];
}

export async function exportToPDF(research: ResearchData): Promise<void> {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;

  // Add Arabic font support (using default fonts)
  pdf.setFont('helvetica');
  
  // Header with gradient effect (simulated with colors)
  pdf.setFillColor(251, 191, 36); // Amber color
  pdf.rect(0, 0, pageWidth, 40, 'F');
  
  // Title
  pdf.setFontSize(24);
  pdf.setTextColor(255, 255, 255);
  pdf.text('MedResearch PRO', pageWidth / 2, 20, { align: 'center' });
  
  pdf.setFontSize(12);
  pdf.text('البحث الطبي الاحترافي', pageWidth / 2, 30, { align: 'center' });
  
  yPosition = 50;
  
  // Research Title
  pdf.setFontSize(18);
  pdf.setTextColor(37, 99, 235); // Blue
  const titleLines = pdf.splitTextToSize(research.title, pageWidth - 2 * margin);
  pdf.text(titleLines, margin, yPosition);
  yPosition += titleLines.length * 8 + 10;
  
  // Metadata
  pdf.setFontSize(10);
  pdf.setTextColor(100, 116, 139); // Slate
  pdf.text(`التخصص: ${research.specialty}`, margin, yPosition);
  yPosition += 6;
  pdf.text(`التاريخ: ${new Date(research.date).toLocaleDateString('ar-SA')}`, margin, yPosition);
  yPosition += 15;
  
  // Divider
  pdf.setDrawColor(226, 232, 240);
  pdf.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += 10;
  
  // Content
  pdf.setFontSize(11);
  pdf.setTextColor(30, 41, 59); // Dark slate
  const contentLines = pdf.splitTextToSize(research.content, pageWidth - 2 * margin);
  
  for (let i = 0; i < contentLines.length; i++) {
    if (yPosition > pageHeight - 30) {
      pdf.addPage();
      yPosition = margin;
    }
    pdf.text(contentLines[i], margin, yPosition);
    yPosition += 6;
  }
  
  // References if available
  if (research.references && research.references.length > 0) {
    yPosition += 10;
    if (yPosition > pageHeight - 40) {
      pdf.addPage();
      yPosition = margin;
    }
    
    pdf.setFontSize(14);
    pdf.setTextColor(37, 99, 235);
    pdf.text('المراجع العلمية:', margin, yPosition);
    yPosition += 10;
    
    pdf.setFontSize(9);
    pdf.setTextColor(71, 85, 105);
    research.references.forEach((ref, index) => {
      if (yPosition > pageHeight - 20) {
        pdf.addPage();
        yPosition = margin;
      }
      const refLines = pdf.splitTextToSize(`${index + 1}. ${ref}`, pageWidth - 2 * margin - 5);
      pdf.text(refLines, margin + 5, yPosition);
      yPosition += refLines.length * 5 + 3;
    });
  }
  
  // Clinical Studies if available
  if (research.clinicalStudies && research.clinicalStudies.length > 0) {
    yPosition += 10;
    if (yPosition > pageHeight - 40) {
      pdf.addPage();
      yPosition = margin;
    }
    
    pdf.setFontSize(14);
    pdf.setTextColor(37, 99, 235);
    pdf.text('الدراسات السريرية:', margin, yPosition);
    yPosition += 10;
    
    pdf.setFontSize(9);
    pdf.setTextColor(71, 85, 105);
    research.clinicalStudies.forEach((study, index) => {
      if (yPosition > pageHeight - 20) {
        pdf.addPage();
        yPosition = margin;
      }
      const studyLines = pdf.splitTextToSize(`${index + 1}. ${study}`, pageWidth - 2 * margin - 5);
      pdf.text(studyLines, margin + 5, yPosition);
      yPosition += studyLines.length * 5 + 3;
    });
  }
  
  // Footer on all pages
  const totalPages = pdf.internal.pages.length - 1;
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFontSize(8);
    pdf.setTextColor(148, 163, 184);
    pdf.text(
      `صفحة ${i} من ${totalPages} | © 2026 MedResearch PRO`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );
  }
  
  // Download
  const fileName = `${research.title.substring(0, 30).replace(/[^a-zA-Z0-9\u0600-\u06FF]/g, '_')}_${Date.now()}.pdf`;
  pdf.save(fileName);
}

export function saveResearchToHistory(research: ResearchData): void {
  const history = getResearchHistory();
  history.unshift({
    ...research,
    id: Date.now().toString(),
    date: new Date(),
  });
  
  // Keep only last 50 researches
  const limitedHistory = history.slice(0, 50);
  localStorage.setItem('research_history', JSON.stringify(limitedHistory));
}

export function getResearchHistory(): any[] {
  if (typeof window === 'undefined') return [];
  const saved = localStorage.getItem('research_history');
  return saved ? JSON.parse(saved) : [];
}

export function deleteFromHistory(id: string): void {
  const history = getResearchHistory();
  const filtered = history.filter((item: any) => item.id !== id);
  localStorage.setItem('research_history', JSON.stringify(filtered));
}

export function clearHistory(): void {
  localStorage.removeItem('research_history');
}

export function getUsageStats(): {
  totalResearches: number;
  thisMonth: number;
  thisWeek: number;
  mostUsedSpecialty: string;
} {
  const history = getResearchHistory();
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const weekStart = new Date(now.setDate(now.getDate() - 7));
  
  const thisMonth = history.filter((r: any) => new Date(r.date) >= monthStart).length;
  const thisWeek = history.filter((r: any) => new Date(r.date) >= weekStart).length;
  
  // Find most used specialty
  const specialtyCounts: Record<string, number> = {};
  history.forEach((r: any) => {
    specialtyCounts[r.specialty] = (specialtyCounts[r.specialty] || 0) + 1;
  });
  
  const mostUsedSpecialty = Object.entries(specialtyCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'لا يوجد';
  
  return {
    totalResearches: history.length,
    thisMonth,
    thisWeek,
    mostUsedSpecialty,
  };
}
