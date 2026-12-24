"""Scrape source listing prices to use as COST when the CSV has no cost column."""
from __future__ import annotations

import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "scripts" / "dupe-raw"
UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9,ko;q=0.8",
}


def get(url: str) -> str:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=35) as r:
        return r.read().decode("utf-8", "ignore")


def parse_csv_rows():
    rows = []
    for p in [
        ROOT / "src" / "data" / "listings_LT-261127-0725.csv",
        Path.home() / "Downloads" / "listings_LT-261127-0725_e28c3322.csv",
        Path.home() / "Downloads" / "listings_LT-261030-7244_aec73760.csv",
        Path.home() / "Downloads" / "listings_LT-261007-4816_25486e4f.csv",
    ]:
        if not p.exists():
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        lines = text.splitlines()
        for line in lines[1:]:
            if not line.strip():
                continue
            # crude split keeping quoted sku
            parts = []
            cur = ""
            q = False
            for ch in line:
                if ch == '"':
                    q = not q
                    continue
                if ch == "," and not q:
                    parts.append(cur.strip())
                    cur = ""
                    continue
                cur += ch
            parts.append(cur.strip())
            if len(parts) < 5:
                continue
            sku = parts[4].split(",")[0].strip()
            rows.append({"name": parts[0], "url": parts[1] if len(parts) > 1 else "", "sku": sku})
    return rows


def first_price(html: str) -> tuple[float, str] | None:
    patterns = [
        (r'"product_price"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?', "KRW"),
        (r'"sale_price"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?', "KRW"),
        (r'"productPrice"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?', "KRW"),
        (r"US\$([0-9]+(?:\.[0-9]+)?)", "USD"),
        (r'"price"\s*:\s*"([0-9]+\.[0-9]{2})"', "USD"),
        (r"item_price[^0-9]{0,40}([0-9]{4,7})", "KRW"),
        (r"판매가[^0-9]{0,20}([0-9,]{4,9})", "KRW"),
        (r"data-price=\"([0-9.]+)\"", "USD"),
        (r"\"price\":([0-9]{4,7})", "KRW"),
    ]
    for pat, cur in patterns:
        m = re.search(pat, html, re.I)
        if not m:
            continue
        raw = m.group(1).replace(",", "")
        try:
            val = float(raw)
        except ValueError:
            continue
        if val <= 0:
            continue
        # KRW cafe24 prices are typically 5 digits; tiny USD like 24.03
        if cur == "KRW" and val < 1000:
            continue
        if cur == "USD" and val > 400:
            continue
        return val, cur
    return None


def shopify_js(url: str):
    if "/products/" not in url:
        return None
    js = url.split("?")[0].rstrip("/") + ".js"
    try:
        data = json.loads(get(js))
        price = data.get("price")
        if isinstance(price, (int, float)) and price > 0:
            # shopify .js price is cents
            if price > 1000:
                return price / 100.0, "KRW" if "parnell" in url or ".kr" in url else "USD"
            return float(price), "USD"
        variants = data.get("variants") or []
        if variants:
            p = variants[0].get("price")
            if p:
                p = float(p)
                if p > 1000:
                    return p / 100.0, "KRW"
                return p, "USD"
    except Exception as e:
        print(" shopify js fail", js, e)
    return None


def main():
    rows = parse_csv_rows()
    print("csv rows", len(rows))
    results = {}
    seen_urls = set()
    for row in rows:
        url = row["url"]
        key = row["sku"]
        if not url:
            continue
        if url in seen_urls and key in results:
            continue
        seen_urls.add(url)
        print("GET", row["name"][:60], url[:90])
        got = None
        try:
            if "parnell.kr" in url or url.endswith(".js"):
                got = shopify_js(url)
            if not got:
                html = get(url)
                got = first_price(html)
        except Exception as e:
            print("  FAIL", e)
            continue
        if got:
            results[key] = {
                "name": row["name"],
                "url": url,
                "amount": got[0],
                "currency": got[1],
            }
            print(" ", got)
        else:
            print("  no price")

    # isntree-global USD catalog as extra map by name
    try:
        ig = json.loads((RAW / "brand-prices.json").read_text(encoding="utf-8"))
        results["_isntree_global"] = ig.get("isntree-global") or []
    except Exception:
        pass

    out = RAW / "listing-costs.json"
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print("wrote", out, "keys", len(results))


if __name__ == "__main__":
    main()
