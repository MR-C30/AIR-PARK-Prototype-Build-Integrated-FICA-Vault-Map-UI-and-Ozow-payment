import { NextRequest, NextResponse } from "next/server";
import twilio from "twilio";
import { supabaseAdmin } from "@/lib/supabase-admin";

const MessagingResponse = twilio.twiml.MessagingResponse;
const twilioClient =
  process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN
    ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
    : null;

async function sendQuickReplyMenu(to: string, from: string) {
  const contentSid = process.env.TWILIO_WHATSAPP_MENU_CONTENT_SID;
  if (!twilioClient || !contentSid) return false;

  await twilioClient.messages.create({
    to,
    from,
    contentSid
  });
  return true;
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const body = String(formData.get("Body") || "").trim().toLowerCase();
  const from = String(formData.get("From") || "");
  const to = String(formData.get("To") || process.env.TWILIO_WHATSAPP_FROM || "");
  const response = new MessagingResponse();

  try {
    const supabase = supabaseAdmin();
    if (body === "hi" || body === "hello") {
      const sentQuickReply = await sendQuickReplyMenu(from, to);
      if (sentQuickReply) {
        return new NextResponse(response.toString(), { headers: { "Content-Type": "text/xml" } });
      }
      response.message(
        "Welcome to AirPark! 🚗 Respond with 1 to Find Parking, or 2 to View your Bookings."
      );
    } else if (body === "1") {
      const { data, error } = await supabase
        .from("parking_spots")
        .select("id,title,address,price_hourly")
        .ilike("address", "%johannesburg%")
        .order("created_at", { ascending: false })
        .limit(3);
      if (error) throw error;

      if (!data?.length) {
        response.message(
          "Thank you for checking AirPark. We currently have no featured Johannesburg spots available. Please try again shortly."
        );
      } else {
        response.message(
          `Top Johannesburg spots:\n${data
            .map((s, i) => `${i + 1}. ${s.title} — ${s.address} — R${s.price_hourly}/hr`)
            .join("\n")}\n\nReply with 'search <area>' for a specific location.`
        );
      }
    } else if (body === "2") {
      response.message(
        "To view your bookings securely, please sign in to your AirPark dashboard. We will add full WhatsApp booking history access soon."
      );
    } else if (body.startsWith("search")) {
      const queryText = body.replace("search", "").trim();
      const { data } = await supabase
        .from("parking_spots")
        .select("id,title,address,price_hourly")
        .ilike("address", `%${queryText}%`)
        .limit(3);
      if (!data?.length) {
        response.message("No spots found. Try: search sandton");
      } else {
        response.message(
          `Top spots:\n${data.map((s) => `${s.id.slice(0, 6)}: ${s.title} - R${s.price_hourly}/hr`).join("\n")}\nReply: book <spotId> <YYYY-MM-DDTHH:mm> <YYYY-MM-DDTHH:mm>`
        );
      }
    } else if (body.startsWith("book")) {
      const [, spotId, start, end] = body.split(" ");
      if (!spotId || !start || !end) {
        response.message("Use format: book <spotId> <startISO> <endISO>");
      } else {
        const hours = Math.max(1, (new Date(end).getTime() - new Date(start).getTime()) / 3600000);
        await supabase.from("bookings").insert({
          spot_id: spotId,
          driver_id: "whatsapp-user",
          start_time: new Date(start).toISOString(),
          end_time: new Date(end).toISOString(),
          total_amount: Math.ceil(hours * 35),
          status: "confirmed"
        });
        response.message("Booking confirmed with AirPark. Safe travels.");
      }
    } else {
      const sentQuickReply = await sendQuickReplyMenu(from, to);
      if (sentQuickReply) {
        return new NextResponse(response.toString(), { headers: { "Content-Type": "text/xml" } });
      }
      response.message(
        "Welcome to AirPark! 🚗 Respond with 1 to Find Parking, or 2 to View your Bookings."
      );
    }
    return new NextResponse(response.toString(), { headers: { "Content-Type": "text/xml" } });
  } catch {
    response.message("Service temporarily unavailable. Please try again.");
    return new NextResponse(response.toString(), { headers: { "Content-Type": "text/xml" }, status: 500 });
  }
}
