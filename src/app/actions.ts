"use server";

import { redirect } from "next/navigation";
import { clearSession, setSession, type Role } from "@/lib/session";

export async function loginAction(formData: FormData) {
  const role = formData.get("role") as Role | null;
  if (role !== "patient" && role !== "doctor") return;

  const name = role === "doctor" ? "Dr. Carter" : "Alex Morgan";
  const userId = role === "doctor" ? "d-001" : "p-001";

  await setSession({ role, name, userId });
  redirect(role === "doctor" ? "/clinic" : "/dashboard");
}

export async function logoutAction() {
  await clearSession();
  redirect("/login");
}
