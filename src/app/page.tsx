import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-afro-pattern bg-[length:24px_24px]">
      <section className="airpark-gradient px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs">
            Johannesburg premium parking network
          </p>
          <h1 className="text-4xl font-bold md:text-5xl">AirPark</h1>
          <p className="mt-4 max-w-2xl text-base text-violet-100 md:text-lg">
            The Airbnb of peer-to-peer parking. Hosts monetize empty driveways.
            Drivers book safe spaces by the hour or day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard/driver">
              <Button variant="gold">Find parking</Button>
            </Link>
            <Link href="/dashboard/host">
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                List your space
              </Button>
            </Link>
            <Link href="/auth">
              <Button className="bg-white text-airpark-purple hover:bg-slate-100">
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
