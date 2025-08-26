import { useState, useEffect } from 'react';
import { supabase } from '../../../../../lib/supabase';
import { AccidentStats, AccidentReport, reportTypeToTable } from '../types';

export const useAccidentStats = () => {
  const [stats, setStats] = useState<AccidentStats>({
    totalReports: 0,
    pendingActions: 0,
    daysSinceLastIncident: 0,
    // Year to date statistics
    sevenDayIncapacitation: 0,
    fatality: 0,
    hospitalTreatment: 0,
    illHealth: 0,
    minorAccident: 0,
    nonFatal: 0,
    occupationalDisease: 0,
    personalInjury: 0,
    specifiedInjuries: 0,
    dangerousOccurrence: 0,
    nearMiss: 0,
    environmental: 0,
    propertyDamage: 0,
    unsafeActions: 0,
    unsafeConditions: 0,
    utilityDamage: 0
  });

  const fetchStats = async () => {
    try {
      // Fetch total reports count
      let totalReports = 0;
      const newStats = { ...stats };
      let allActions: Array<{
        report_id: string;
        table_name: string;
        action_id: string;
      }> = [];
      let allIncidentDates: Date[] = [];

      // Fetch counts for each report type and collect actions
      for (const [type, table] of Object.entries(reportTypeToTable)) {
        const { data, error } = await supabase
          .from(table)
          .select('id, actions')
          .not('actions', 'is', null);

        if (error) throw error;
        
        // Count reports
        const countValue = data?.length || 0;
        totalReports += countValue;
        newStats[type as keyof typeof newStats] = countValue;

        // Collect actions from this table
        if (data) {
          data.forEach((report: AccidentReport) => {
            if (report.actions && Array.isArray(report.actions)) {
              report.actions.forEach((action) => {
                allActions.push({
                  report_id: report.id,
                  table_name: table,
                  action_id: action.id || Math.random().toString()
                });
              });
            }
          });
        }
      }

      // Separately collect incident dates from all tables (without any filters)
      for (const [type, table] of Object.entries(reportTypeToTable)) {
        const { data: incidentReports, error: incidentError } = await supabase
          .from(table)
          .select('incident_date')
          .not('incident_date', 'is', null);

        if (incidentError) throw incidentError;

        if (incidentReports) {
          incidentReports.forEach((report: { incident_date: string }) => {
            if (report.incident_date) {
              allIncidentDates.push(new Date(report.incident_date));
            }
          });
        }
      }

      // Fetch completed actions
      const { data: completedActions, error: completedError } = await supabase
        .from('report_actions')
        .select('*')
        .eq('is_completed', true);

      if (completedError) throw completedError;

      // Calculate pending actions by subtracting completed actions
      const completedCount = completedActions?.length || 0;
      const totalActions = allActions.length;
      const pendingActions = totalActions - completedCount;

      // Calculate days since last incident across all tables
      let daysSinceLastIncident = 0;
      if (allIncidentDates.length > 0) {
        // Find the most recent incident date across all tables
        const mostRecentIncident = new Date(Math.max(...allIncidentDates.map(date => date.getTime())));
        daysSinceLastIncident = Math.max(0, Math.floor((new Date().getTime() - mostRecentIncident.getTime()) / (1000 * 60 * 60 * 24)));
      }

      setStats({
        ...newStats,
        totalReports,
        pendingActions,
        daysSinceLastIncident
      });

    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  useEffect(() => {
    // Fetch stats immediately when component mounts
    fetchStats();

    // Set up interval to fetch stats every minute
    const interval = setInterval(fetchStats, 60000);

    // Clean up interval on unmount
    return () => clearInterval(interval);
  }, []);

  return { stats, fetchStats };
};
