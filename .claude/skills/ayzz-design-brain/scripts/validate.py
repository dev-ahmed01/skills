#!/usr/bin/env python3
"""Check the knowledge ledger for structural consistency."""
import csv
from pathlib import Path

base = Path(__file__).resolve().parents[1] / "knowledge"
def rows(name):
    with (base / name).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f, delimiter="\t"))
principles, sources = rows("principles.tsv"), rows("sources.tsv")
source_ids = {x["id"] for x in sources}
assert len(source_ids) == len(sources), "Duplicate source ID"
assert len({x["id"] for x in principles}) == len(principles), "Duplicate rule ID"
for p in principles:
    assert all(p.get(k) for k in ("id", "category", "evidence_kind", "rule", "source_ids")), p
    assert set(p["source_ids"].split(",")) <= source_ids, p
print(f"PASS: {len(principles)} principles; {len(sources)} sources; all references resolve")
print("Structural validation only; does not establish source truth or audiovisual review.")
