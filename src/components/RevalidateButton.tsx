"use client";

import { useTransition } from "react";
import { RefreshCw } from "lucide-react";
import { revalidateCatalogAction } from "@/app/actions";

export function RevalidateButton({
  tag,
  label,
}: {
  tag: "missions-catalog" | "astronauts-catalog" | "satellites-catalog";
  label: string;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      onClick={() => startTransition(() => revalidateCatalogAction(tag))}
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20 disabled:opacity-50"
    >
      <RefreshCw className={`h-3.5 w-3.5 ${pending ? "animate-spin" : ""}`} />
      {pending ? "Revalidating..." : label}
    </button>
  );
}
