import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import ProposerForm from "./ProposerForm";

export default async function ProposerPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-bold">Proposer un lieu accessible</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Votre proposition sera vérifiée avant publication.
      </p>
      <ProposerForm />
    </div>
  );
}
