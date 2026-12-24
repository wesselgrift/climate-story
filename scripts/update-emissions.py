#!/usr/bin/env python3
"""Downloads CO2 emissions per country and writes emissions.json.

Source: Our World in Data, CO2 and Greenhouse Gas Emissions dataset.
It is based on the Global Carbon Budget. Licence: CC BY 4.0.
Run with: npm run emissions
Uses only the Python standard library.
"""
import csv
import io
import json
import urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_URL = "https://raw.githubusercontent.com/owid/co2-data/master/owid-co2-data.csv"
REGIONS_URL = "https://ourworldindata.org/grapher/continents-according-to-our-world-in-data.csv?v=1&csvType=full&useColumnShortNames=true"
REGIONS = ["Africa", "Asia", "Europe", "North America", "South America", "Oceania"]
OTHER = ["International aviation", "International shipping"]
# Kosovo has no official ISO code. The map borders use KOS.
SPECIAL_CODES = {"OWID_KOS": "KOS"}


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (climate-story build)"})
    with urllib.request.urlopen(request, timeout=120) as response:
        return list(csv.DictReader(io.StringIO(response.read().decode("utf-8"))))


def number(row, key, digits):
    return round(float(row[key]), digits) if row.get(key) not in (None, "") else None


def record(row):
    return {
        "co2": number(row, "co2", 2),  # million tonnes
        "share": number(row, "share_global_co2", 2),  # % of world, this year
        "perPerson": number(row, "co2_per_capita", 2),  # tonnes per person
        "cumulativeShare": number(row, "share_global_cumulative_co2", 2),  # % of world, all years
    }


def main():
    rows = fetch(DATA_URL)
    region_rows = [r for r in fetch(REGIONS_URL) if r["code"]]
    region_of = {r["code"]: r["owid_region"] for r in region_rows}
    # Some rows in the data have no code, such as Kosovo. The region list has one.
    code_of = {r["entity"]: r["code"] for r in region_rows}

    # The newest year in which the world total is known.
    year = max(int(r["year"]) for r in rows if r["country"] == "World" and r["co2"])
    now = {r["country"]: r for r in rows if int(r["year"]) == year}

    countries = []
    for name, row in sorted(now.items()):
        code = row["iso_code"] or code_of.get(name, "")
        if code not in region_of or not row["co2"]:
            continue
        iso3 = SPECIAL_CODES.get(code, code)
        if len(iso3) != 3:
            continue
        countries.append({"iso3": iso3, "name": name, "region": region_of[code], **record(row)})

    data = {
        "source": {
            "name": "Our World in Data, based on the Global Carbon Budget",
            "url": "https://github.com/owid/co2-data",
            "licence": "CC BY 4.0",
            "licenceUrl": "https://creativecommons.org/licenses/by/4.0/",
        },
        "year": year,
        "fetched": date.today().isoformat(),
        "world": record(now["World"]),
        "regions": [{"name": name, **record(now[name])} for name in REGIONS],
        "other": [{"name": name, **record(now[name])} for name in OTHER if name in now and now[name]["co2"]],
        "countries": countries,
    }
    (ROOT / "emissions.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
    print(f"emissions.json: year {year}, {len(countries)} countries, world {data['world']['co2']} Mt")


if __name__ == "__main__":
    main()
