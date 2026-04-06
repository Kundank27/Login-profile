import Navbar from "../components/Navbar";
import { getStoredUser } from "../utils/session";

export default function Dashboard() {
  const user = getStoredUser();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="mx-auto max-w-5xl p-6">
        <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Dashboard
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Welcome {user?.name || "user"}
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Your account is protected now. You can manage your profile image,
            name, and bio from the profile page without exposing these screens
            to anonymous visitors.
          </p>
        </div>
      </div>
    </div>
  );
}
