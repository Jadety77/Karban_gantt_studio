"use client";

import { useState } from "react";

export default function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        onLogin();
      } else {
        const data = await res.json().catch(() => ({}));
        setError((data && (data.detail || data.error)) || "Login failed");
      }
    } catch (err) {
      setError("Network error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      {/* Background layers */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,_rgba(32,157,215,0.12),_transparent_25%),radial-gradient(circle_at_90%_80%,_rgba(117,57,145,0.08),_transparent_20%),linear-gradient(180deg,rgba(236,173,10,0.03),rgba(32,157,215,0.02))] blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(221,234,244,0.35),rgba(250,245,240,0.35))] mix-blend-overlay" />
      </div>

      <div className="w-full max-w-md">
        <div className="backdrop-blur-sm rounded-2xl bg-white/70 border border-[var(--stroke)] p-8 shadow-[var(--shadow)]">
          <div className="mb-6">
            <div>
              <div className="text-xs font-semibold text-[var(--black-text)]">KANBAN STUDIO</div>
              <div className="mt-1 text-[10px] text-[var(--gray-text)] opacity-70">...a project management mvp</div>
            </div>
            <h1 className="mt-3 text-3xl font-display font-extrabold text-[var(--navy-dark)]">Welcome back</h1>
            <p className="mt-2 text-sm text-[var(--gray-text)]">Sign in to continue to your Kanban board.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error ? <div className="text-sm text-red-600">{error}</div> : null}

            <div>
              <label className="block text-xs font-medium text-[var(--navy-dark)] mb-2">Username</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-full border border-[rgba(3,33,71,0.08)] bg-white/60 px-4 py-3 outline-none transition focus:shadow-[0_8px_24px_rgba(32,157,215,0.12)] focus:border-[var(--primary-blue)]"
                autoComplete="username"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--navy-dark)] mb-2">Password</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="w-full rounded-full border border-[rgba(3,33,71,0.08)] bg-white/60 px-4 py-3 outline-none transition focus:shadow-[0_8px_24px_rgba(32,157,215,0.12)] focus:border-[var(--primary-blue)]"
                autoComplete="current-password"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[var(--primary-blue)] to-[#176fa0] px-6 py-3 text-white font-semibold shadow-md transform transition hover:-translate-y-0.5 active:translate-y-0"
              >
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
