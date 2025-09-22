// src/pages/Projects.tsx
import { Link } from "react-router-dom";
import { useProjects } from "../hooks/useProjects";
import ProjectForm from "../components/ProjectForm";
import type { Project } from "../types";

export default function Projects() {
  const { projects, addProject } = useProjects();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Projects</h2>

      {/* Project form */}
      <ProjectForm
        onSuccess={(newProject: Project) => addProject(newProject)}
      />

      {/* Projects list */}
      <ul className="space-y-2 mt-4">
        {projects.length === 0 && (
          <li className="text-gray-500 italic">No projects yet. Add one above.</li>
        )}
        {projects.map((p) => (
          <li
            key={p.id}
            className="p-3 bg-gray-100 rounded hover:bg-gray-200 flex justify-between"
          >
            <span>{p.title}</span>
            <Link
              to={`/projects/${p.id}`}
              className="text-blue-600 hover:underline"
            >
              View
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
