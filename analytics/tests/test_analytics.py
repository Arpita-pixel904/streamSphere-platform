import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[2]
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))
from fastapi.testclient import TestClient
from analytics.app.main import EVENTS, app

client = TestClient(app)


def test_health_and_event_summary():
    EVENTS.clear()

    health = client.get("/health")
    assert health.status_code == 200
    assert health.json()["status"] == "ok"

    res = client.post(
        "/api/v1/analytics/events",
        json={
            "user_id": "usr-01",
            "content_id": "cnt-201",
            "bitrate": "4K-HDR-ABR",
            "watched_sec": 1420,
            "duration_sec": 2840,
        },
    )
    assert res.status_code == 201
    assert res.json()["completion_pct"] == 50.0

    summary = client.get("/api/v1/analytics/summary")
    assert summary.status_code == 200
    assert summary.json()["unique_viewers"] == 1
    assert summary.json()["bitrate_breakdown"]["4K-HDR-ABR"] == 1