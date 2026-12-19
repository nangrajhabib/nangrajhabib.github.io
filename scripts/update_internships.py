#!/usr/bin/env python3
"""Normalize the curated undergraduate internship data once per day."""
import argparse
import datetime as dt
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "internships.json"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--file", default=str(OUT), help="internship JSON file to refresh")
    args = parser.parse_args()

    path = Path(args.file)
    data = json.loads(path.read_text(encoding="utf-8"))
    today = dt.datetime.now(dt.timezone(dt.timedelta(hours=5, minutes=30))).date()
    internships = data.get("internships", [])

    seen = set()
    normalized = []
    for item in internships:
        item_id = str(item.get("id") or "").strip()
        title = str(item.get("title") or "").strip()
        key = item_id or title.lower()
        if not key or key in seen:
            continue
        seen.add(key)

        deadline = item.get("deadline")
        if deadline:
            try:
                if dt.date.fromisoformat(deadline) < today and item.get("status") == "open":
                    item["status"] = "closed"
            except ValueError:
                pass

        if not item.get("status"):
            item["status"] = "verify"
        normalized.append(item)

    normalized.sort(key=lambda item: (
        item.get("deadline") or "9999-12-31",
        str(item.get("title") or "").lower(),
    ))

    meta = data.get("meta", {})
    meta["last_updated"] = today.isoformat()
    data["meta"] = meta
    data["updated"] = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    data["internships"] = normalized
    data["sources"] = [{
        "source": "Curated official and source pages",
        "ok": True,
        "count": len(normalized),
    }]

    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(normalized)} internships -> {path}")


if __name__ == "__main__":
    main()
