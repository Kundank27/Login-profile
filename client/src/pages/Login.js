import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api";
import { getStoredToken, storeSession } from "../utils/session";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (getStoredToken()) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  const login = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", form);
      storeSession(res.data.user, res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err?.response?.data?.message || "Login failed. Please check your details."
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_top,_#dbeafe,_#1e3a8a_45%,_#020617_100%)] px-4">
      <form
        onSubmit={login}
        className="w-full max-w-md rounded-3xl border border-white/20 bg-white/95 p-8 shadow-2xl backdrop-blur"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
          Welcome back
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">Login</h2>
        <p className="mt-2 text-sm text-slate-500">
          Access your dashboard and profile securely.
        </p>

        <div className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white"
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white"
          />
        </div>

        {error ? (
          <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          className="mt-6 w-full rounded-2xl bg-slate-900 py-3 font-semibold text-white transition hover:bg-blue-600"
        >
          Login
        </button>

        <p className="mt-5 text-center text-sm text-slate-600">
          No account?{" "}
          <Link to="/register" className="font-semibold text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
