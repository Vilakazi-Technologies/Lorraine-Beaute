import type { Metadata } from "next";
import { FragrancesIndex } from "@/components/fragrances-index";

export const metadata: Metadata = {
  title: "Fragrances | Lorraine Beauté",
  description:
    "Dubai-house colognes we sell, each shown inspired by the designer scent you already know. Complimentary shipping over R900.",
};

export default function FragrancesPage() {
  return <FragrancesIndex />;
}
