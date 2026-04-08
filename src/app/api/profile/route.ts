import { NextRequest, NextResponse } from "next/server";
import { requireRouteUser } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabase-admin";

const VALID_ROLES = new Set(["host", "driver"]);

export async function GET() {
  const auth = await requireRouteUser();
  if (auth.errorResponse || !auth.user) return auth.errorResponse!;
  const supabase = supabaseAdmin();

  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, role, created_at")
    .eq("id", auth.user.id)
    .maybeSingle();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (!data) {
    const { data: created, error: insertError } = await supabase
      .from("profiles")
      .insert({
        id: auth.user.id,
        email: auth.user.email ?? "",
        role: "driver"
      })
      .select("id, email, role, created_at")
      .single();
    if (insertError) return NextResponse.json({ error: insertError.message }, { status: 500 });
    return NextResponse.json({ data: created });
  }

  return NextResponse.json({ data });
}

export async function PUT(request: NextRequest) {
  const auth = await requireRouteUser();
  if (auth.errorResponse || !auth.user) return auth.errorResponse!;
  const body = await request.json();
  const role = String(body.role || "");
  if (!VALID_ROLES.has(role)) {
    return NextResponse.json({ error: "Role must be host or driver." }, { status: 400 });
  }

  const supabase = supabaseAdmin();
  const { data, error } = await supabase
    .from("profiles")
    .upsert({
      id: auth.user.id,
      email: auth.user.email ?? "",
      role
    })
    .select("id, email, role, created_at")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}
