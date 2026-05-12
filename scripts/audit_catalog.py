#!/usr/bin/env python3
"""Audit every registration in src/data/specialLiveries.ts against the live
FR24 API (via the dev proxy at http://localhost:5173).

For each registration we compare the returned `type` and `painted_as`
against what the catalog claims and emit any mismatches.

Run while `npm run dev` is active.
"""

from __future__ import annotations
import json
import re
import sys
import urllib.request
from pathlib import Path
from typing import Dict, List, Optional

CATALOG = Path(__file__).resolve().parent.parent / "src/data/specialLiveries.ts"
PROXY = "http://localhost:5173/api/fr24"
BATCH = 15  # FR24 max comma-separated values per param


# Map ICAO airline code -> rough family of acceptable spellings we use in catalog
ICAO_TO_AIRLINE_HINTS: Dict[str, List[str]] = {
    "AAL": ["American"],
    "ACA": ["Air Canada"],
    "AFR": ["Air France"],
    "AFL": ["Aeroflot"],
    "AIC": ["Air India"],
    "ANA": ["Nippon", "ANA"],
    "ANZ": ["New Zealand"],
    "ASA": ["Alaska"],
    "AVA": ["Avianca"],
    "BAW": ["British Airways"],
    "BEL": ["Brussels"],
    "CCA": ["Air China"],
    "CES": ["China Eastern"],
    "CSN": ["China Southern"],
    "CPA": ["Cathay"],
    "CSC": ["Sichuan"],
    "DAL": ["Delta"],
    "DLH": ["Lufthansa"],
    "EIN": ["Aer Lingus"],
    "ELY": ["El Al"],
    "ETD": ["Etihad"],
    "ETH": ["Ethiopian"],
    "EVA": ["EVA"],
    "FIN": ["Finnair"],
    "GIA": ["Garuda"],
    "HVN": ["Vietnam"],
    "IBE": ["Iberia"],
    "JAL": ["Japan Airlines", "JAL"],
    "JBU": ["JetBlue"],
    "JTA": ["Transocean", "JTA"],
    "KAL": ["Korean"],
    "KLM": ["KLM"],
    "LAN": ["LATAM"],
    "LOT": ["LOT"],
    "MAS": ["Malaysia"],
    "MSR": ["EgyptAir"],
    "PAL": ["Philippine"],
    "QFA": ["Qantas"],
    "QTR": ["Qatar"],
    "RAM": ["Royal Air Maroc"],
    "RYR": ["Ryanair"],
    "SAS": ["SAS"],
    "SIA": ["Singapore"],
    "SVA": ["Saudia"],
    "SWR": ["Swiss"],
    "TAM": ["LATAM"],
    "TAP": ["TAP"],
    "THA": ["Thai"],
    "THY": ["Turkish"],
    "UAE": ["Emirates"],
    "UAL": ["United Airlines"],
    "VIR": ["Virgin Atlantic"],
    "VLG": ["Vueling"],
    "WJA": ["WestJet"],
    "AUA": ["Austrian"],
    "AEE": ["Aegean"],
    "ITY": ["ITA"],
    "AMX": ["Aeroméxico", "Aeromexico"],
    "DHL": ["DHL"],
    "FDX": ["FedEx"],
    "GEC": ["Lufthansa Cargo"],
    "GTI": ["Atlas"],
    "QTQ": ["Qatar"],
    "PIA": ["Pakistan"],
}


def parse_catalog() -> List[dict]:
    """Extract each {id, airline, liveryName, registration, notes} entry."""
    text = CATALOG.read_text()
    entries: List[dict] = []
    pattern = re.compile(
        r'\{\s*id:\s*"([^"]+)",\s*airline:\s*"([^"]+)",'
        r'\s*liveryName:\s*"([^"]+)",\s*registration:\s*"([^"]+)"'
        r'(?:,\s*notes:\s*"([^"]*)")?',
        re.MULTILINE,
    )
    for m in pattern.finditer(text):
        entries.append(
            {
                "id": m.group(1),
                "airline": m.group(2),
                "liveryName": m.group(3),
                "registration": m.group(4).upper(),
                "notes": m.group(5) or "",
            }
        )
    return entries


def fetch_batch(regs: List[str]) -> Dict[str, dict]:
    url = (
        f"{PROXY}/live/flight-positions/full?registrations="
        f"{','.join(regs)}&limit=50"
    )
    req = urllib.request.Request(url, headers={"User-Agent": "curl/8.0"})
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            data = json.loads(r.read()).get("data", [])
    except Exception as e:
        print(f"  ! batch failed: {e}", file=sys.stderr)
        return {}
    out = {}
    for f in data:
        reg = (f.get("reg") or "").upper()
        if reg:
            out[reg] = f
    return out


def airline_matches(claimed: str, painted_as: Optional[str]) -> bool:
    if not painted_as:
        return True  # can't verify, don't flag
    hints = ICAO_TO_AIRLINE_HINTS.get(painted_as.upper(), [])
    if not hints:
        return True  # unknown ICAO, don't flag
    return any(h.lower() in claimed.lower() for h in hints)


def type_matches(claimed_notes: str, fr24_type: Optional[str]) -> bool:
    if not fr24_type or not claimed_notes:
        return True
    t = fr24_type.upper()
    n = claimed_notes.upper()
    # heuristic mapping
    rules = [
        ("A380", ["A380"]),
        ("A350", ["A350"]),
        ("A340", ["A340"]),
        ("A330", ["A330"]),
        ("A321", ["A321"]),
        ("A320", ["A320"]),
        ("A319", ["A319"]),
        ("A220", ["A220"]),
        ("B789", ["787-9", "787-9"]),
        ("B788", ["787-8"]),
        ("B78X", ["787-10"]),
        ("B77W", ["777-300"]),
        ("B77L", ["777F", "777-200LR", "777-200"]),
        ("B772", ["777-200"]),
        ("B763", ["767-300"]),
        ("B764", ["767-400"]),
        ("B752", ["757-200"]),
        ("B753", ["757-300"]),
        ("B748", ["747-8"]),
        ("B744", ["747-4"]),
        ("B737", ["737"]),
        ("B738", ["737-800"]),
        ("B739", ["737-900"]),
        ("B38M", ["737 MAX 8", "737-8"]),
        ("B39M", ["737 MAX 9", "737-9"]),
        ("BCS3", ["A220-300"]),
        ("BCS1", ["A220-100"]),
    ]
    for fr, expected_subs in rules:
        if fr in t:
            return any(sub in n for sub in expected_subs)
    return True


def main():
    entries = parse_catalog()
    print(f"Parsed {len(entries)} catalog entries\n")
    regs = [e["registration"] for e in entries]
    by_reg = {e["registration"]: e for e in entries}

    live: Dict[str, dict] = {}
    for i in range(0, len(regs), BATCH):
        chunk = regs[i : i + BATCH]
        print(f"Fetching batch {i // BATCH + 1} ({len(chunk)} regs)...")
        live.update(fetch_batch(chunk))

    print(f"\n{len(live)} of {len(regs)} airframes are airborne / transmitting right now.\n")

    flying = []
    not_flying = []
    type_mismatch = []
    airline_mismatch = []

    for reg, e in by_reg.items():
        f = live.get(reg)
        if not f:
            not_flying.append(e)
            continue
        flying.append((e, f))
        if not type_matches(e["notes"], f.get("type")):
            type_mismatch.append((e, f))
        if not airline_matches(e["airline"], f.get("painted_as")):
            airline_mismatch.append((e, f))

    if type_mismatch:
        print("=== TYPE MISMATCHES (catalog notes vs FR24 type) ===")
        for e, f in type_mismatch:
            print(
                f"  {e['registration']:8} catalog='{e['notes']}' "
                f"  fr24={f.get('type')}  ({e['airline']} / {e['liveryName']})"
            )
        print()

    if airline_mismatch:
        print("=== AIRLINE MISMATCHES (catalog airline vs FR24 painted_as) ===")
        for e, f in airline_mismatch:
            print(
                f"  {e['registration']:8} catalog='{e['airline']}'  "
                f"fr24 painted_as={f.get('painted_as')}  operating_as={f.get('operating_as')}  ({e['liveryName']})"
            )
        print()

    print("=== AIRBORNE (sample of confirmed entries) ===")
    for e, f in flying[:15]:
        print(
            f"  OK  {e['registration']:8} {f.get('type'):5} "
            f"{f.get('painted_as') or '?':4} -> {e['airline'][:25]:25} | {e['liveryName']}"
        )
    if len(flying) > 15:
        print(f"  ... + {len(flying) - 15} more flying")
    print()

    print(f"=== NOT FLYING RIGHT NOW ({len(not_flying)} entries) ===")
    print("(these are not necessarily wrong — could be on the ground / parked)")
    for e in not_flying[:50]:
        print(f"  ?   {e['registration']:8} {e['airline'][:25]:25} | {e['liveryName']}")
    if len(not_flying) > 50:
        print(f"  ... + {len(not_flying) - 50} more")


if __name__ == "__main__":
    main()
