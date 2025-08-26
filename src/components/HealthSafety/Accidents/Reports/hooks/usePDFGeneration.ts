// Hook for managing PDF generation

import { useState, useCallback } from 'react';
import { supabase } from '../../../../../lib/supabase';
import { Report } from '../types';
import { generateAccidentsPDF } from '../../../../../utils/pdf/accidents/accidentsPDFGenerator';
import { 
  generatePDFFilename, 
  createPdfViewerHtml, 
  createIOSPdfViewerHtml, 
  isIOSDevice,
  showLoadingContent,
  handlePdfError
} from '../utils/pdfUtils';

interface UsePDFGenerationReturn {
  generatingPdfId: string | null;
  pdfError: string | null;
  generatePDF: (report: Report) => Promise<void>;
  clearError: () => void;
}

export const usePDFGeneration = (): UsePDFGenerationReturn => {
  const [generatingPdfId, setGeneratingPdfId] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const generatePDF = useCallback(async (report: Report) => {
    try {
      setPdfError(null);
      setGeneratingPdfId(report.id);
      
      // Open the window first (must be synchronous for iOS Safari)
      const newWindow = window.open('', '_blank');
      
      // Check if window was blocked
      if (!newWindow) {
        alert('Please allow popups for this site to view PDFs');
        return;
      }
      
      // Show loading state in the new window
      showLoadingContent(newWindow);
      
      // Fetch the complete record data from the specific table
      const { data, error } = await supabase
        .from(report.table_name)
        .select('*')
        .eq('id', report.id)
        .single();

      if (error) {
        console.error('Supabase fetch error:', error);
        throw error;
      }

      if (!data) {
        throw new Error('Report data not found');
      }

      // Generate PDF
      const pdfDataUrl = await generateAccidentsPDF({
        reportData: data,
        tableName: report.table_name
      });

      // Format filename
      const formattedFilename = generatePDFFilename(report);
      
      // Check if window is still open
      if (newWindow.closed) {
        alert('PDF window was closed. Please try again.');
        return;
      }
      
      // Handle different devices
      if (isIOSDevice()) {
        // iOS Safari - direct PDF approach
        const response = await fetch(pdfDataUrl);
        const blob = await response.blob();
        const pdfUrl = URL.createObjectURL(blob);
        
        // Replace the loading content with PDF viewer
        const htmlContent = createIOSPdfViewerHtml(pdfUrl, formattedFilename);
        newWindow.document.open();
        newWindow.document.write(htmlContent);
        newWindow.document.close();
      } else {
        // Desktop/non-iOS - iframe approach
        const htmlContent = createPdfViewerHtml(pdfDataUrl, formattedFilename);
        
        newWindow.document.open();
        newWindow.document.write(htmlContent);
        newWindow.document.close();
      }
    } catch (err) {
      const errorMessage = handlePdfError(err as Error, report.auto_id);
      setPdfError(errorMessage);
      console.error('Error generating PDF:', err);
    } finally {
      setGeneratingPdfId(null);
    }
  }, []);

  const clearError = useCallback(() => {
    setPdfError(null);
  }, []);

  return {
    generatingPdfId,
    pdfError,
    generatePDF,
    clearError
  };
};
