"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter, useParams } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../../_components/MissionControlShell";
import ClientForm from "../ClientForm";
import { Client } from "../_lib";

export default function EditClientPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const fetchClient = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: Client }>(`/api/v1/clients/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClient(res.data);
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }, [token, id]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchClient();
  }, [token, fetchClient]);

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
        <h2 className="text-2xl font-black text-neutral-600 dark:text-white">
          {client ? `Edit · ${client.name}` : "Edit Client"}
        </h2>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : notFound || !client ? (
        <div className="mc-empty text-center py-20 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
          <p className="text-neutral-300 dark:text-neutral-200 font-medium">Client not found.</p>
        </div>
      ) : (
        <ClientForm initial={client} />
      )}
    </MissionControlShell>
  );
}
