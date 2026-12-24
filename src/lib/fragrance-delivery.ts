/**
 * Fragrance delivery restriction. Applies to fragrance products only; the rest
 * of the catalogue keeps the standard store-wide delivery.
 */
export const FRAGRANCE_DELIVERY_NOTICE =
  "Fragrance Delivery Notice: Our fragrance collection is currently available for delivery in Pretoria and Johannesburg only. We are working towards expanding availability to additional locations.";

export const FRAGRANCE_DELIVERY_CITY_ERROR =
  "Fragrance orders can only be delivered to Pretoria or Johannesburg. Please enter Pretoria or Johannesburg as the shipping city, or remove the fragrance items from your bag.";

const ALLOWED_FRAGRANCE_CITIES = ["pretoria", "johannesburg"] as const;

export function normalizeCity(value: unknown): string {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * Accepts Pretoria and Johannesburg, including suburb / province variants such
 * as "Pretoria East" or "Johannesburg, Gauteng". Any other city is rejected.
 */
export function isAllowedFragranceDeliveryCity(value: unknown): boolean {
  const city = normalizeCity(value);
  if (!city) return false;
  return ALLOWED_FRAGRANCE_CITIES.some(
    (allowed) => city === allowed || city.startsWith(`${allowed} `)
  );
}
