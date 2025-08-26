import React, { useState, useEffect } from 'react';
import { ArrowRight, Plus, FileUp, Trash2, AlertTriangle, FileText, Loader2, ExternalLink, Edit2, Save, X, RefreshCw, ChevronLeft, Pencil, Search } from 'lucide-react';
import { HSPolicyUploadModal } from './HSPolicyUploadModal';
import { HSPolicyEditor } from './HSPolicyEditor';
import { createPortal } from 'react-dom';
import { HSPolicyProps, PDFFile } from './HSPolicy/types';
import { usePolicyData } from './HSPolicy/hooks/usePolicyData';
import { handleViewPDF, handleDeleteFile, saveDisplayName } from './HSPolicy/components/PolicyActions';

export function HSPolicy({ onBack }: HSPolicyProps) {
  const { loading, error, pdfFiles, setPdfFiles, setError, fetchPDFFiles } = usePolicyData();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [fileToDelete, setFileToDelete] = useState<PDFFile | null>(null);
  const [editingFile, setEditingFile] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [savingName, setSavingName] = useState(false);
  const [showBlankModal, setShowBlankModal] = useState(false);
  const [generatingPdfId, setGeneratingPdfId] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [selectedPolicyForEdit, setSelectedPolicyForEdit] = useState<PDFFile | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Prevent body scroll when any modal is open
  useEffect(() => {
    const isModalOpen = showUploadModal || showDeleteModal || showBlankModal;
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showUploadModal, showDeleteModal, showBlankModal]);

  useEffect(() => {
    if (showUploadModal) {
      console.log('Upload modal shown with props:', {
        bucketName: "hs-policies",
        metadataTable: "hs_policy_files"
      });
    }
  }, [showUploadModal]);

  const showDeleteConfirmation = (file: PDFFile) => {
    setFileToDelete(file);
    setShowDeleteModal(true);
  };

  const startEditing = (file: PDFFile) => {
    setEditingFile(file.id);
    setEditingName(file.displayName || file.name.replace(/\.pdf$/i, ''));
  };

  const cancelEditing = () => {
    setEditingFile(null);
    setEditingName('');
  };

  const handleSaveDisplayName = async (file: PDFFile, newName: string) => {
      setSavingName(true);
    await saveDisplayName(file, newName, setPdfFiles, setError);
      setEditingFile(null);
      setEditingName('');
      setSavingName(false);
  };

  const confirmDelete = async () => {
    if (!fileToDelete) return;
    
    await handleDeleteFile(fileToDelete, () => {}, setError, fetchPDFFiles);
      setShowDeleteModal(false);
      setFileToDelete(null);
  };

  const handlePDFView = async (file: PDFFile) => {
    await handleViewPDF(file, setGeneratingPdfId, setPdfError);
  };



  const handleEditPolicy = (file: PDFFile) => {
    console.log("EDIT CLICK - Policy details:", {
      id: file.id,
      displayName: file.displayName,
      type: file.type,
      contentLength: file.content ? file.content.length : 0,
      hasContent: !!file.content
    });
    
    // Make sure the content field is populated if it exists
    if (file.type === 'created' && file.content) {
      try {
        // Validate content is properly parseable and has sections
        const parsedContent = JSON.parse(file.content);
        console.log("EDIT CLICK - Policy content parsed successfully:", {
          id: file.id,
          sectionsCount: parsedContent.sections ? parsedContent.sections.length : 0,
          hasValidSections: parsedContent.sections && Array.isArray(parsedContent.sections) && parsedContent.sections.length > 0
        });
        
        if (!parsedContent.sections || !Array.isArray(parsedContent.sections) || parsedContent.sections.length === 0) {
          console.warn("EDIT CLICK - Policy content has no valid sections:", parsedContent);
          setPdfError("Policy content does not have valid sections");
          return;
        }
        
        // Log first section for debugging
        if (parsedContent.sections.length > 0) {
          console.log("EDIT CLICK - First section preview:", {
            id: parsedContent.sections[0].id,
            title: parsedContent.sections[0].title,
            contentStart: parsedContent.sections[0].content ? parsedContent.sections[0].content.substring(0, 100) + '...' : 'No content'
          });
        }
        
        // Sections exist, continue with edit
        setSelectedPolicyForEdit({...file});  // Create a new object to ensure reference changes
        console.log("EDIT CLICK - Setting selectedPolicyForEdit:", {...file});
        setShowBlankModal(true);
      } catch (err) {
        console.error("EDIT CLICK - Error parsing policy content:", err);
        setPdfError("Could not parse policy content for editing");
        return;
      }
    } else if (file.type === 'created' && !file.content) {
      console.warn("EDIT CLICK - Created policy has no content data:", file);
      setPdfError("Policy content is missing");
      return;
    } else {
      // For uploaded files or any other case
      console.log("EDIT CLICK - Setting selectedPolicyForEdit (general case):", {...file});
      setSelectedPolicyForEdit({...file});  // Create a new object to ensure reference changes
      setShowBlankModal(true);
    }
  };

  const filteredPdfFiles = pdfFiles.filter(file =>
    file.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Health & Safety Policy</h2>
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
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search policies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 dark:focus:placeholder-gray-300 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600 dark:text-white sm:text-sm"
          />
        </div>
        <div className="flex flex-col sm:flex-row w-full sm:w-auto space-y-2 sm:space-y-0 sm:space-x-4">
          <button
            onClick={() => setShowUploadModal(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-700"
          >
            <FileUp className="h-4 w-4 mr-2" />
            Upload Policy
          </button>
          <button
            onClick={() => setShowBlankModal(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            <Plus className="h-4 w-4 mr-2" />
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
        ) : pdfFiles.length === 0 ? (
          <div className="flex items-center justify-center h-48 bg-gray-50 dark:bg-gray-700/50">
            <p className="text-gray-500 dark:text-gray-400">No policies yet</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white first:rounded-tl-lg">
                      Name
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">
                      Created
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">
                      Last Updated
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">
                      Type
                    </th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 last:rounded-tr-lg">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-600 bg-white dark:bg-gray-800">
                  {filteredPdfFiles.map((file) => (
                    <tr key={file.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-900 dark:text-white first:rounded-bl-lg">
                        {editingFile === file.id ? (
                          <div className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                              className="block w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                            <button
                              onClick={() => handleSaveDisplayName(file, editingName)}
                              disabled={savingName}
                              className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                            >
                              <Save className="h-4 w-4" />
                            </button>
                            <button
                              onClick={cancelEditing}
                              className="text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <span className="mr-2">{file.displayName || file.name}</span>
                            <button
                              onClick={() => handleEditPolicy(file)}
                              className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                              title="Change Policy Name"
                            >
                              <Edit2 className="h-5 w-5" />
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {new Date(file.created_at).toLocaleDateString()}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {file.updated_at && file.updated_at !== file.created_at
                          ? new Date(file.updated_at).toLocaleDateString()
                          : '-'}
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
                              <Pencil className="h-5 w-5" />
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
                {filteredPdfFiles.map((file) => (
                  <div key={file.id} className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm mx-4 my-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        {editingFile === file.id ? (
                          <div className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                              className="block w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                            <button
                              onClick={() => handleSaveDisplayName(file, editingName)}
                              disabled={savingName}
                              className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                            >
                              <Save className="h-4 w-4" />
                            </button>
                            <button
                              onClick={cancelEditing}
                              className="text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <h4 className="text-lg font-semibold text-indigo-600 dark:text-indigo-400 mr-2">
                              {file.displayName || file.name}
                            </h4>
                            <button
                              onClick={() => handleEditPolicy(file)}
                              className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                              title="Change Policy Name"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        {file.type === 'created' && (
                          <button
                            onClick={() => handleEditPolicy(file)}
                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                            title="Edit"
                          >
                            <Pencil className="h-4 w-4" />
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
                        <span className="text-gray-500 dark:text-gray-400 font-medium">Last Updated:</span>
                        <p className="text-gray-900 dark:text-white mt-1">
                          {file.updated_at && file.updated_at !== file.created_at
                            ? new Date(file.updated_at).toLocaleDateString()
                            : '-'}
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

      {/* Modals */}
      {showUploadModal && createPortal(
        <HSPolicyUploadModal
          onClose={() => setShowUploadModal(false)}
          onSuccess={fetchPDFFiles}
        />,
        document.body
      )}

      {showDeleteModal && fileToDelete && createPortal(
        <>
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 dark:bg-gray-900 dark:bg-opacity-50 z-50"></div>
          <div className="fixed inset-0 overflow-y-auto flex items-center justify-center z-50">
            <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-lg-xl p-6 max-w-sm w-full m-4">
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
        </div>
        </>,
        document.body
      )}

      {showBlankModal && createPortal(
        <HSPolicyEditor
          onClose={() => {
            setShowBlankModal(false);
            setSelectedPolicyForEdit(null);
          }}
          onSuccess={fetchPDFFiles}
          existingPolicy={selectedPolicyForEdit}
        />,
        document.body
      )}
    </div>
  );
}