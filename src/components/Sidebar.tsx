import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <nav className="space-y-4">
        <Link to="/dashboard" className="block hover:text-blue-400">Dashboard</Link>
        <Link to="/projects" className="block hover:text-blue-400">Projects</Link>
        <Link to="/tasks" className="block hover:text-blue-400">Tasks</Link>
      </nav>
    </aside>
  );
}
