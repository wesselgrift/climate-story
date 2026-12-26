#!/usr/bin/env python3
"""Downloads national climate measures and writes measures.json and src/data/policies.json.

Sources:
- Net-zero targets: Net Zero Tracker, via Our World in Data.
- Carbon tax, emissions trading and their prices: World Carbon Pricing Database
  (Dolphin and Merkle, Resources for the Future), via Our World in Data.
- Policies in force: Climate Policy Database (NewClimate Institute), CC BY 4.0.
Run with: npm run measures
Uses only the Python standard library.
"""
import csv
import io
import json
import re
import urllib.request
from collections import Counter
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OWID = "https://ourworldindata.org/grapher/{}.csv?v=1&csvType=full&useColumnShortNames=true"
# The newest version of the Climate Policy Database. Look for a newer one at
# https://zenodo.org/records/7774109 (that address always shows the latest version).
POLICIES_URL = "https://zenodo.org/records/19682932/files/ClimatePolicyDatabase_v2025.csv?download=1"
POLICIES_VERSION = "2025"
# The database has one entry for the European Union as a whole.
EU_CODE = "EUE"
EU_MEMBERS = "AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE".split()
# The main sectors of the database. A policy counts under the first one it names.
SECTORS = ["General", "Electricity and heat", "Industry", "Buildings", "Transport", "Agriculture and forestry"]

csv.field_size_limit(10**9)


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (climate-story build)"})
    with urllib.request.urlopen(request, timeout=180) as response:
        return list(csv.DictReader(io.StringIO(response.read().decode("utf-8-sig"))))


def latest(slug):
    """Returns {country code: value} for the newest year of an Our World in Data chart, and that year."""
    rows = [r for r in fetch(OWID.format(slug)) if len(r["code"]) == 3]
    value_key = list(rows[0].keys())[3]
    year = max(r["year"] for r in rows)
    return {r["code"]: r[value_key] for r in rows if r["year"] == year and r[value_key] != ""}, int(year)


def instrument(text):
    """'Has a carbon tax only at a sub-national level' -> 'subnational'."""
    if text is None:
        return None
    if text.startswith("No "):
        return "none"
    return "subnational" if "sub-national" in text else "national"


def main():
    net_zero, net_zero_year = latest("net-zero-targets")
    tax, pricing_year = latest("carbon-tax-instruments")
    ets, _ = latest("carbon-emissions-trading-system")
    tax_price, _ = latest("emissions-weighted-carbon-price")
    ets_price, _ = latest("weighted-carbon-price-ets")

    # National policies that are in force.
    rows = [r for r in fetch(POLICIES_URL) if r["policy_status"] == "In force" and r["jurisdiction"] == "Country"]
    # The makers update these countries every year. Other countries have gaps.
    covered = {r["country_iso"] for r in rows if r["country_update"] == "Annual"}
    policies = {}
    for r in rows:
        code = r["country_iso"]
        named = [s.strip() for s in r["sector"].split(",")]
        sector = next((s for s in named if s in SECTORS), "Other")
        link = re.search(r"https?://\S+", r["reference"])
        year = r["decision_date"][:4]
        policies.setdefault(code, []).append(
            [r["policy_name"].strip(), int(year) if year.isdigit() else None, sector, link.group(0).rstrip(",;") if link else None]
        )
    for items in policies.values():
        items.sort(key=lambda p: (-(p[1] or 0), p[0]))

    countries = {}
    for code in sorted(set(net_zero) | set(tax) | set(ets) | set(policies) - {EU_CODE}):
        # "In law (2050)" -> status "In law", year 2050.
        target = re.match(r"(.+?)(?: \((\d{4})\))?$", net_zero[code]) if code in net_zero else None
        items = policies.get(code)
        countries[code] = {
            "netZero": [target.group(1), int(target.group(2)) if target.group(2) else None] if target else None,
            "tax": instrument(tax.get(code)),
            "trading": instrument(ets.get(code)),
            "taxPrice": round(float(tax_price[code]), 2) if float(tax_price.get(code) or 0) > 0 else None,
            "tradingPrice": round(float(ets_price[code]), 2) if float(ets_price.get(code) or 0) > 0 else None,
            "policies": {
                "total": len(items),
                "sectors": dict(Counter(p[2] for p in items)),
                # False means that the list has gaps.
                "complete": code in covered,
                "newest": max((p[1] for p in items if p[1]), default=None),
            }
            if items
            else None,
        }

    data = {
        "sources": {
            "netZero": {"name": "Net Zero Tracker, via Our World in Data", "url": "https://ourworldindata.org/grapher/net-zero-targets", "year": net_zero_year},
            "pricing": {"name": "World Carbon Pricing Database (Dolphin and Merkle), via Our World in Data", "url": "https://ourworldindata.org/carbon-pricing", "year": pricing_year},
            "policies": {"name": "Climate Policy Database, NewClimate Institute", "url": "https://climatepolicydatabase.org/", "licence": "CC BY 4.0", "version": POLICIES_VERSION},
        },
        "fetched": date.today().isoformat(),
        "eu": {"members": EU_MEMBERS, "total": len(policies.get(EU_CODE, []))},
        "countries": countries,
    }
    (ROOT / "measures.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
    (ROOT / "src/data/policies.json").write_text(json.dumps(policies, ensure_ascii=False, separators=(",", ":")) + "\n")
    listed = sum(len(v) for v in policies.values())
    print(f"measures.json: {len(countries)} countries. policies.json: {listed} policies for {len(policies)} countries.")


if __name__ == "__main__":
    main()
