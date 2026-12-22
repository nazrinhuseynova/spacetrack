"use server";

import { revalidateTag } from "next/cache";

export async function revalidateCatalogAction(tag: "missions-catalog" | "astronauts-catalog" | "satellites-catalog") {
  revalidateTag(tag, "max");
}
