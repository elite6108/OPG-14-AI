// Hook for managing reports data

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../../../../lib/supabase';
import { Report, ACCIDENT_TABLES } from '../types';

interface UseReportsDataReturn {
  reports: Report[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  deleteReport: (reportId: string, tableName: string) => Promise<void>;
}

export const useReportsData = (): UseReportsDataReturn => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const allReports: Report[] = [];
      const processedIds = new Set();
      
      for (const table of ACCIDENT_TABLES) {
        const { data, error: fetchError } = await supabase
          .from(table)
          .select('id, auto_id, report_type, category, created_at, incident_date')
          .order('created_at', { ascending: false });

        if (fetchError) throw fetchError;
        
        if (data) {
          data.forEach((report: any) => {
            if (!processedIds.has(report.auto_id)) {
              processedIds.add(report.auto_id);
              allReports.push({
                ...report,
                table_name: table
              });
            }
          });
        }
      }

      setReports(allReports);
    } catch (err) {
      console.error('Error fetching reports:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch reports');
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteReport = useCallback(async (reportId: string, tableName: string) => {
    try {
      const { error: deleteError } = await supabase
        .from(tableName)
        .delete()
        .eq('id', reportId);

      if (deleteError) throw deleteError;

      // Update local state
      setReports(prevReports => prevReports.filter(r => r.id !== reportId));
    } catch (err) {
      console.error('Error deleting report:', err);
      throw new Error(err instanceof Error ? err.message : 'Failed to delete report');
    }
  }, []);

  const refetch = useCallback(() => {
    fetchReports();
  }, [fetchReports]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  return {
    reports,
    loading,
    error,
    refetch,
    deleteReport
  };
};
