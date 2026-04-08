"use server";

import { revalidatePath } from "next/cache";
import { requireDashboardUser } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabase-admin";

type CancelBookingResult =
  | { success: true; message: string }
  | { success: false; error: string };

export async function cancelBooking(bookingId: string): Promise<CancelBookingResult> {
  const user = await requireDashboardUser();
  if (!user) {
    return { success: false, error: "You must be signed in to cancel a booking." };
  }

  const id = bookingId.trim();
  if (!id) {
    return { success: false, error: "Booking ID is required." };
  }

  const supabase = supabaseAdmin();
  const { data, error } = await supabase
    .from("bookings")
    .update({ status: "cancelled" })
    .eq("id", id)
    .eq("driver_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    return { success: false, error: error.message };
  }

  if (!data) {
    return {
      success: false,
      error: "Booking not found or you are not allowed to cancel this booking."
    };
  }

  revalidatePath("/dashboard");
  return { success: true, message: "Booking cancelled successfully." };
}
