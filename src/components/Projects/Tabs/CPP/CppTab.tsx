import React from 'react';
import { usePDFGeneration, useSearchFilter } from './hooks';
import { 
  CPPHeader, 
  SearchBox, 
  ErrorDisplay, 
  LoadingSpinner, 
  CPPList 
} from './components';
import type { CppTabProps } from './types';

export function CppTab({ project, cpps, isLoading, onCppChange }: CppTabProps) {
  // Use custom hooks for PDF generation and search functionality
  const pdfGeneration = usePDFGeneration();
  const { searchQuery, filteredCpps, setSearchQuery } = useSearchFilter(cpps);

  // Debug: Show data received from parent component
  console.log('=== CPPTAB COMPONENT ===');
  console.log('Project:', project);
  console.log('CPPs received:', cpps);
  console.log('isLoading:', isLoading);
  console.log('onCppChange callback:', onCppChange);

  // Show loading spinner while data is being fetched
  if (isLoading) {
    return <LoadingSpinner message="Loading CPPs..." />;
  }

  return (
    <div>
      {/* Header */}
      <CPPHeader />

      {/* Search Box */}
      <SearchBox 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Error Display */}
      <ErrorDisplay 
        error={pdfGeneration.pdfError}
        onDismiss={pdfGeneration.clearPDFError}
      />

      {/* CPP List */}
      <CPPList
        cpps={filteredCpps}
        generatingPDF={pdfGeneration.generatingPDF}
        processingCppId={pdfGeneration.processingCppId}
        onViewPDF={pdfGeneration.handleViewPDF}
      />
    </div>
  );
} 