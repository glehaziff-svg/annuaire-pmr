import { CATEGORY_LABELS } from "@/lib/categories";
import type { AccessiblePlace } from "@prisma/client";

const CATEGORY_STYLES: Record<string, string> = {
  RESTAURANT: "bg-orange-100 text-orange-900 dark:bg-orange-900/40 dark:text-orange-200",
  COMMERCE: "bg-purple-100 text-purple-900 dark:bg-purple-900/40 dark:text-purple-200",
  TRANSPORT: "bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-200",
  LOISIR: "bg-green-100 text-green-900 dark:bg-green-900/40 dark:text-green-200",
  AUTRE: "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200",
};

export default function PlaceCard({ place }: { place: AccessiblePlace }) {
  return (
    <li className="rounded-lg border border-black/10 p-4 dark:border-white/10">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-semibold">{place.name}</h3>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_STYLES[place.category]}`}
        >
          {CATEGORY_LABELS[place.category]}
        </span>
      </div>
      <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
        {place.address}, {place.city}
      </p>
      <p className="mt-2 text-sm">
        <span className="font-medium">Accessibilité : </span>
        {place.accessibilityNotes}
      </p>
    </li>
  );
}
