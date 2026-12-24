/** Shop merchandising: brands on the current listing we can ship. */
const SHIPPABLE = new Set([
  "anua",
  "isntree",
  "rom&nd",
  "&nd by rom&nd",
  "romand",
  "beauty of joseon",
  "laneige",
  "sulwhasoo",
  "amorepacific",
  "amore pacific",
  "parnell",
  "armaf",
  "lattafa",
  "afnan",
  "rasasi",
  "al haramain",
  "maison alhambra",
  "french avenue",
  "fragrance world",
  "zimaya",
  "paris corner",
  "medicube",
  "cosrx",
  "innisfree",
  "arencia",
  "the ordinary",
  "ohui",
  "the whoo",
  "miracle",
  "marshique",
  "makeon",
]);

const FRAGRANCE_HINTS = [
  "armaf",
  "lattafa",
  "afnan",
  "rasasi",
  "haramain",
  "alhambra",
  "french avenue",
  "fragrance world",
  "zimaya",
];

export function isShippableBrand(brand?: string | null): boolean {
  if (!brand) return false;
  const key = brand.trim().toLowerCase();
  if (SHIPPABLE.has(key)) return true;
  if (key.includes("rom&nd") || key.includes("romand")) return true;
  if (key.includes("laneige")) return true;
  if (key.includes("sulwhasoo")) return true;
  if (key.includes("amore")) return true;
  if (key.includes("parnell")) return true;
  if (key.includes("isntree")) return true;
  if (FRAGRANCE_HINTS.some((hint) => key.includes(hint))) return true;
  return false;
}
