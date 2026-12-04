"""
Sudan Response Data Lab: data update script.

Pulls the latest displacement figures for people from Sudan from the
UNHCR Refugee Data Finder API (no key needed), saves them as CSV files,
and rebuilds data/data.js, which the website reads.

Usage:
    python scripts/update_data.py            # download fresh data, then build
    python scripts/update_data.py --offline  # rebuild data.js from the CSVs only

Only the Python standard library is used, so there is nothing to install.
Hand-curated headline figures live in data/key_figures.csv. Edit that file
by hand and always include the source name, date and link.
"""

import csv
import json
import sys
import urllib.request
from datetime import date, datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
API = "https://api.unhcr.org/population/v1/population/"
ORIGIN = "SDN"          # Sudan, as country of origin
FIRST_YEAR = 2015
TOP_HOSTS = 10          # how many host countries to show on the chart
ALWAYS_SHOW = {"USA"}   # keep the United States in the table for a US audience


def get_json(params):
    query = "&".join(f"{k}={v}" for k, v in params.items())
    req = urllib.request.Request(f"{API}?{query}", headers={"User-Agent": "sudan-response-data-lab"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.load(resp)


def num(value):
    """The API returns some zeros as strings and some blanks as '-'."""
    try:
        return int(value)
    except (TypeError, ValueError):
        return 0


def latest_year_with_data():
    """UNHCR publishes each year's figures in the middle of the next year."""
    this_year = date.today().year
    for year in range(this_year, FIRST_YEAR, -1):
        items = get_json({"limit": 1, "year": year, "coo": ORIGIN, "cf_type": "ISO"}).get("items", [])
        if items and num(items[0].get("refugees")) > 0:
            return year
    raise RuntimeError("No UNHCR data found for Sudan")


def download():
    last = latest_year_with_data()
    print(f"Latest UNHCR year with data: {last}")

    items = get_json({"limit": 100, "yearFrom": FIRST_YEAR, "yearTo": last, "coo": ORIGIN, "cf_type": "ISO"})["items"]
    rows = sorted(
        ({
            "year": int(i["year"]),
            "idps": num(i.get("idps")),
            "refugees": num(i.get("refugees")),
            "asylum_seekers": num(i.get("asylum_seekers")),
            "returned_refugees": num(i.get("returned_refugees")),
        } for i in items),
        key=lambda r: r["year"],
    )
    write_csv(DATA / "displacement_by_year.csv", rows)

    hosts = []
    page = 1
    while True:
        resp = get_json({"limit": 100, "page": page, "year": last, "coo": ORIGIN, "coa_all": "true", "cf_type": "ISO"})
        for i in resp["items"]:
            iso = i.get("coa_iso") or i.get("coa")
            if iso == ORIGIN:  # skip the Sudan-to-Sudan row
                continue
            ref, asy = num(i.get("refugees")), num(i.get("asylum_seekers"))
            hosts.append({"year": last, "country": i.get("coa_name"), "iso3": iso,
                          "refugees": ref, "asylum_seekers": asy, "total": ref + asy})
        if page >= int(resp.get("maxPages", 1)):
            break
        page += 1
    hosts.sort(key=lambda r: r["total"], reverse=True)
    keep = hosts[:TOP_HOSTS] + [h for h in hosts[TOP_HOSTS:] if h["iso3"] in ALWAYS_SHOW]
    write_csv(DATA / "hosts_latest.csv", keep)
    write_csv(DATA / "hosts_all.csv", hosts)
    print(f"Saved {len(rows)} years and {len(hosts)} host countries")


def write_csv(path, rows):
    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)


def read_csv(path, numeric=()):
    with open(path, encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    for r in rows:
        for k in numeric:
            r[k] = int(r[k])
    return rows


def build():
    series = read_csv(DATA / "displacement_by_year.csv",
                      ("year", "idps", "refugees", "asylum_seekers", "returned_refugees"))
    hosts = read_csv(DATA / "hosts_latest.csv", ("year", "refugees", "asylum_seekers", "total"))
    figures = read_csv(DATA / "key_figures.csv", ("value",))

    last = series[-1]
    figures.append({
        "id": "abroad",
        "label": f"Refugees and asylum seekers from Sudan in other countries, end of {last['year']}",
        "value": last["refugees"] + last["asylum_seekers"],
        "display": f"{(last['refugees'] + last['asylum_seekers']) / 1e6:.1f} million",
        "as_of": f"End of {last['year']}",
        "source_name": "UNHCR Refugee Data Finder",
        "source_url": "https://www.unhcr.org/refugee-statistics/",
    })

    payload = {
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "key_figures": figures,
        "displacement_by_year": series,
        "hosts_latest": hosts,
        "sources": {
            "unhcr": "UNHCR Refugee Data Finder API, https://api.unhcr.org/docs/refugee-statistics.html",
        },
    }
    out = DATA / "data.js"
    out.write_text(
        "// Generated by scripts/update_data.py. Do not edit by hand.\n"
        f"window.SRDL_DATA = {json.dumps(payload, indent=2)};\n",
        encoding="utf-8",
    )
    print(f"Wrote {out.relative_to(ROOT)}")


if __name__ == "__main__":
    if "--offline" not in sys.argv:
        download()
    build()
