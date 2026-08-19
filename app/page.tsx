import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PlaceCard from "./components/PlaceCard";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ city?: string }>;
}) {
  const { city } = await searchParams;
  const trimmedCity = city?.trim();

  const places = await prisma.accessiblePlace.findMany({
    where: {
      status: "APPROVED",
      ...(trimmedCity ? { city: trimmedCity } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-bold">Lieux accessibles</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Restaurants, commerces, transports et loisirs accessibles, recensés par la
        communauté.
      </p>

      <form method="get" className="mt-6 flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor="city" className="block text-sm font-medium">
            Filtrer par ville
          </label>
          <input
            id="city"
            name="city"
            type="text"
            defaultValue={trimmedCity ?? ""}
            placeholder="ex. Lyon"
            className="mt-1 rounded border border-black/20 px-3 py-2 dark:border-white/20 dark:bg-black"
          />
        </div>
        <button
          type="submit"
          className="rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
        >
          Filtrer
        </button>
        {trimmedCity ? (
          <Link href="/" className="text-sm underline-offset-4 hover:underline">
            Réinitialiser
          </Link>
        ) : null}
      </form>

      {places.length === 0 ? (
        <p className="mt-10 text-zinc-600 dark:text-zinc-400">
          Aucun lieu approuvé pour le moment
          {trimmedCity ? ` à ${trimmedCity}` : ""}.
        </p>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </ul>
      )}
    </div>
  );
}
