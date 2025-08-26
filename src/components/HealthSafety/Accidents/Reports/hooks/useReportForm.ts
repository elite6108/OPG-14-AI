// Hook for managing report form state and operations

import { useState, useCallback } from 'react';
import { supabase } from '../../../../../lib/supabase';
import { Report } from '../types';
import { convertToCamelCase } from '../utils/reportUtils';

interface UseReportFormReturn {
  selectedReport: Report | null;
  selectedReportData: any;
  selectedFormType: string;
  isEditing: boolean;
  loading: boolean;
  error: string | null;
  editReport: (report: Report) => Promise<void>;
  clearForm: () => void;
  setFormType: (formType: string) => void;
}

// Define columns for each table type (excluding columns that don't exist)
const getTableColumns = (tableName: string): string => {
  if (tableName === 'accidents_utilitydamage') {
    // Utility damage table doesn't have basic_cause_of_incident column
    return `id, auto_id, report_type, category, incident_location, incident_date, 
            incident_description, source_of_hazard, root_cause_work_environment, 
            root_cause_human_factors, root_cause_ppe, root_cause_management, 
            root_cause_plant_equipment, actions_taken, actions, damage_details, 
            cost_estimate, utility_company, reference_number, file_urls, created_at, updated_at`;
  }
  // For other tables, use * to get all columns
  return '*';
};

export const useReportForm = (): UseReportFormReturn => {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [selectedReportData, setSelectedReportData] = useState<any>(null);
  const [selectedFormType, setSelectedFormType] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const editReport = useCallback(async (report: Report) => {
    setLoading(true);
    setError(null);

    try {
      console.log('Editing report:', report);
      console.log('Table name:', report.table_name);
      console.log('Report ID:', report.id);

      // Fetch the complete record data from the specific table
      const { data, error: fetchError } = await supabase
        .from(report.table_name)
        .select(getTableColumns(report.table_name))
        .eq('id', report.id)
        .single();

      if (fetchError) {
        console.error('Supabase fetch error:', fetchError);
        throw fetchError;
      }

      console.log('Fetched data:', data);

      if (data) {
        // Convert snake_case to camelCase for form fields
        const formattedData = convertToCamelCase(data);

        console.log('Formatted data:', formattedData);

        setSelectedReport(report);
        setSelectedReportData(formattedData);
        setSelectedFormType(report.table_name.replace('accidents_', ''));
      }
    } catch (err) {
      console.error('Error in editReport:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch report data');
    } finally {
      setLoading(false);
    }
  }, []);

  const clearForm = useCallback(() => {
    setSelectedReport(null);
    setSelectedReportData(null);
    setSelectedFormType('');
    setError(null);
  }, []);

  const setFormType = useCallback((formType: string) => {
    setSelectedFormType(formType);
  }, []);

  const isEditing = selectedReport !== null;

  return {
    selectedReport,
    selectedReportData,
    selectedFormType,
    isEditing,
    loading,
    error,
    editReport,
    clearForm,
    setFormType
  };
};
