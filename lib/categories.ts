import { PlaceCategory } from "@prisma/client";

export const CATEGORY_LABELS: Record<PlaceCategory, string> = {
  RESTAURANT: "Restaurant",
  COMMERCE: "Commerce",
  TRANSPORT: "Transport",
  LOISIR: "Loisir",
  AUTRE: "Autre",
};

export const CATEGORY_OPTIONS = Object.entries(CATEGORY_LABELS) as [PlaceCategory, string][];
