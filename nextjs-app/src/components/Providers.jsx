"use client";

import React, { useState, useEffect } from "react";
import { QueryClient } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import { AdminAuthProvider } from "../context/AdminAuthContext";
import { usePrefetchLocations } from "../services/api";

function LocationWarmup() {
  const prefetchLocations = usePrefetchLocations();

  useEffect(() => {
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      window.requestIdleCallback(() => prefetchLocations());
    } else {
      setTimeout(() => prefetchLocations(), 300);
    }
  }, [prefetchLocations]);

  return null;
}

export default function Providers({ children }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 30,
            gcTime: 1000 * 60 * 60 * 24,
            refetchOnWindowFocus: false,
            refetchOnMount: false,
            retry: 2,
          },
        },
      })
  );

  const [persister] = useState(() =>
    createSyncStoragePersister({
      storage: typeof window !== "undefined" ? window.localStorage : undefined,
      key: "TANSTACK_QUERY_CACHE_V1",
    })
  );

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister, maxAge: 1000 * 60 * 60 * 24 }}
    >
      <AdminAuthProvider>
        <LocationWarmup />
        {children}
      </AdminAuthProvider>
    </PersistQueryClientProvider>
  );
}
