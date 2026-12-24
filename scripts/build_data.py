#!/usr/bin/env python3
"""Generate web/data/study.json for blood-alcohol-widmark-clearance-clock."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 448,
    "slug": "blood-alcohol-widmark-clearance-clock",
    "title": "Widmark Zero-Order Ethanol Clearance Clock",
    "question": "Why doesn’t coffee, cold showers, or running help you sober up faster — and how long does 3 drinks really take to clear?",
    "parent": "MedicineAtlas",
    "section": "Y",
    "section_name": "Strange medicine, senses, sleep & human oddities",
    "places": [
      "GLOBAL",
      "US",
      "GB",
      "AU",
      "IN"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "limits_bac": [
    {
      "name": "India / Japan strict (0.03%)",
      "limit": 0.03
    },
    {
      "name": "Australia / EU common (0.05%)",
      "limit": 0.05
    },
    {
      "name": "US / UK England (0.08%)",
      "limit": 0.08
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
