import { useContext } from "react";
import { ProjectsContext, type ProjectsContextType } from "../context/ProjectsContext";

export const useProjects = (): ProjectsContextType => {
  const context = useContext(ProjectsContext);
  if (!context) throw new Error("useProjects must be used within ProjectsProvider");
  return context;
};
