import StreamSphereConsole from '@/components/StreamSphereConsole';
import { fetchCatalog } from '@/lib/api';

export default async function HomePage() {
  const catalog = await fetchCatalog();

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            StreamSphere OTT
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Streaming Catalog, Entitlements & Creator Studio
          </h1>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm text-slate-300">
          Active Titles: <span className="font-semibold text-white">{catalog.length || 1}</span>
        </div>
      </header>

      <StreamSphereConsole initialCatalog={catalog} />
    </main>
  );
}