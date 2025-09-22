import { createContext, useEffect, useState, type ReactNode } from "react";

interface Project {
  id: number;
  title: string;
  body: string;
}

export interface ProjectsContextType {
  projects: Project[];
  addProject: (p: Project) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const ProjectsContext = createContext<ProjectsContextType | undefined>(
  undefined
);

export const ProjectsProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>([]);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("projects");
    if (stored) setProjects(JSON.parse(stored));
  }, []);

  const addProject = (p: Project) => {
    setProjects((prev) => {
      const updated = [p, ...prev];
      localStorage.setItem("projects", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <ProjectsContext.Provider value={{ projects, addProject }}>
      {children}
    </ProjectsContext.Provider>
  );
};
