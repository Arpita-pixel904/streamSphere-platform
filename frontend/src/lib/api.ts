export interface CatalogItem {
  id: string;
  creatorId: string;
  title: string;
  genre: string;
  durationSec: number;
  tier: 'FREE' | 'STANDARD' | 'PRO';
  priceInr: number;
  status: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || '';

export async function fetchCatalog(): Promise<CatalogItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/catalog`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  }
}