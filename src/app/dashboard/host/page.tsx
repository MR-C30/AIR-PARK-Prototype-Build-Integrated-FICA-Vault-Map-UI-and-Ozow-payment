"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { authedFetch } from "@/lib/api-client";

type Profile = { role: "host" | "driver" };

export default function HostDashboardPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      const res = await authedFetch("/api/profile");
      const json = await res.json();
      if (res.ok) setProfile(json.data);
      setProfileLoading(false);
    }
    void loadProfile();
  }, []);

  async function uploadFiles(files: FileList | null) {
    if (!files?.length) return;
    setMessage("Uploading images...");
    setError("");
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      const form = new FormData();
      form.append("file", file);
      const res = await authedFetch("/api/upload", { method: "POST", body: form });
      const json = await res.json();
      if (res.ok && json.url) urls.push(json.url);
    }
    setUploadedUrls(urls);
    setMessage(urls.length ? "Images uploaded." : "Image upload failed.");
  }

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setMessage("");
    setError("");
    const payload = {
      title: String(formData.get("title") || ""),
      address: String(formData.get("address") || ""),
      description: String(formData.get("description") || ""),
      image_urls: [
        ...uploadedUrls,
        ...String(formData.get("image_urls") || "")
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean),
      ],
      price_hourly: Number(formData.get("price_hourly") || 0),
      price_daily: Number(formData.get("price_daily") || 0),
      latitude: Number(formData.get("latitude") || -26.2041),
      longitude: Number(formData.get("longitude") || 28.0473),
      availability_notes: String(formData.get("availability_notes") || "")
    };

    try {
      const res = await authedFetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create listing");
      setMessage("Parking space listed successfully.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unexpected error.");
    } finally {
      setLoading(false);
    }
  }

  async function switchToHost() {
    setProfileLoading(true);
    const res = await authedFetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "host" })
    });
    const json = await res.json();
    if (res.ok) {
      setProfile(json.data);
      setMessage("Role updated to host. You can now list spots.");
    } else {
      setError(json.error || "Failed to update role.");
    }
    setProfileLoading(false);
  }

  if (profileLoading) return <main className="p-6 text-sm">Loading dashboard...</main>;
  if (!profile || profile.role !== "host") {
    return (
      <main className="mx-auto max-w-xl p-6">
        <Card className="p-5">
          <h1 className="text-xl font-semibold text-airpark-purple">Host access required</h1>
          <p className="mt-2 text-sm text-slate-600">Your current role is driver. Switch to host to create listings.</p>
          <Button className="mt-4" onClick={() => void switchToHost()}>
            Become a host
          </Button>
          {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-bold text-airpark-purple">Host Dashboard</h1>
      <p className="mt-2 text-sm text-slate-600">List your driveway or garage in Johannesburg.</p>
      <Card className="mt-6 p-5">
        <form
          className="grid gap-3"
          action={async (formData) => {
            await handleSubmit(formData);
          }}
        >
          <Input name="title" required placeholder="Spot title (e.g. Secure driveway in Sandton)" />
          <Input name="address" required placeholder="Address" />
          <Textarea name="description" required placeholder="Description" />
          <Input type="file" multiple accept="image/*" onChange={(e) => void uploadFiles(e.target.files)} />
          <Input name="image_urls" placeholder="Image URLs (comma separated) or Cloudinary links" />
          <div className="grid grid-cols-2 gap-3">
            <Input name="price_hourly" required type="number" step="1" placeholder="Price/hour (R)" />
            <Input name="price_daily" required type="number" step="1" placeholder="Price/day (R)" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input name="latitude" type="number" step="any" placeholder="Latitude" />
            <Input name="longitude" type="number" step="any" placeholder="Longitude" />
          </div>
          <Textarea name="availability_notes" placeholder="Availability (e.g. weekdays 7am-7pm)" />
          <Button disabled={loading} type="submit">
            {loading ? "Creating..." : "Create listing"}
          </Button>
        </form>
        {message ? <p className="mt-3 text-sm text-emerald-700">{message}</p> : null}
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      </Card>
    </main>
  );
}
