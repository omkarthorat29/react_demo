// providers/AppProviders.tsx
import { AuthProvider } from "../context/AuthContext";
import { ProjectsProvider } from "../context/ProjectsContext";
import { TasksProvider } from "../context/TasksContext";

export const AppProviders = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>
    <ProjectsProvider>
                <TasksProvider>{children}</TasksProvider>
    </ProjectsProvider>
  </AuthProvider>
);
