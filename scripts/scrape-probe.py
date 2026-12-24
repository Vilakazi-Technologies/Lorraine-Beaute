import json
import re
import urllib.request

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"
}


def get(url: str) -> str:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "ignore")


urls = [
    "https://isntree.com/product/%ED%9E%88%EC%95%84%EB%A3%A8%EB%A1%A0%EC%82%B0-%EC%9B%8C%ED%84%B0-%EC%97%90%EC%84%BC%EC%8A%A4-50ml/154/category/42/display/1/",
    "https://global.gmarket.co.kr/item?goodscode=2961518771",
    "https://anua.us/products.json?limit=50",
    "https://isntree-global.com/products.json?limit=50",
    "https://romand.co.kr/product/detail.html?product_no=154",
]

for url in urls:
    print("=" * 60)
    print(url)
    try:
        html = get(url)
        print("len", len(html), "json?", html.strip()[:1])
        if html.strip().startswith("{") or html.strip().startswith("["):
            data = json.loads(html)
            if isinstance(data, dict) and "products" in data:
                for p in data["products"][:8]:
                    title = p.get("title")
                    price = p.get("variants", [{}])[0].get("price")
                    handle = p.get("handle")
                    print(" ", handle, title, price)
            else:
                print(str(data)[:400])
        else:
            for pat in [
                r'"product_price"\s*:\s*"?([0-9.]+)',
                r"item_price[^0-9]*([0-9,]+)",
                r"salePrice[\"']?\s*[:=]\s*[\"']?([0-9.]+)",
                r"\"price\"\s*:\s*([0-9.]+)",
                r"KRW\s*([0-9,]+)",
            ]:
                m = re.findall(pat, html, re.I)
                if m:
                    print(" ", pat[:40], m[:6])
    except Exception as e:
        print("FAIL", type(e).__name__, e)
