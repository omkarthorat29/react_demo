// src/context/TasksContext.tsx
import { createContext, useState, type ReactNode } from "react";

export interface Task {
  id: number;
  projectId: number;
  title: string;
  completed: boolean;
}

interface TasksContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  toggleTask: (id: number) => void;
  removeTask: (id: number) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const TasksContext = createContext<TasksContextType | undefined>(
  undefined
);

export const TasksProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (task: Task) => setTasks((prev) => [...prev, task]);

  const toggleTask = (id: number) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const removeTask = (id: number) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <TasksContext.Provider value={{ tasks, addTask, toggleTask, removeTask }}>
      {children}
    </TasksContext.Provider>
  );
};
