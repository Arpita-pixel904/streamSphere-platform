const backendUrl = process.env.BACKEND_URL || 'http://127.0.0.1:4000';
const analyticsUrl = process.env.ANALYTICS_URL || 'http://127.0.0.1:8000';

async function checkEndpoint(name, url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${name} failed with HTTP ${res.status}`);
  }
  const body = await res.json();
  console.log(`[PASS] ${name}: ${JSON.stringify(body)}`);
}

async function main() {
  await checkEndpoint('backend-health', `${backendUrl}/health`);
  await checkEndpoint('backend-metrics', `${backendUrl}/api/v1/metrics`);
  await checkEndpoint('analytics-health', `${analyticsUrl}/health`);
  await checkEndpoint('analytics-summary', `${analyticsUrl}/api/v1/analytics/summary`);
}

main().catch((err) => {
  console.error(`[FAIL] ${err.message}`);
  process.exit(1);
});