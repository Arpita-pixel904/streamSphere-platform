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
            Streaming Catalog & Entitlements
          </h1>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm text-slate-300">
          Active Titles: <span className="font-semibold text-white">{catalog.length}</span>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {catalog.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-300">
            Backend catalog seed ready on <code>/api/v1/catalog</code>. Start Express API on port 4000 to load live titles.
          </div>
        ) : (
          catalog.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between text-xs text-sky-400">
                <span>{item.genre}</span>
                <span className="rounded bg-slate-800 px-2 py-0.5 font-medium text-slate-200">
                  {item.tier}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-400">
                Duration: {Math.round(item.durationSec / 60)} min • ₹{item.priceInr}
              </p>
            </article>
          ))
        )}
      </section>
    </main>
  );
}