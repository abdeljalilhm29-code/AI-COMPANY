"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function value(formData: FormData, key: string) {
  const entry = formData.get(key);
  return typeof entry === "string" ? entry.trim() : "";
}

export async function signInAction(formData: FormData) {
  const email = value(formData, "email").toLowerCase();
  const password = value(formData, "password");
  if (!email || !password) redirect("/login?error=missing");

  let supabase;
  try {
    supabase = await createSupabaseServerClient();
  } catch {
    redirect("/login?error=not-configured");
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/login?error=credentials");
  redirect("/dashboard");
}

export async function signUpAction(formData: FormData) {
  const companyName = value(formData, "companyName");
  const email = value(formData, "email").toLowerCase();
  const password = value(formData, "password");

  if (!companyName || !email || password.length < 8) {
    redirect("/signup?error=invalid");
  }

  let supabase;
  try {
    supabase = await createSupabaseServerClient();
  } catch {
    redirect("/signup?error=not-configured");
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: new URL("/auth/callback", origin).toString(),
      data: { company_name: companyName },
    },
  });

  if (error) redirect("/signup?error=signup");

  if (data.session && data.user) {
    const slugBase = companyName.toLowerCase()
      .normalize("NFKD")
      .replace(/[\\u0300-\\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48) || "company";
    const { error: companyError } = await supabase.from("companies").insert({
      name: companyName,
      slug: `${slugBase}-${data.user.id.slice(0, 8)}`,
      owner_user_id: data.user.id,
      default_locale: "ar",
    });
    if (companyError) redirect("/signup?error=company-create");
    redirect("/dashboard");
  }

  redirect("/signup?success=confirm-email");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}
