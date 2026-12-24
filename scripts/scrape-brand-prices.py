import json
import urllib.request

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"
}


def get(url: str) -> str:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read().decode("utf-8", "ignore")


def shopify_all(base: str, pages: int = 8):
    out = []
    for page in range(1, pages + 1):
        url = f"{base}/products.json?limit=250&page={page}"
        try:
            data = json.loads(get(url))
        except Exception as e:
            print("fail", url, e)
            break
        products = data.get("products") or []
        if not products:
            break
        for p in products:
            v = (p.get("variants") or [{}])[0]
            out.append(
                {
                    "handle": p.get("handle"),
                    "title": p.get("title"),
                    "price": v.get("price"),
                    "compare": v.get("compare_at_price"),
                }
            )
        print(base, "page", page, "got", len(products))
    return out


stores = {
    "isntree-global": "https://isntree-global.com",
    "anua-us": "https://anua.us",
    "anua-global": "https://anua.global",
    "beautyofjoseon": "https://beautyofjoseon.com",
}

all_data = {}
for name, base in stores.items():
    print("====", name)
    items = shopify_all(base)
    all_data[name] = items
    print(" total", len(items))
    for it in items[:3]:
        print(" ", it)

# dump
path = r"C:\Users\ayand\Documents\VILATECH\lorraine-beauty-store\scripts\dupe-raw\brand-prices.json"
with open(path, "w", encoding="utf-8") as f:
    json.dump(all_data, f, ensure_ascii=False, indent=2)
print("wrote", path)
