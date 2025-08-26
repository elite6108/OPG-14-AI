import React from 'react';
import { SignOffTabProps, SignOff } from './types';
import { useSignOffs, useModalState, usePDFGeneration } from './hooks';
import { 
  DeleteConfirmationModal, 
  SignOffsTable, 
  LoadingSpinner, 
  ErrorMessage 
} from './components';

export function SignOffTab({ project }: SignOffTabProps) {
  const { signoffs, loading, error, createSignOff, deleteSignOff } = useSignOffs(project.id);
  const { showDeleteModal, signoffToDelete, openDeleteModal, closeDeleteModal } = useModalState();
  const { generatingPdfId, pdfError, generatePDF } = usePDFGeneration();

  const handleCreateSignOff = () => {
    createSignOff();
  };

  const handleDeleteSignOff = (signoff: SignOff) => {
    openDeleteModal(signoff);
  };

  const confirmDelete = async () => {
    if (signoffToDelete) {
      await deleteSignOff(signoffToDelete.id);
      closeDeleteModal();
    }
  };

  const handleGeneratePDF = (signoff: SignOff) => {
    generatePDF(signoff, project);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Sign Off</h2>
      {signoffs.length === 0 ? (
        <div className="text-center">
          <button
            onClick={handleCreateSignOff}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Create Sign Off
          </button>
        </div>
      ) : (
        <SignOffsTable
          signoffs={signoffs}
          generatingPdfId={generatingPdfId}
          onGeneratePDF={handleGeneratePDF}
          onDelete={handleDeleteSignOff}
        />
      )}
      {pdfError && (
        <div className="mb-4 p-4 rounded-md bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
          <p>{pdfError}</p>
        </div>
      )}

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        signoff={signoffToDelete}
        onConfirm={confirmDelete}
        onCancel={closeDeleteModal}
      />
    </div>
  );
} 