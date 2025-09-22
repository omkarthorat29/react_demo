// src/pages/ProjectDetails.tsx
import { useParams } from "react-router-dom";
import { useProjects } from "../hooks/useProjects";
import { useTasks } from "../hooks/useTasks";
import { useState } from "react";

export default function ProjectDetails() {
  const { id } = useParams();
  const projectId = Number(id);

  const { projects } = useProjects();
  const { tasks, addTask, toggleTask, removeTask } = useTasks();

  const project = projects.find((p) => p.id === projectId);
  const [title, setTitle] = useState("");

  if (!project) return <p className="p-4">Project not found</p>;

  const projectTasks = tasks.filter((t) => t.projectId === projectId);

  const handleAddTask = () => {
    if (!title.trim()) return;
    addTask({
      id: Date.now(),
      projectId,
      title,
      completed: false,
    });
    setTitle("");
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-2">{project.title}</h2>
      <p className="text-gray-600 mb-4">{project.body}</p>

      {/* Task input */}
      <div className="flex gap-2 mb-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 flex-1 rounded"
          placeholder="New task for this project"
        />
        <button
          onClick={handleAddTask}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* Task list */}
      <ul className="space-y-2">
        {projectTasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center p-2 bg-gray-100 rounded"
          >
            <span
              onClick={() => toggleTask(task.id)}
              className={`cursor-pointer ${
                task.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {task.title}
            </span>
            <button
              onClick={() => removeTask(task.id)}
              className="text-red-500 hover:underline"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
