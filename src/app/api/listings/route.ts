import { NextRequest, NextResponse } from "next/server";
import { getUserRole, requireRouteUser } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("q");
  const supabase = supabaseAdmin();
  let query = supabase.from("parking_spots").select("*").order("created_at", { ascending: false });
  if (search) query = query.ilike("address", `%${search}%`);
  const { data, error } = await query.limit(50);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const auth = await requireRouteUser();
  if (auth.errorResponse || !auth.user) return auth.errorResponse!;
  const role = await getUserRole(auth.user.id);
  if (role !== "host") {
    return NextResponse.json({ error: "Only hosts can create listings." }, { status: 403 });
  }

  const body = await request.json();
  const supabase = supabaseAdmin();
  const { data, error } = await supabase
    .from("parking_spots")
    .insert({ ...body, host_id: auth.user.id })
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}
