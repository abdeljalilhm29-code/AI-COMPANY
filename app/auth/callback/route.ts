import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function makeSlug(name: string) {
  const normalized = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  return normalized || "company";
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const origin = url.origin;

  if (!code) return NextResponse.redirect(new URL("/login?error=callback", origin));

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) return NextResponse.redirect(new URL("/login?error=callback", origin));

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.redirect(new URL("/login?error=callback", origin));

  const { data: membership } = await supabase
    .from("company_members")
    .select("company_id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  if (!membership) {
    const metadataName = typeof user.user_metadata?.company_name === "string"
      ? user.user_metadata.company_name.trim()
      : "";
    const companyName = metadataName || "شركتي";
    const slug = `${makeSlug(companyName)}-${user.id.slice(0, 8)}`;

    const { error: companyError } = await supabase
      .from("companies")
      .insert({
        name: companyName,
        slug,
        owner_user_id: user.id,
        default_locale: "ar",
      });

    if (companyError) {
      return NextResponse.redirect(new URL("/signup?error=company-create", origin));
    }
  }

  return NextResponse.redirect(new URL("/dashboard", origin));
}
