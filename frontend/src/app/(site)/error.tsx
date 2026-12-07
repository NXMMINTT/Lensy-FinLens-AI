"use client";

import { useEffect } from "react";

import { ErrorState } from "@/components/finlens/app/States";

/** A page that fails shows this instead of a blank screen (brief V2 checklist 13). */
export default function PageError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="min-h-[70svh] bg-cloud">
      <div className="mx-auto max-w-[760px] px-4 py-24 md:px-6">
        <ErrorState onRetry={reset} detail={error.digest} />
      </div>
    </main>
  );
}
