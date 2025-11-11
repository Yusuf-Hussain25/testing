export type TodoItem = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
};

export type TodoFilter = "all" | "active" | "completed";


