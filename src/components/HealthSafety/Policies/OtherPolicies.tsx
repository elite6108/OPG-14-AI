import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, FilePlus, Download, Trash2, Pencil, Edit2, AlertTriangle, Loader2, FileUp, FileText, ExternalLink, Search, ChevronUp, ChevronDown, ChevronLeft, Save, X } from 'lucide-react';
import { CreatePolicyModal } from './CreatePolicyModal';
import { OtherPoliciesUploadModal } from './OtherPoliciesUploadModal';
import { useOtherPolicies, PDFFile } from './OtherPolicies/hooks/useOtherPolicies';
import { handleViewPDF, handleDeleteFile, savePolicyNumber } from './OtherPolicies/components/PolicyActions';

interface OtherPoliciesProps {
  onBack: () => void;
}

export function OtherPolicies({ onBack }: OtherPoliciesProps) {
  const {
    pdfFiles,
    setPdfFiles,
    loading,
    setLoading,
    error,
    setError,
    generatingPdfId,
    setGeneratingPdfId,
    pdfError,
    setPdfError,
    searchQuery,
    setSearchQuery,
    sortConfig,
    setSortConfig,
    fetchPDFFiles,
    generateSignedUrl,
    handleSort,
    sortedAndFilteredFiles
  } = useOtherPolicies();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [fileToDelete, setFileToDelete] = useState<PDFFile | null>(null);
  const [editingPolicy, setEditingPolicy] = useState<PDFFile | null>(null);
  const [editingPolicyNumber, setEditingPolicyNumber] = useState<string | null>(null);
  const [editingNumber, setEditingNumber] = useState('');
  const [savingNumber, setSavingNumber] = useState(false);



  // Prevent body scroll when modal is open
  useEffect(() => {
    const isModalOpen = showCreateModal || showUploadModal || showDeleteModal;
    
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showCreateModal, showUploadModal, showDeleteModal]);



  const showDeleteConfirmation = (file: PDFFile) => {
    setFileToDelete(file);
    setShowDeleteModal(true);
  };

  const handleEditPolicy = (file: PDFFile) => {
    setEditingPolicy(file);
    setShowCreateModal(true);
  };

  const handlePDFView = async (file: PDFFile) => {
    await handleViewPDF(file, generateSignedUrl, setGeneratingPdfId, setPdfError);
  };

  const confirmDelete = async () => {
    if (!fileToDelete) return;
    
    await handleDeleteFile(fileToDelete, setLoading, setError, fetchPDFFiles);
      setShowDeleteModal(false);
      setFileToDelete(null);
  };

  const startEditingNumber = (file: PDFFile) => {
    setEditingPolicyNumber(file.id);
    setEditingNumber(file.policy_number || '');
  };

  const cancelEditingNumber = () => {
    setEditingPolicyNumber(null);
    setEditingNumber('');
  };

  const handleSavePolicyNumber = async (file: PDFFile, newNumber: string) => {
      setSavingNumber(true);
    await savePolicyNumber(file, newNumber, setPdfFiles, setError);
      setEditingPolicyNumber(null);
      setEditingNumber('');
      setSavingNumber(false);
  };

  return (
    <div className="h-full">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-white">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-900 dark:text-white dark:hover:text-gray-200"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Health & Safety
        </button>
        
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mt-4 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Other Policies</h2>
      </div>

      {error && (
        <div className="mb-4 flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-4 rounded-md">
          <AlertTriangle className="h-5 w-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {pdfError && (
        <div className="mb-4 flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-4 rounded-md">
          <AlertTriangle className="h-5 w-5 flex-shrink-0" />
          <p>{pdfError}</p>
        </div>
      )}

      {/* Search and Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search policies..."
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 dark:focus:placeholder-gray-300 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600 dark:text-white sm:text-sm"
          />
        </div>
        <div className="flex flex-col sm:flex-row w-full sm:w-auto space-y-2 sm:space-y-0 sm:space-x-4">
          <button
            onClick={() => setShowUploadModal(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-700 hide"
          >
            <FileUp className="h-4 w-4 mr-2" />
            Upload Policy
          </button>
          <button
            onClick={() => {
              setEditingPolicy(null);
              setShowCreateModal(true);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            <FilePlus className="h-4 w-4 mr-2" />
            Create Policy
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 dark:border-indigo-400"></div>
          </div>
        ) : sortedAndFilteredFiles.length === 0 ? (
          <div className="flex items-center justify-center h-48">
            <p className="text-gray-500 dark:text-gray-400">No policies available</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th 
                      scope="col" 
                      className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white cursor-pointer first:rounded-tl-lg"
                      onClick={() => handleSort('policy_number')}
                    >
                      <div className="flex items-center gap-2">
                        Policy Number
                        {sortConfig?.key === 'policy_number' && (
                          sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                        )}
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white cursor-pointer"
                      onClick={() => handleSort('name')}
                    >
                      <div className="flex items-center gap-2">
                        Name
                        {sortConfig?.key === 'name' && (
                          sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                        )}
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white cursor-pointer"
                      onClick={() => handleSort('created_at')}
                    >
                      <div className="flex items-center gap-2">
                        Created
                        {sortConfig?.key === 'created_at' && (
                          sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                        )}
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white cursor-pointer"
                      onClick={() => handleSort('type')}
                    >
                      <div className="flex items-center gap-2">
                        Type
                        {sortConfig?.key === 'type' && (
                          sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                        )}
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white cursor-pointer last:rounded-tr-lg"
                    >
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-600 bg-white dark:bg-gray-800">
                  {sortedAndFilteredFiles.map((file) => (
                    <tr key={file.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 dark:text-white first:rounded-bl-lg">
                        {editingPolicyNumber === file.id ? (
                          <div className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={editingNumber}
                              onChange={(e) => setEditingNumber(e.target.value)}
                              className="block w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                              placeholder="Enter policy number"
                            />
                            <button
                              onClick={() => handleSavePolicyNumber(file, editingNumber)}
                              disabled={savingNumber}
                              className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                            >
                              <Save className="h-4 w-4" />
                            </button>
                            <button
                              onClick={cancelEditingNumber}
                              className="text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <span className="mr-2">{file.policy_number || '-'}</span>
                            <button
                              onClick={() => startEditingNumber(file)}
                              className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                              title="Change Policy Number"
                            >
                              <Edit2 className="h-5 w-5" />
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {file.displayName || file.name}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {new Date(file.created_at).toLocaleDateString()}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {file.type === 'uploaded' ? 'Uploaded' : 'Created'}
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium last:rounded-br-lg">
                        <div className="flex justify-end space-x-4">
                        {file.type === 'created' && (
                            <button
                              onClick={() => handleEditPolicy(file)}
                              className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                              title="Edit"
                            >
                              <Edit2 className="h-5 w-5" />
                            </button>
                          )}
                          <button
                            onClick={() => handlePDFView(file)}
                            disabled={generatingPdfId === file.id}
                            className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 disabled:opacity-50"                         
                            title="View PDF"
                          >
                            {generatingPdfId === file.id ? (
                              <Loader2 className="h-5 w-5 animate-spin text-green-600" />
                            ) : (
                              <FileText className="h-5 w-5" />
                            )}
                          </button>
                          
                          <button
                            onClick={() => showDeleteConfirmation(file)}
                            className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                            title="Delete"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden">
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {sortedAndFilteredFiles.map((file) => (
                  <div key={file.id} className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm mx-4 my-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
                          {file.displayName || file.name}
                        </h4>
                        <div className="flex items-center mt-1">
                          {editingPolicyNumber === file.id ? (
                            <div className="flex items-center space-x-2">
                              <input
                                type="text"
                                value={editingNumber}
                                onChange={(e) => setEditingNumber(e.target.value)}
                                className="block w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                placeholder="Enter policy number"
                              />
                              <button
                                onClick={() => handleSavePolicyNumber(file, editingNumber)}
                                disabled={savingNumber}
                                className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                              >
                                <Save className="h-4 w-4" />
                              </button>
                              <button
                                onClick={cancelEditingNumber}
                                className="text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center">
                              <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">
                                Policy #{file.policy_number || '-'}
                              </span>
                              <button
                                onClick={() => startEditingNumber(file)}
                                className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                                title="Change Policy Number"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {file.type === 'created' && (
                          <button
                            onClick={() => handleEditPolicy(file)}
                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                            title="Edit"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handlePDFView(file)}
                          disabled={generatingPdfId === file.id}
                          className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 p-1 hover:bg-green-50 dark:hover:bg-green-900/20 rounded disabled:opacity-50"
                          title="View PDF"
                        >
                          {generatingPdfId === file.id ? (
                            <Loader2 className="h-4 w-4 animate-spin text-green-600" />
                          ) : (
                            <FileText className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          onClick={() => showDeleteConfirmation(file)}
                          className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400 font-medium">Created:</span>
                        <p className="text-gray-900 dark:text-white mt-1">
                          {new Date(file.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400 font-medium">Type:</span>
                        <p className="text-gray-900 dark:text-white mt-1">
                          {file.type === 'uploaded' ? 'Uploaded' : 'Created'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {showCreateModal && (
        createPortal(
          <CreatePolicyModal
            onClose={() => {
              setShowCreateModal(false);
              setEditingPolicy(null);
            }}
            onSuccess={fetchPDFFiles}
            policyToEdit={editingPolicy}
          />,
          document.body
        )
      )}

      {showUploadModal && (
        createPortal(
          <OtherPoliciesUploadModal
            onClose={() => setShowUploadModal(false)}
            onSuccess={fetchPDFFiles}
          />,
          document.body
        )
      )}

      {showDeleteModal && fileToDelete && (
        createPortal(
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 dark:bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
            <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-sm w-full m-4">
              <div className="flex items-center justify-center mb-4">
                <AlertTriangle className="h-12 w-12 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white text-center mb-2">
                Confirm Deletion
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
                Are you sure you want to delete this policy? This action cannot be undone.
              </p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setFileToDelete(null);
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      )}
    </div>
  );
}