"""
Build Lorraine Beauté fragrance aisle from Dupe Archive JSON,
and reprice K-beauty/tools at source COST * 1.40.

CSV exports have no cost column. Cost is taken from the linked Korean/source
listing price (KRW cafe24 / Gmarket / official brand USD only when no KRW).
"""
from __future__ import annotations

import json
import re
import urllib.parse
import urllib.request
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "scripts" / "dupe-raw"
DATA = ROOT / "src" / "data"
PUBLIC_FG = ROOT / "public" / "fragrances"

USD_ZAR = 18.5
KRW_ZAR = 0.013
MARKUP = 1.40

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9,ko;q=0.8",
}

LOCAL_CLONE = {
    "armaf-club-de-nuit-untold": "untold.jpg",
    "armaf-club-de-nuit-intense-man-extrait": "cdnim.jpg",
    "lattafa-asad": "asad.jpg",
    "lattafa-khamrah": "khamrah.jpg",
    "afnan-9pm": "nine-pm.jpg",
    "lattafa-yara": "yara.jpg",
    "afnan-supremacy-not-only-intense": "supremacy-noi.jpg",
    "rasasi-hawas": "hawas.jpg",
    "rasasi-hawas-ice": "hawas.jpg",
    "afnan-turathi-blue": "turathi-blue.jpg",
    "lattafa-eclaire": "eclaire.jpg",
    "al-haramain-amber-oud-gold-edition": "amber-oud-gold.jpg",
    "rasasi-la-yuqawam": "la-yuqawam.jpg",
}

LOCAL_INSPIRED = {
    "creed-aventus": "inspired-aventus.jpg",
    "dior-sauvage-elixir": "inspired-sauvage.jpg",
    "kilian-angels-share": "inspired-angels-share.jpg",
    "yves-saint-laurent-y": "inspired-ysl-y.jpg",
    "burberry-her": "inspired-burberry-her.jpg",
    "nishane-hacivat": "inspired-hacivat.jpg",
    "maison-francis-kurkdjian-baccarat-rouge-540": "inspired-br540.jpg",
    "paco-rabanne-invictus-aqua": "inspired-invictus.jpg",
    "bvlgari-le-gemme-tygar": "inspired-tygar.jpg",
    "giardini-di-toscana-bianco-latte": "inspired-bianco-latte.jpg",
    "xerjoff-erba-pura": "inspired-erba-pura.jpg",
    "tom-ford-tuscan-leather": "inspired-tuscan-leather.jpg",
}


def iri(url: str) -> str:
    parts = urllib.parse.urlsplit(url)
    path = urllib.parse.quote(parts.path, safe="/")
    query = urllib.parse.quote(parts.query, safe="=&")
    host = parts.netloc
    return urllib.parse.urlunsplit((parts.scheme, host, path, query, parts.fragment))


def get(url: str) -> str:
    req = urllib.request.Request(iri(url), headers=UA)
    with urllib.request.urlopen(req, timeout=35) as r:
        return r.read().decode("utf-8", "ignore")


def round_zar(amount: float) -> int:
    if amount <= 0:
        return 0
    return int(round(amount))


def zar_from(amount: float, currency: str) -> float:
    c = currency.upper()
    if c == "USD":
        return amount * USD_ZAR
    if c == "KRW":
        return amount * KRW_ZAR
    return amount


def sell_from_cost(amount: float, currency: str) -> int:
    return round_zar(zar_from(amount, currency) * MARKUP)


def compare_at(sell: int) -> int:
    return round_zar(sell * 1.18)


def full_img(url: str | None) -> str:
    if not url:
        return ""
    return url.replace("/perfume-thumbs/", "/perfume/")


def join_notes(vals) -> str:
    if not vals:
        return "Not listed"
    if isinstance(vals, str):
        return vals
    parts = [str(v).strip() for v in vals if str(v).strip()]
    return ", ".join(parts) if parts else "Not listed"


def no_em(text: str) -> str:
    return (
        text.replace("\u2014", ", ")
        .replace("\u2013", "-")
        .replace("—", ", ")
        .replace("–", "-")
    )


def scent_family(accords, season: str | None) -> str:
    if accords:
        name = accords[0].get("name") if isinstance(accords[0], dict) else str(accords[0])
        if name:
            return str(name)
    if season:
        return str(season)
    return "Fragrance"


def wear_tags(season: str | None, sillage: str | None) -> list[str]:
    tags = []
    s = (season or "").lower()
    if "spring" in s or "summer" in s:
        tags.append("Warm weather")
        tags.append("Day")
    if "fall" in s or "winter" in s:
        tags.append("Cool weather")
        tags.append("Evening")
    if "all-year" in s or "all year" in s:
        tags.append("Everyday")
    if sillage and "strong" in sillage.lower():
        tags.append("Statement")
    if not tags:
        tags = ["Everyday"]
    return tags[:3]


def slugify(text: str) -> str:
    t = text.lower()
    out = []
    for ch in t:
        if ch.isalnum():
            out.append(ch)
        else:
            out.append("-")
    s = "".join(out)
    while "--" in s:
        s = s.replace("--", "-")
    return s.strip("-")


def build_fragrances():
    pairs = json.loads((RAW / "pairs.json").read_text(encoding="utf-8"))
    perfumes = json.loads((RAW / "perfumes-full.json").read_text(encoding="utf-8"))

    by_dupe: dict[str, list] = defaultdict(list)
    for p in pairs:
        by_dupe[p["dupe_slug"]].append(p)

    # best original for each clone (highest DNA, then first)
    chosen = []
    for slug, items in by_dupe.items():
        items.sort(key=lambda x: (x.get("dna_match_pct") is None, -(x.get("dna_match_pct") or 0)))
        chosen.append(items[0])
    chosen.sort(key=lambda x: (-(x.get("dna_match_pct") or 0), x["dupe_brand"], x["dupe_name"]))

    # upsells: other clones of same original, else same brand
    by_orig = defaultdict(list)
    by_brand = defaultdict(list)
    for p in chosen:
        by_orig[p["original_slug"]].append(p["dupe_slug"])
        by_brand[p["dupe_brand"]].append(p["dupe_slug"])

    products = []
    for p in chosen:
        slug = p["dupe_slug"]
        dupe = perfumes.get(slug) or {}
        orig = perfumes.get(p["original_slug"]) or {}
        brand = p["dupe_brand"]
        name = p["dupe_name"]
        orig_house = p["original_brand"]
        orig_name = p["original_name"]

        usd = p.get("dupe_price_usd") or p.get("dupe_per_100ml") or dupe.get("price_usd") or dupe.get("per_100ml")
        if not usd:
            usd = 32
        sell = round_zar(float(usd) * USD_ZAR)
        if sell < 90:
            sell = 90

        ml = dupe.get("ml") or p.get("dupe_ml") or 100
        clone_img = ""
        if slug in LOCAL_CLONE and (PUBLIC_FG / LOCAL_CLONE[slug]).exists():
            clone_img = f"/fragrances/{LOCAL_CLONE[slug]}"
        else:
            clone_img = full_img(dupe.get("image") or "")
        insp_slug = p["original_slug"]
        if insp_slug in LOCAL_INSPIRED and (PUBLIC_FG / LOCAL_INSPIRED[insp_slug]).exists():
            insp_img = f"/fragrances/{LOCAL_INSPIRED[insp_slug]}"
        else:
            insp_img = full_img(orig.get("image") or "") or clone_img

        if not clone_img:
            continue

        top = join_notes(dupe.get("top_notes"))
        heart = join_notes(dupe.get("heart_notes"))
        base = join_notes(dupe.get("base_notes"))
        family = scent_family(dupe.get("accords") or [], dupe.get("season") or dupe.get("season"))
        wear = wear_tags(dupe.get("season"), dupe.get("sillage"))

        desc = no_em(
            f"{top}. The bottle we sell is {brand} {name}, inspired by {orig_house} {orig_name}."
        )
        long_d = no_em(
            f"{brand} {name} is the bottle we sell. "
            f"It is inspired by {orig_house} {orig_name}, so you know the family: {family.lower()}. "
            f"It is not {orig_name}, and we do not sell {orig_house}. "
            f"Notes open with {top.lower()}, then {heart.lower()}, with {base.lower()} underneath. "
            f"{ml}ml. Two sprays to start."
        )
        who = no_em(
            f"For {', '.join(wear).lower()} when you want this {family.lower()} profile. "
            f"If {orig_name} is the scent in your head, this is the {brand} bottle on the counter. "
            f"Not the {orig_house} original."
        )

        upsell = [s for s in by_orig[p["original_slug"]] if s != slug][:2]
        if len(upsell) < 3:
            for s in by_brand[brand]:
                if s != slug and s not in upsell:
                    upsell.append(s)
                if len(upsell) >= 3:
                    break
        upsell_ids = [f"fg-{s}"[:48] for s in upsell[:3]]

        pid = f"fg-{slug}"[:60]
        sku = "LB-DA-" + slug[:40].upper()
        store_slug = slugify(f"{brand}-{name}")[:80]

        products.append(
            {
                "id": pid,
                "slug": store_slug,
                "name": f"{brand} {name}" if not name.lower().startswith(brand.lower()) else name,
                "brand": brand,
                "description": desc[:220],
                "longDescription": long_d,
                "price": sell,
                "compareAtPrice": compare_at(sell),
                "category": "fragrance",
                "tags": ["cologne", slugify(brand), "inspired-by"],
                "image": clone_img,
                "images": [clone_img],
                "rating": 0,
                "reviewCount": 0,
                "inStock": True,
                "sku": sku,
                "supplier": "fragrance",
                "upsellIds": upsell_ids,
                "fragrance": {
                    "inspiredBy": orig_name,
                    "inspiredByHouse": orig_house,
                    "inspiredByImage": insp_img,
                    "scentFamily": family,
                    "notes": {"top": top, "heart": heart, "base": base},
                    "whoItsFor": who,
                    "wear": wear,
                    "size": f"{ml}ml",
                    "concentration": "Eau de parfum",
                },
            }
        )

    out = DATA / "fragrance-catalog.json"
    payload = {
        "source": "dupearchive.com pairs.json + perfumes-full.json",
        "updatedAt": "2026-12-12",
        "count": len(products),
        "priceNote": "No supplier fragrance cost. ZAR = Dupe Archive USD display * 18.5, rounded to whole rand.",
        "products": products,
    }
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {len(products)} fragrances -> {out}")
    return products


def cafe24_price(product_no: int, host: str = "https://isntree.com") -> tuple[float, str] | None:
    url = f"{host}/product/detail.html?product_no={product_no}"
    try:
        html = get(url)
    except Exception as e:
        print(" cafe24 fail", url, e)
        return None
    for pat in [
        r'"product_price"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?',
        r'"sale_price"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?',
        r"product_price\s*=\s*'([0-9]+)'",
    ]:
        m = re.search(pat, html, re.I)
        if m:
            val = float(m.group(1))
            if val >= 1000:
                return val, "KRW"
    return None


def olive_young_usd(prdt_no: str) -> float | None:
    url = f"https://global.oliveyoung.com/product/detail?prdtNo={prdt_no}"
    try:
        html = get(url)
    except Exception as e:
        print(" oy fail", prdt_no, e)
        return None
    # Prefer the product price line, not free-shipping threshold
    m = re.search(r"Price\s+US\$([0-9]+(?:\.[0-9]+)?)", html)
    if m:
        return float(m.group(1))
    m = re.search(r"US\$([0-9]+(?:\.[0-9]+)?)", html)
    if m:
        val = float(m.group(1))
        if val < 55:  # skip $60 shipping promo
            return val
    return None


def gmarket_krw(goods: str) -> float | None:
    url = f"https://global.gmarket.co.kr/item?goodscode={goods}"
    try:
        html = get(url)
    except Exception as e:
        print(" gmarket fail", goods, e)
        return None
    # item price often in "price":35700 near the main product
    m = re.search(r"itemPrice[\"']?\s*[:=]\s*[\"']?([0-9]+)", html, re.I)
    if m:
        return float(m.group(1))
    prices = [float(x) for x in re.findall(r'"price"\s*:\s*([0-9]{4,6})', html)]
    prices = [p for p in prices if 5000 <= p <= 200000]
    if prices:
        return prices[0]
    return None


def parnell_price() -> tuple[float, str] | None:
    url = "https://parnell.kr/products/124157771"
    try:
        html = get(url)
    except Exception as e:
        print(" parnell fail", e)
        return None
    m = re.search(r'"price"\s*:\s*([0-9]{4,8})', html)
    if m:
        val = float(m.group(1))
        # shopify liquid often stores cents
        if val > 100000:
            return val / 100.0, "KRW"
        if val > 1000:
            return val, "KRW"
    m = re.search(r"([0-9,]{4,7})\s*원", html)
    if m:
        return float(m.group(1).replace(",", "")), "KRW"
    return None


def match_isntree_global(name: str, items: list) -> float | None:
    n = name.lower()
    n = n.replace("isntree ", "")
    best = None
    best_score = 0
    for it in items:
        t = it["title"].lower()
        score = 0
        for token in ["onion newpair ampoule plus", "gel cream plus 80", "gel cream plus 50",
                      "water essence", "watery sun gel", "airy sun stick", "fresh sun serum",
                      "onion fresh light sun", "hyper niacinamide", "gim pdrn hydro firming",
                      "mugwort calming powder wash 1g", "plum peptide booster",
                      "ultra-low molecular hyaluronic acid mask", "mugwort calming gauze",
                      "airy body sun"]:
            if token in n and token in t:
                score = 10
                break
        if "ampoule+" in n and "ampoule plus" in t and "set" in n:
            # set with gel cream: ampoule 24.03 + small gel ~ half of 29
            return float(it["price"]) + 12
        if score == 0:
            # token overlap
            nt = set(re.findall(r"[a-z0-9]+", n))
            tt = set(re.findall(r"[a-z0-9]+", t))
            score = len(nt & tt)
        if score > best_score:
            best_score = score
            best = float(it["price"])
    if best_score >= 4:
        return best
    return None


def match_anua(name: str, items: list) -> float | None:
    n = name.lower()
    mapping = [
        ("niacinamide 10 txa", ["niacinamide 10 txa 4 serum for brightening and dark spots"], 1.7 if "refill" in n else 1.0),
        ("guasha", ["collagen retinol refining gua sha cream"], 1.0),
        ("gua sha", ["collagen retinol refining gua sha cream"], 1.0),
        ("glow finish", ["invisible glow finish sunstick"], 1.0),
        ("quercetinol pore deep", ["heartleaf quercetinol pore deep cleansing foam"], 1.0),
        ("travel cleansing", ["heartleaf pore control cleansing oil"], 0.7),
        ("capsule mist", ["pdrn hyaluronic acid capsule 100 one day serum", "vita c glutathione brightening capsule mist"], 1.0),
    ]
    for needle, titles, factor in mapping:
        if needle not in n:
            continue
        for it in items:
            tl = it["title"].lower()
            if any(t in tl for t in titles) and float(it["price"] or 0) > 0:
                # skip minis
                if "10ml" in tl or "25ml" in tl or "(10ea)" in tl:
                    continue
                return float(it["price"]) * factor
    return None


def reprice_skincare():
    catalog_path = DATA / "synced-catalog.json"
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    ig = []
    anua = []
    bp = RAW / "brand-prices.json"
    if bp.exists():
        blob = json.loads(bp.read_text(encoding="utf-8"))
        ig = blob.get("isntree-global") or []
        anua = blob.get("anua-us") or []

    # KRW cafe24 for isntree product numbers from CSV URLs
    isntree_nos = {
        "1QVVG6L8PE400": 156,  # powder wash
        "1QVVFUO2DE400": 154,  # water essence
        "1QVVFRKSLE400": 572,  # gim pdrn
        "1QVVFM8DHE400": 146,  # airy sun stick
        "1QVVFLN2TE400": 25,  # hyper niacinamide
        "1QVVFL5O5E400": 36,  # onion ampoule plus
        "1QVVFKLJ9E400": 366,  # fresh sun serum
        "1QVVFJ4CPE400": 208,  # onion sun stick
        "1QVVFIATLE400": 241,  # gel cream 80
        "1QVVFHMA9E400": 122,  # gel cream 50
        "1QVVFH5HTE400": 588,  # body sun
    }
    cost_by_sku: dict[str, tuple[float, str, str]] = {}

    for sku, no in isntree_nos.items():
        got = cafe24_price(no)
        print("isntree", sku, no, got)
        if got:
            cost_by_sku[sku] = (got[0], got[1], f"isntree.com product_no={no} KRW cafe24")

    # extra isntree SKUs from first listing (no product_no in CSV)
    extra_isntree = {
        "1QH6I9K0VL800": None,  # ampoule+ set
        "1QH6I4NT7L800": None,  # plum peptide
        "1QH6I2FQVL800": None,  # HA mask 10
        "1QH6I1USFL800": None,  # mugwort gauze
        "1QH6I18DRL800": None,  # watery sun gel
    }

    oy = olive_young_usd("GA240824983")
    print("olive lip", oy)
    if oy:
        cost_by_sku["1QVVJ4US1E400"] = (oy, "USD", "Olive Young product price USD")

    gm_cushion = gmarket_krw("4479508745")
    print("gmarket cushion", gm_cushion)
    if gm_cushion:
        cost_by_sku["1QVVJ075LE400"] = (gm_cushion, "KRW", "Gmarket item KRW")
    gm_cream = gmarket_krw("2961518771")
    print("gmarket cream", gm_cream)
    if gm_cream:
        cost_by_sku["1QVVIUMCLE400"] = (gm_cream, "KRW", "Gmarket item KRW")
    gm_homme = gmarket_krw("4528930331")
    print("gmarket homme", gm_homme)
    if gm_homme:
        cost_by_sku["1QVVJ0Q29E400"] = (gm_homme, "KRW", "Gmarket item KRW")

    parnell = parnell_price()
    print("parnell", parnell)
    if parnell:
        cost_by_sku["1QVVFFP5HE400"] = (parnell[0], parnell[1], "parnell.kr listing")

    notes = {}
    repriced = []
    for p in catalog["products"]:
        sku = p["sku"]
        name = p["name"]
        cat = p.get("category")
        src = None
        if sku in cost_by_sku:
            amt, cur, src = cost_by_sku[sku]
        else:
            usd = None
            if "isntree" in name.lower() or cat in ("suncare", "masks", "serums", "moisturisers", "cleansers"):
                usd = match_isntree_global(name, ig)
                if usd:
                    src = "isntree-global.com official USD (no KRW cost in CSV)"
                    amt, cur = usd, "USD"
            if src is None and "anua" in name.lower():
                usd = match_anua(name, anua)
                if usd:
                    src = "anua.us official USD (no KRW cost in CSV)"
                    amt, cur = usd, "USD"
            if src is None:
                # last resort: do not use current sell as cost
                notes[sku] = {"skipped": True, "reason": "no cost found"}
                continue

        new_price = sell_from_cost(amt, cur)
        old = p["price"]
        p["price"] = new_price
        p["compareAtPrice"] = compare_at(new_price)
        rec = {
            "sku": sku,
            "name": name,
            "category": cat,
            "cost": amt,
            "costCurrency": cur,
            "costZar": round_zar(zar_from(amt, cur)),
            "sell": new_price,
            "oldSell": old,
            "source": src,
        }
        repriced.append(rec)
        notes[sku] = rec
        print(f"  {sku} cost {amt} {cur} -> R{new_price} (was {old}) [{src}]")

    catalog["updatedAt"] = "2026-12-12T20:00:00.000Z"
    catalog["source"] = (
        catalog.get("source", "")
        + "; prices = source COST x 1.40 (CSV had no cost column; used listing/source prices)"
    )
    catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2), encoding="utf-8")
    (RAW / "reprice-log.json").write_text(json.dumps(repriced, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Repriced {len(repriced)} of {len(catalog['products'])} synced SKUs")
    return repriced


if __name__ == "__main__":
    build_fragrances()
    reprice_skincare()
