import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export const calculateTotalDays = (start: Date, end: Date, type: string): number => {
  if (type.startsWith('half_day')) return 0.5;
  
  // Count only weekdays (Monday to Friday)
  let workingDays = 0;
  const current = new Date(start);
  
  while (current <= end) {
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not Sunday (0) or Saturday (6)
      workingDays++;
    }
    current.setDate(current.getDate() + 1);
  }
  
  return workingDays;
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'approved': return 'text-green-600 bg-green-50';
    case 'denied': return 'text-red-600 bg-red-50';
    default: return 'text-yellow-600 bg-yellow-50';
  }
};

export const getStatusIcon = (status: string) => {
  const className = (() => {
    switch (status) {
      case 'approved':
        return 'h-5 w-5 text-green-500';
      case 'denied':
        return 'h-5 w-5 text-red-500';
      default:
        return 'h-5 w-5 text-yellow-500';
    }
  })();

  switch (status) {
    case 'approved':
      return React.createElement(CheckCircle, { className });
    case 'denied':
      return React.createElement(XCircle, { className });
    default:
      return React.createElement(AlertCircle, { className });
  }
};
