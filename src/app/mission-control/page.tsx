"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";

export default function MissionControlPage() {
  const { user, isLoading, login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/mission-control/missions");
    }
  }, [user, isLoading, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(email, password);
      router.replace("/mission-control/missions");
    } catch {
      setError("Invalid email or password");
    } finally {
      setSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (user) return null;

  return (
    <div className="mc-login min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mc-login-card bg-white dark:bg-neutral-500 rounded-2xl p-8">
          <p className="mc-login-brand">WAGLOGY <span> / MISSION CONTROL</span></p>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-primary-200/10 dark:bg-primary-200/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-2xl font-black text-neutral-600 dark:text-white">
              Welcome back.
            </h1>
            <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">
              A calm place to move good work forward.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <p className="text-sm text-red-600 dark:text-red-400 font-medium text-center">
                {error}
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-2">
                Email
              </label>
              <input
                id="email"
                autoComplete="username"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-transparent transition-all"
                placeholder="admin@waglogy.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-2">
                Password
              </label>
              <input
                id="password"
                autoComplete="current-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-transparent transition-all"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-6 rounded-xl bg-primary-200 hover:bg-primary-300 text-white font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                "Let’s get started →"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
