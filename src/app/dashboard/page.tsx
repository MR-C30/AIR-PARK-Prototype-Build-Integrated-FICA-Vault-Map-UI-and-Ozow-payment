"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookingCard } from "@/components/booking-card";
import { Button } from "@/components/ui/button";
import { authedFetch } from "@/lib/api-client";

type DriverBooking = {
  id: string;
  spot_id: string;
  driver_id: string;
  start_time: string;
  end_time: string;
  total_amount: number;
  status: "confirmed" | "cancelled" | "completed";
  created_at: string;
  parking_spots?: {
    title?: string;
    address?: string;
  } | null;
};

type Profile = {
  role: "host" | "driver";
};

export default function DriverDashboardPage() {
  const [bookings, setBookings] = useState<DriverBooking[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [roleLoading, setRoleLoading] = useState(false);
  const [roleMessage, setRoleMessage] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      setError("");
      try {
        const [bookingsRes, profileRes] = await Promise.all([
          authedFetch("/api/bookings"),
          authedFetch("/api/profile")
        ]);
        const bookingsJson = await bookingsRes.json();
        const profileJson = await profileRes.json();

        if (!bookingsRes.ok) throw new Error(bookingsJson.error || "Failed to load bookings.");
        if (!profileRes.ok) throw new Error(profileJson.error || "Failed to load profile.");

        setBookings(bookingsJson.data || []);
        setProfile(profileJson.data || null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load bookings.");
      } finally {
        setLoading(false);
      }
    }

    void loadDashboard();
  }, []);

  async function switchToHost() {
    setRoleLoading(true);
    setRoleMessage("");
    setError("");
    try {
      const res = await authedFetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "host" })
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to update role.");
      setProfile(json.data);
      setRoleMessage("You are now a host. Start listing your driveway.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update role.");
    } finally {
      setRoleLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl p-4 sm:p-6">
      <h1 className="text-3xl font-bold text-airpark-purple">My Bookings</h1>
      <p className="mt-2 text-sm text-slate-600">Your upcoming and past parking reservations.</p>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-airpark-purple">User Profile</h2>
            <p className="text-sm text-slate-600">
              Current role: <span className="font-semibold uppercase">{profile?.role || "driver"}</span>
            </p>
          </div>
          {profile?.role !== "host" ? (
            <Button onClick={() => void switchToHost()} disabled={roleLoading}>
              {roleLoading ? "Switching..." : "Switch to Host"}
            </Button>
          ) : (
            <Link href="/dashboard/host">
              <Button variant="gold">List your Driveway</Button>
            </Link>
          )}
        </div>
        {roleMessage ? <p className="mt-3 text-sm text-emerald-700">{roleMessage}</p> : null}
      </section>

      {loading ? <p className="mt-6 text-sm text-slate-600">Loading bookings...</p> : null}
      {error ? <p className="mt-6 text-sm text-red-600">{error}</p> : null}

      {!loading && !error && bookings.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-violet-200 bg-violet-50 p-6 text-center">
          <p className="text-sm text-slate-700">No bookings yet. Start by finding safe parking near you.</p>
          <Link
            href="/dashboard/driver"
            className="mt-4 inline-flex rounded-xl px-5 py-2 text-sm font-semibold"
            style={{ backgroundColor: "#6B00C2", color: "#FFD700" }}
          >
            Find Parking
          </Link>
        </div>
      ) : null}

      {!loading && !error && bookings.length > 0 ? (
        <div className="mt-6 space-y-3">
          {bookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      ) : null}
    </main>
  );
}
