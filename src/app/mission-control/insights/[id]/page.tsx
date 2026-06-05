"use client";

import { useEffect, useState, use } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import InsightForm from "../InsightForm";

export default function EditInsightPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [insight, setInsight] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!token) return;
    async function fetchInsight() {
      try {
        const res = await apiClient<{ data: unknown }>(`/api/v1/insights/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setInsight(res.data);
      } catch {
        setError("Insight not found");
      } finally {
        setLoading(false);
      }
    }
    fetchInsight();
  }, [token, id]);

  if (isLoading || !user || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !insight) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="text-center">
          <p className="text-neutral-400 dark:text-neutral-200 font-medium mb-4">{error || "Insight not found"}</p>
          <button onClick={() => router.push("/mission-control/insights")} className="text-primary-200 font-bold hover:text-primary-300 transition-colors">
            Back to Insights
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-600">
      <header className="bg-white dark:bg-neutral-500 border-b border-neutral-100 dark:border-neutral-500 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <button onClick={() => router.push("/mission-control/insights")} className="text-sm font-bold text-neutral-400 dark:text-neutral-200 hover:text-primary-200 transition-colors flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            Back
          </button>
          <h1 className="text-lg font-black text-neutral-600 dark:text-white">Edit: {insight.title}</h1>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-6 py-8">
        <InsightForm insight={insight} />
      </main>
    </div>
  );
}
