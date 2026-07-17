"use client";

import { useEffect } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import MissionControlShell from "./MissionControlShell";

export default function ComingSoon({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <MissionControlShell>
      <div className="mb-8">
        <h2 className="text-2xl font-black text-neutral-600 dark:text-white">{title}</h2>
        <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">{description}</p>
      </div>

      <div className="flex flex-col items-center justify-center text-center py-24 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
        <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-600/30 text-primary-200 dark:text-primary-100 mb-4">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </span>
        <p className="text-base font-black text-neutral-600 dark:text-white">Coming soon</p>
        <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1 max-w-sm">
          The {title} module is being built. Check back shortly.
        </p>
      </div>
    </MissionControlShell>
  );
}
