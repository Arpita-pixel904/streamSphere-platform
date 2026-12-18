'use client';

import { useState } from 'react';
import {
  checkEntitlement,
  createSubscription,
  requestAiRecommendation,
  type CatalogItem,
  type EntitlementResult,
  type SubscriptionRecord
} from '@/lib/api';

interface Props {
  initialCatalog: CatalogItem[];
}

export default function StreamSphereConsole({ initialCatalog }: Props) {
  const [activeTab, setActiveTab] = useState<'catalog' | 'subscriptions' | 'studio' | 'ai'>('catalog');
  const [selectedContentId, setSelectedContentId] = useState(initialCatalog[0]?.id || 'cnt-201');
  const [userId, setUserId] = useState('usr-01');
  const [planTier, setPlanTier] = useState<'FREE' | 'STANDARD' | 'PRO'>('PRO');
  const [subscriptions, setSubscriptions] = useState<SubscriptionRecord[]>([]);
  const [entitlement, setEntitlement] = useState<EntitlementResult | null>(null);
  const [aiPrompt, setAiPrompt] = useState('Curate weekend 4K documentaries and live sessions');
  const [aiSummary, setAiSummary] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [busy, setBusy] = useState(false);

  const catalog = initialCatalog.length
    ? initialCatalog
    : [
        {
          id: 'cnt-201',
          creatorId: 'crt-101',
          title: 'Pune Night Sessions (4K)',
          genre: 'Documentary',
          durationSec: 2840,
          tier: 'PRO' as const,
          priceInr: 299,
          status: 'PUBLISHED'
        }
      ];

  async function handleSubscribe() {
    setBusy(true);
    setStatusMessage('');
    try {
      const record = await createSubscription({
        userId,
        contentId: selectedContentId,
        planTier
      });
      setSubscriptions((prev) => [record, ...prev]);
      setStatusMessage(`Subscription active: ${record.id} (₹${record.amountInr})`);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Subscription error');
    } finally {
      setBusy(false);
    }
  }

  async function handleCheckAccess() {
    setBusy(true);
    setStatusMessage('');
    try {
      const result = await checkEntitlement({
        userId,
        contentId: selectedContentId,
        planTier
      });
      setEntitlement(result);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Entitlement check error');
    } finally {
      setBusy(false);
    }
  }

  async function handleAiCurate() {
    setBusy(true);
    setStatusMessage('');
    try {
      const res = await requestAiRecommendation(aiPrompt);
      setAiSummary(`${res.recommendation.summary} • Bitrate: ${res.recommendation.suggestedBitrate}`);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'AI request error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(['catalog', 'subscriptions', 'studio', 'ai'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
              activeTab === tab
                ? 'bg-sky-500 text-slate-950'
                : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700'
            }`}
          >
            {tab === 'studio' ? 'Creator Studio' : tab}
          </button>
        ))}
      </div>

      {statusMessage && (
        <div className="rounded-lg border border-sky-500/40 bg-sky-950/40 px-4 py-3 text-sm text-sky-200">
          {statusMessage}
        </div>
      )}

      {activeTab === 'catalog' && (
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {catalog.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
            >
              <div className="flex items-center justify-between text-xs text-sky-400">
                <span>{item.genre}</span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-200">{item.tier}</span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-400">
                {Math.round(item.durationSec / 60)} min • ₹{item.priceInr}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedContentId(item.id);
                  setActiveTab('subscriptions');
                }}
                className="mt-4 rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-slate-700"
              >
                Manage Entitlement
              </button>
            </article>
          ))}
        </section>
      )}

      {activeTab === 'subscriptions' && (
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <h2 className="text-lg font-semibold text-white">Subscription & Entitlement Check</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs text-slate-400">
                User ID
                <input
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                />
              </label>
              <label className="text-xs text-slate-400">
                Plan Tier
                <select
                  value={planTier}
                  onChange={(e) => setPlanTier(e.target.value as 'FREE' | 'STANDARD' | 'PRO')}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                >
                  <option value="FREE">FREE</option>
                  <option value="STANDARD">STANDARD</option>
                  <option value="PRO">PRO</option>
                </select>
              </label>
            </div>
            <label className="block text-xs text-slate-400">
              Content Title
              <select
                value={selectedContentId}
                onChange={(e) => setSelectedContentId(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                {catalog.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title} ({item.tier})
                  </option>
                ))}
              </select>
            </label>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={handleSubscribe}
                className="rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-50"
              >
                Activate Subscription
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleCheckAccess}
                className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 disabled:opacity-50"
              >
                Check Playback Access
              </button>
            </div>
            {entitlement && (
              <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs text-slate-300">
                Allowed: <strong>{String(entitlement.allowed)}</strong> • Reason:{' '}
                <strong>{entitlement.reason}</strong>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <h2 className="text-lg font-semibold text-white">Recent Entitlements</h2>
            {subscriptions.length === 0 ? (
              <p className="mt-3 text-sm text-slate-400">No active subscriptions created in this session yet.</p>
            ) : (
              <ul className="mt-3 space-y-2 text-sm">
                {subscriptions.map((sub) => (
                  <li key={sub.id} className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2">
                    <span className="font-medium text-white">{sub.userId}</span> → {sub.contentId} (
                    {sub.planTier}, ₹{sub.amountInr})
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {activeTab === 'studio' && (
        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <h2 className="text-lg font-semibold text-white">Creator Studio & Revenue Share</h2>
          <p className="mt-2 text-sm text-slate-400">
            Default partner split: <strong>70% Creator Share</strong> • ABR profiles: 720p-ABR, 1080p-ABR, 4K-HDR-ABR.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
              <div className="text-xs text-slate-400">Registered Creators</div>
              <div className="mt-1 text-2xl font-bold text-white">2</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
              <div className="text-xs text-slate-400">Published Streams</div>
              <div className="mt-1 text-2xl font-bold text-white">{catalog.length}</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
              <div className="text-xs text-slate-400">DRM / Token Mode</div>
              <div className="mt-1 text-2xl font-bold text-sky-400">HMAC-HLS</div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'ai' && (
        <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <h2 className="text-lg font-semibold text-white">AI Streaming Curator</h2>
          <textarea
            rows={3}
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            className="w-full rounded-md border border-slate-700 bg-slate-950 p-3 text-sm text-white"
          />
          <button
            type="button"
            disabled={busy}
            onClick={handleAiCurate}
            className="rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-50"
          >
            Generate Recommendation
          </button>
          {aiSummary && (
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4 text-sm text-sky-200">
              {aiSummary}
            </div>
          )}
        </section>
      )}
    </div>
  );
}