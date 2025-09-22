import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Project Dashboard</h1>

      {user ? (
        <div className="flex items-center gap-4">
          <span className="text-sm">
            Welcome, <strong>{user.username}</strong>
          </span>
          <button
            onClick={logout}
            className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      ) : (
        <span className="text-sm italic">Not logged in</span>
      )}
    </header>
  );
}
