"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/auth";

type Role = "entrepreneur" | "seller" | "admin";

const ADMIN_EMAIL = "dhanushree@1012";
const ADMIN_PASSWORD = "dhanu@1012";

export default function EntrepreneurLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const role: Role = "entrepreneur";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // validate credentials
    const ok = login(email, password, role);
    if (!ok) {
      setError("Invalid email or password. Please sign up if you don&apos;t have an account.");
      return;
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("bizmap_user", JSON.stringify({ email, role }));
    }
    router.push("/entrepreneur/analyze");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-primary-50/30 to-accent-50/30 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md">
        <div className="rounded-2xl border border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-xl shadow-slate-200/50 p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold">Entrepreneur Login</h1>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 px-4 py-3 font-semibold text-white shadow-lg shadow-primary-500/30 transition-all hover:from-primary-600 hover:to-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Sign In
            </button>
            <p className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <a href="/signup/entrepreneur" className="text-primary-600 hover:underline">
                Sign up
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}