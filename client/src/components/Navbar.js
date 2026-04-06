import { Link, useNavigate } from "react-router-dom";
import { clearSession, getStoredUser } from "../utils/session";

export default function Navbar() {
  const navigate = useNavigate();
  const user = getStoredUser();

  const logout = () => {
    clearSession();
    navigate("/");
  };

  return (
    <div className="border-b border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">MyApp</h1>
          <p className="text-xs text-slate-500">
            {user?.name ? `Signed in as ${user.name}` : "Secure profile area"}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="text-slate-700 hover:text-slate-950">
            Dashboard
          </Link>
          <Link to="/profile" className="text-slate-700 hover:text-slate-950">
            Profile
          </Link>
          <button
            type="button"
            onClick={logout}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
