const createSeedStore = () => ({
  creators: [
    {
      id: 'crt-101',
      name: 'NovaFrame Studios',
      region: 'IN',
      verified: true,
      revenueSharePct: 70
    }
  ],
  catalog: [
    {
      id: 'cnt-201',
      creatorId: 'crt-101',
      title: 'Pune Night Sessions (4K)',
      genre: 'Documentary',
      durationSec: 2840,
      tier: 'PRO',
      priceInr: 299,
      status: 'PUBLISHED'
    }
  ],
  subscriptions: [],
  aiLogs: []
});

export const store = createSeedStore();

export function resetStore() {
  const fresh = createSeedStore();
  store.creators = fresh.creators;
  store.catalog = fresh.catalog;
  store.subscriptions = fresh.subscriptions;
  store.aiLogs = fresh.aiLogs;
}