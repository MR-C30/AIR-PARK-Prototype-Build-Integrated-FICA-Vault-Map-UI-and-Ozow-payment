"use client";

import { useState, useTransition } from "react";
import { format } from "date-fns";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cancelBooking } from "../../supabase/lib/actions/bookings";
import { toast } from "sonner";

type BookingCardProps = {
  booking: {
    id: string;
    start_time: string;
    end_time: string;
    total_amount: number;
    status: "confirmed" | "cancelled" | "completed";
    parking_spots?: {
      title?: string;
      address?: string;
    } | null;
  };
};

export function BookingCard({ booking }: BookingCardProps) {
  const [status, setStatus] = useState(booking.status);
  const [isPending, startTransition] = useTransition();

  function handleCancel() {
    startTransition(async () => {
      const result = await cancelBooking(booking.id);
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      setStatus("cancelled");
      toast.success("Booking cancelled. Your driveway has been released.");
    });
  }

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-airpark-purple">
            {booking.parking_spots?.title || "AirPark Spot"}
          </h3>
          <p className="text-sm text-slate-600">{booking.parking_spots?.address || "Johannesburg"}</p>
        </div>
        <span className="rounded-full bg-violet-100 px-2 py-1 text-xs font-semibold uppercase text-violet-700">
          {status}
        </span>
      </div>
      <div className="mt-3 grid gap-1 text-sm text-slate-700">
        <p>Start: {format(new Date(booking.start_time), "EEE, dd MMM yyyy HH:mm")}</p>
        <p>End: {format(new Date(booking.end_time), "EEE, dd MMM yyyy HH:mm")}</p>
        <p className="font-semibold">Total: R{booking.total_amount}</p>
      </div>
      {status === "confirmed" ? (
        <div className="mt-4">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={handleCancel}
            className="min-w-[130px]"
          >
            {isPending ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-airpark-purple border-t-transparent" />
                Cancelling...
              </span>
            ) : (
              "Cancel booking"
            )}
          </Button>
        </div>
      ) : null}
    </Card>
  );
}
