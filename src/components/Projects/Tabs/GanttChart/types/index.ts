import React from 'react';

export interface GanttTask {
  id: number;
  text: string;
  description?: string;
  start: Date;
  end: Date;
  duration: number;
  progress: number;
  type: 'task' | 'milestone' | 'summary';
  parent?: number | null;
}

export interface GanttLink {
  id: number;
  source: number;
  target: number;
  type: 'end-to-start' | 'start-to-start' | 'end-to-end' | 'start-to-end';
}

export interface Project {
  id: string;
  name: string;
}

export interface GanttChartTabProps {
  project: Project;
  onBack: () => void;
}

export interface FormData {
  text: string;
  description: string;
  start: Date;
  end: Date;
  duration: number;
  progress: number;
  type: 'task' | 'milestone' | 'summary';
}

export interface ToolbarItem {
  id: string;
  comp: string;
  icon: React.ReactNode;
  text: string;
  className: string;
  handler: () => void;
}
