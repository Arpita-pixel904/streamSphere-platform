from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="StreamSphere Analytics Service", version="0.6.0")


class PlaybackEvent(BaseModel):
    user_id: str = Field(..., min_length=1)
    content_id: str = Field(..., min_length=1)
    bitrate: str = Field(default="1080p-ABR")
    watched_sec: int = Field(..., ge=0)
    duration_sec: int = Field(..., gt=0)


EVENTS: list[PlaybackEvent] = []


@app.get("/health")
def health():
    return {"status": "ok", "service": "streamsphere-analytics", "assessment": 6}


@app.post("/api/v1/analytics/events", status_code=201)
def ingest_event(event: PlaybackEvent):
    EVENTS.append(event)
    completion_pct = round(min(100.0, (event.watched_sec / event.duration_sec) * 100.0), 2)
    return {"ingested": True, "total_events": len(EVENTS), "completion_pct": completion_pct}


@app.get("/api/v1/analytics/summary")
def summary():
    if not EVENTS:
        return {
            "total_events": 0,
            "unique_viewers": 0,
            "avg_completion_pct": 0.0,
            "bitrate_breakdown": {},
        }

    unique_viewers = len({e.user_id for e in EVENTS})
    completions = [min(100.0, (e.watched_sec / e.duration_sec) * 100.0) for e in EVENTS]
    avg_completion = round(sum(completions) / len(completions), 2)

    breakdown: dict[str, int] = {}
    for e in EVENTS:
        breakdown[e.bitrate] = breakdown.get(e.bitrate, 0) + 1

    return {
        "total_events": len(EVENTS),
        "unique_viewers": unique_viewers,
        "avg_completion_pct": avg_completion,
        "bitrate_breakdown": breakdown,
    }