export type TaskType = {
  id: string;
  title: string;
  description?: string;
  assignedTo?: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  estimatedTime?: number;
  actualTime?: number;
  priority: "LOW" | "MEDIUM" | "HIGH";
  deadline: Date;
  projectId: string;
};

export type ProjectType = {
  id: string;
  title: string;
  client: string;
  description?: string;
  budget: number;
  startDate: Date;
  endDate: Date;
  status: "PLANNED" | "ACTIVE" | "COMPLETED";
  createdAt: Date;
  tasks?: TaskType[];
};
