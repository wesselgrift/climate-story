#!/usr/bin/env python3
"""Exports the research in "Climate hypotheses.xlsx" for the method page.

Writes src/data/research.json and copies the Excel file to public/.
Uses only the Python standard library. Counts and chain scores are
calculated here, so they do not depend on saved formula results.
"""
import json
import re
import shutil
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "Climate hypotheses.xlsx"
M = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
REL = "{http://schemas.openxmlformats.org/package/2006/relationships}"


def read_sheet(book, number):
    """Returns (rows, links). A row maps a column letter to its text."""
    sheet = ET.fromstring(book.read(f"xl/worksheets/sheet{number}.xml"))
    rows = []
    for row in sheet.find(M + "sheetData"):
        cells = {}
        for cell in row:
            if cell.get("t") == "inlineStr":
                value = "".join(t.text or "" for t in cell.iter(M + "t"))
            else:
                v = cell.find(M + "v")
                value = v.text if v is not None else ""
            if value:
                cells[re.match(r"[A-Z]+", cell.get("r")).group()] = value.strip()
        cells["row"] = int(row.get("r"))
        rows.append(cells)

    links = {}
    rels_name = f"xl/worksheets/_rels/sheet{number}.xml.rels"
    if rels_name in book.namelist():
        targets = {r.get("Id"): r.get("Target") for r in ET.fromstring(book.read(rels_name)).iter(REL + "Relationship")}
        for link in sheet.iter(M + "hyperlink"):
            links[link.get("ref")] = targets.get(link.get(R + "id"))
    return rows, links


def main():
    with zipfile.ZipFile(SOURCE) as book:
        names = [s.get("name") for s in ET.fromstring(book.read("xl/workbook.xml")).find(M + "sheets")]
        hypo_rows, _ = read_sheet(book, names.index("Hypotheses") + 1)
        evidence_rows, evidence_links = read_sheet(book, names.index("Evidence") + 1)

    sources = []
    for row in evidence_rows[1:]:
        if not row.get("A", "").isdigit():
            continue
        sources.append({
            "hypothesis": int(row["A"]),
            "stance": row["B"],
            "title": row["C"],
            "year": row.get("D", ""),
            "read": row.get("I", ""),
            "url": evidence_links.get(f"J{row['row']}"),
        })

    groups = []
    for row in hypo_rows[1:]:
        number = row.get("A", "")
        if number.isdigit() and "B" in row:
            groups[-1]["hypotheses"].append({
                "number": int(number),
                "text": row["B"],
                "buildsOn": [int(row[c]) for c in ("C", "D") if row.get(c, "").isdigit()],
                "test": row.get("E", ""),
                "score": int(row["I"]),
                "conclude": row.get("L", ""),
                "cannot": row.get("M", ""),
            })
        elif number and "B" not in row and ":" in number:
            # A group heading, such as "THE CAUSE: from CO2 to warming".
            groups.append({"title": number, "hypotheses": []})

    by_number = {h["number"]: h for g in groups for h in g["hypotheses"]}

    def chain(number):
        h = by_number[number]
        return min([h["score"]] + [chain(n) for n in h["buildsOn"]])

    for h in by_number.values():
        h["chainScore"] = chain(h["number"])
        h["sources"] = [{k: v for k, v in s.items() if k != "hypothesis"} for s in sources if s["hypothesis"] == h["number"]]

    count = lambda key: {v: sum(1 for s in sources if s[key] == v) for v in sorted({s[key] for s in sources})}
    data = {
        "hypotheses": len(by_number),
        "sources": len(sources),
        "stance": count("stance"),
        "read": count("read"),
        "groups": groups,
    }
    out = ROOT / "src" / "data" / "research.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    (ROOT / "public").mkdir(exist_ok=True)
    shutil.copyfile(SOURCE, ROOT / "public" / "climate-hypotheses.xlsx")
    print(f"Exported {data['hypotheses']} hypotheses and {data['sources']} sources.")


if __name__ == "__main__":
    main()
