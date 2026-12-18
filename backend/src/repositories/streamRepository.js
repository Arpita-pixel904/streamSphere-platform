import { pool } from '../db/pool.js';

export async function listCreators() {
  const { rows } = await pool.query('SELECT * FROM creators ORDER BY created_at DESC');
  return rows;
}

export async function listCatalogByTier(tier) {
  if (tier) {
    const { rows } = await pool.query(
      'SELECT * FROM catalog_items WHERE tier = $1 ORDER BY created_at DESC',
      [tier]
    );
    return rows;
  }
  const { rows } = await pool.query('SELECT * FROM catalog_items ORDER BY created_at DESC');
  return rows;
}

export async function createSubscriptionRecord({ id, userId, contentId, planTier, amountInr }) {
  const { rows } = await pool.query(
    `INSERT INTO subscriptions (id, user_id, content_id, plan_tier, entitlement_status, amount_inr)
     VALUES ($1, $2, $3, $4, 'ACTIVE', $5)
     RETURNING *`,
    [id, userId, contentId, planTier, amountInr]
  );
  return rows[0];
}