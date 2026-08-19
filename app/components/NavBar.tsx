import Link from "next/link";
import { getSession } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

export default async function NavBar() {
  const session = await getSession();

  return (
    <header className="border-b border-black/10 bg-white dark:border-white/10 dark:bg-black">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-4"
      >
        <Link href="/" className="text-lg font-bold text-blue-800 dark:text-blue-300">
          Annuaire PMR
        </Link>
        <ul className="flex flex-wrap items-center gap-4 text-sm">
          <li>
            <Link href="/" className="underline-offset-4 hover:underline">
              Lieux accessibles
            </Link>
          </li>
          <li>
            <Link href="/proposer" className="underline-offset-4 hover:underline">
              Proposer un lieu
            </Link>
          </li>
          {session ? (
            <>
              <li className="text-zinc-600 dark:text-zinc-400">Bonjour, {session.name}</li>
              <li>
                <LogoutButton />
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/login" className="underline-offset-4 hover:underline">
                  Connexion
                </Link>
              </li>
              <li>
                <Link
                  href="/signup"
                  className="rounded bg-blue-700 px-3 py-1.5 font-medium text-white hover:bg-blue-800"
                >
                  Créer un compte
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
