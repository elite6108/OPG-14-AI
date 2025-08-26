export interface Project {
  id: string;
  name: string;
}

export interface SignOffTabProps {
  project: Project;
}

export interface SignOff {
  id: string;
  project_id: string;
  created_at: string;
}

export interface PDFGenerationOptions {
  projectName: string;
  date: string;
  projectId: string;
  signoffId: string;
  createdAt: string; // Raw ISO date string for filename generation
}
