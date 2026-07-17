"use client";

import { useEffect } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import MissionControlShell from "../../_components/MissionControlShell";
import ClientForm from "../ClientForm";

export default function NewClientPage() {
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
      <div className="mb-6">
        <button onClick={() => router.push("/mission-control/clients")} className="text-sm font-bold text-primary-200 hover:text-primary-300 mb-1">← Clients</button>
        <h2 className="text-2xl font-black text-neutral-600 dark:text-white">New Client</h2>
      </div>
      <ClientForm />
    </MissionControlShell>
  );
}
