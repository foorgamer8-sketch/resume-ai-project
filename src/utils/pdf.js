// ===== PDF Generation Utility =====
import html2pdf from 'html2pdf.js';

export async function generatePDF(element, filename = 'resume.pdf') {
  const opt = {
    margin: 0,
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      backgroundColor: '#ffffff'
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait'
    }
  };

  await html2pdf().set(opt).from(element).save();
}
