INSERT INTO creators (id, name, region, verified, revenue_share_pct)
VALUES
  ('crt-101', 'NovaFrame Studios', 'IN', TRUE, 70.00),
  ('crt-102', 'Deccan Cinema Lab', 'IN', TRUE, 72.50)
ON CONFLICT (id) DO NOTHING;

INSERT INTO catalog_items (id, creator_id, title, genre, duration_sec, tier, price_inr, status)
VALUES
  ('cnt-201', 'crt-101', 'Pune Night Sessions (4K)', 'Documentary', 2840, 'PRO', 299.00, 'PUBLISHED'),
  ('cnt-202', 'crt-102', 'Monsoon Rhythms Live', 'Music', 1920, 'STANDARD', 149.00, 'PUBLISHED')
ON CONFLICT (id) DO NOTHING;