import { LoadingState } from "./States";

/**
 * The loading screen of a page (brief V2 checklist 13). Each route folder that may show it has a
 * loading.tsx using this, except folders holding a page that calls notFound(): a loading boundary
 * above such a page sends status 200 before the page can say 404 (see sitemap.test.ts).
 */
export function PageLoading() {
  return (
    <main className="min-h-[70svh] bg-cloud">
      <div className="mx-auto max-w-[1100px] px-4 py-24 md:px-6">
        <LoadingState />
      </div>
    </main>
  );
}
