import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function RootPage() {
  const s = await getSession();
  if (!s) redirect("/login");
  redirect(s.role === "doctor" ? "/clinic" : "/dashboard");
}
