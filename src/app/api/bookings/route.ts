import { NextRequest, NextResponse } from "next/server";
import { requireRouteUser } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function GET() {
  const auth = await requireRouteUser();
  if (auth.errorResponse || !auth.user) return auth.errorResponse!;

  const supabase = supabaseAdmin();
  const { data, error } = await supabase
    .from("bookings")
    .select("id, spot_id, driver_id, start_time, end_time, total_amount, status, created_at, parking_spots(title,address)")
    .eq("driver_id", auth.user.id)
    .order("start_time", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const auth = await requireRouteUser();
  if (auth.errorResponse || !auth.user) return auth.errorResponse!;

  const body = await request.json();
  const start = new Date(body.start_time).toISOString();
  const end = new Date(body.end_time).toISOString();
  if (new Date(start).getTime() >= new Date(end).getTime()) {
    return NextResponse.json({ error: "End time must be after start time." }, { status: 400 });
  }

  const supabase = supabaseAdmin();
  const { data: conflicts, error: conflictError } = await supabase
    .from("bookings")
    .select("id")
    .eq("spot_id", body.spot_id)
    .eq("status", "confirmed")
    .lt("start_time", end)
    .gt("end_time", start)
    .limit(1);
  if (conflictError) return NextResponse.json({ error: conflictError.message }, { status: 500 });
  if (conflicts && conflicts.length > 0) {
    return NextResponse.json(
      { error: "This time slot is already booked. Please choose another time." },
      { status: 409 }
    );
  }

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      ...body,
      driver_id: auth.user.id,
      start_time: start,
      end_time: end
    })
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}
