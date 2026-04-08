import type { Metadata } from "next";
import "./globals.css";
import { SonnerToaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "AirPark | Peer-to-peer parking in Johannesburg",
  description: "Find and host trusted parking spaces across Johannesburg."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <SonnerToaster />
      </body>
    </html>
  );
}
