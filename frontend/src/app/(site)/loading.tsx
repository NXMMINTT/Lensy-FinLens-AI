import { LoadingState } from "@/components/finlens/app/States";

/** Shown while a page's data loads (brief V2 checklist 13). */
export default function Loading() {
  return (
    <main className="min-h-[70svh] bg-cloud">
      <div className="mx-auto max-w-[1100px] px-4 py-24 md:px-6">
        <LoadingState />
      </div>
    </main>
  );
}
