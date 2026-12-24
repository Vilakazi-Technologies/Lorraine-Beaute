/** IP is used only to pick a display currency. No tracking, no profiles. */

function isPrivateIp(ip: string): boolean {
  const v = ip.trim().toLowerCase().replace(/^::ffff:/, "");
  if (!v) return true;
  if (v === "127.0.0.1" || v === "::1" || v === "0.0.0.0" || v === "localhost") return true;
  if (v.startsWith("10.") || v.startsWith("192.168.") || v.startsWith("127.") || v.startsWith("169.254.")) {
    return true;
  }
  const m = v.match(/^172\.(\d+)\./);
  if (m) {
    const n = Number(m[1]);
    if (n >= 16 && n <= 31) return true;
  }
  if (v.includes(":")) {
    if (v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80")) return true;
  }
  return false;
}

export function visitorIpFromHeaders(h: Headers): string | null {
  const forwarded = h.get("x-forwarded-for") || "";
  const candidates = [
    ...forwarded.split(",").map((part) => part.trim()),
    h.get("x-real-ip") || "",
    h.get("cf-connecting-ip") || "",
    h.get("x-vercel-forwarded-for") || "",
  ].filter(Boolean);

  for (const raw of candidates) {
    const ip = raw.replace(/^::ffff:/, "").replace(/^\[|\]$/g, "");
    if (ip && !isPrivateIp(ip)) return ip;
  }
  return null;
}

export function prefersNoGeo(h: Headers): boolean {
  const dnt = (h.get("dnt") || "").trim();
  const gpc = (h.get("sec-gpc") || "").trim();
  return dnt === "1" || gpc === "1";
}

function validCountry(value: string | null | undefined): string | null {
  const code = (value || "").trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code) || code === "XX" || code === "T1") return null;
  return code;
}

async function countryFromPublicIp(ip: string): Promise<string | null> {
  const urls = [
    `https://api.country.is/${encodeURIComponent(ip)}`,
    `https://ipwho.is/${encodeURIComponent(ip)}?fields=country_code,success`,
  ];

  for (const url of urls) {
    try {
      const res = await fetch(url, {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(3500),
      });
      if (!res.ok) continue;
      const data = (await res.json()) as {
        country?: string;
        country_code?: string;
        success?: boolean;
      };
      if (data.success === false) continue;
      const code = validCountry(data.country || data.country_code);
      if (code) return code;
    } catch {
      continue;
    }
  }
  return null;
}

export async function detectVisitorCountry(h: Headers): Promise<string> {
  if (prefersNoGeo(h)) return "ZA";

  const vercel = validCountry(h.get("x-vercel-ip-country") || h.get("cf-ipcountry"));
  if (vercel) return vercel;

  const ip = visitorIpFromHeaders(h);
  if (!ip) return "ZA";

  const lookedUp = await countryFromPublicIp(ip);
  return lookedUp || "ZA";
}
