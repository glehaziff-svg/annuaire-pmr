"use client";

import { useState, FormEvent } from "react";
import { CATEGORY_OPTIONS } from "@/lib/categories";

export default function ProposerForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(event.currentTarget);
    const res = await fetch("/api/places", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        address: formData.get("address"),
        city: formData.get("city"),
        category: formData.get("category"),
        accessibilityNotes: formData.get("accessibilityNotes"),
      }),
    });

    setPending(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Une erreur est survenue.");
      return;
    }

    setSubmitted(true);
    event.currentTarget.reset();
  }

  if (submitted) {
    return (
      <div role="status" className="mt-6 rounded border border-green-700/30 bg-green-50 p-4 text-green-900 dark:bg-green-900/20 dark:text-green-200">
        <p className="font-medium">Merci ! Votre proposition a bien été envoyée.</p>
        <p className="mt-1 text-sm">
          Elle est en attente de vérification et sera publiée après validation.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-3 underline-offset-4 hover:underline"
        >
          Proposer un autre lieu
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Nom du lieu
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="mt-1 w-full rounded border border-black/20 px-3 py-2 dark:border-white/20 dark:bg-black"
        />
      </div>
      <div>
        <label htmlFor="address" className="block text-sm font-medium">
          Adresse
        </label>
        <input
          id="address"
          name="address"
          type="text"
          required
          className="mt-1 w-full rounded border border-black/20 px-3 py-2 dark:border-white/20 dark:bg-black"
        />
      </div>
      <div>
        <label htmlFor="city" className="block text-sm font-medium">
          Ville
        </label>
        <input
          id="city"
          name="city"
          type="text"
          required
          className="mt-1 w-full rounded border border-black/20 px-3 py-2 dark:border-white/20 dark:bg-black"
        />
      </div>
      <div>
        <label htmlFor="category" className="block text-sm font-medium">
          Catégorie
        </label>
        <select
          id="category"
          name="category"
          required
          defaultValue=""
          className="mt-1 w-full rounded border border-black/20 px-3 py-2 dark:border-white/20 dark:bg-black"
        >
          <option value="" disabled>
            Choisir une catégorie
          </option>
          {CATEGORY_OPTIONS.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="accessibilityNotes" className="block text-sm font-medium">
          Notes d&apos;accessibilité
        </label>
        <textarea
          id="accessibilityNotes"
          name="accessibilityNotes"
          required
          rows={4}
          placeholder="Rampes, ascenseur, toilettes adaptées, largeur des portes..."
          className="mt-1 w-full rounded border border-black/20 px-3 py-2 dark:border-white/20 dark:bg-black"
        />
      </div>

      {error ? (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 disabled:opacity-50"
      >
        {pending ? "Envoi..." : "Envoyer la proposition"}
      </button>
    </form>
  );
}
