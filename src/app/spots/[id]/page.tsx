"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { ParkingSpot } from "@/types/models";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { authedFetch } from "@/lib/api-client";

export default function SpotDetailsPage() {
  const params = useParams<{ id: string }>();
  const [spot, setSpot] = useState<ParkingSpot | null>(null);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await authedFetch("/api/listings");
      const json = await res.json();
      const found = (json.data || []).find((s: ParkingSpot) => s.id === params.id);
      setSpot(found ?? null);
    }
    void load();
  }, [params.id]);

  async function bookSpot() {
    if (!spot || !start || !end) return;
    setLoading(true);
    setSuccess("");
    setError("");
    try {
      const hours = Math.max(1, (new Date(end).getTime() - new Date(start).getTime()) / 3600000);
      const total = Math.ceil(hours * spot.price_hourly);
      const res = await authedFetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spot_id: spot.id,
          start_time: new Date(start).toISOString(),
          end_time: new Date(end).toISOString(),
          total_amount: total,
          status: "confirmed"
        })
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Booking failed");
      setSuccess(`Booking confirmed. Total: R${total}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed.");
    } finally {
      setLoading(false);
    }
  }

  if (!spot) return <main className="p-6">Loading spot...</main>;

  return (
    <main className="mx-auto max-w-3xl p-4 sm:p-6">
      <Card className="p-5">
        <h1 className="text-2xl font-bold text-airpark-purple">{spot.title}</h1>
        <p className="mt-2 text-sm text-slate-600">{spot.address}</p>
        <p className="mt-3">{spot.description}</p>
        <p className="mt-2 text-sm">R{spot.price_hourly}/hr or R{spot.price_daily}/day</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Input type="datetime-local" value={start} onChange={(e) => setStart(e.target.value)} />
          <Input type="datetime-local" value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>
        <Button className="mt-4" onClick={() => void bookSpot()} disabled={loading}>
          {loading ? "Confirming..." : "Confirm booking"}
        </Button>
        {success ? <p className="mt-3 text-sm text-emerald-700">{success}</p> : null}
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      </Card>
    </main>
  );
}
