import type { Metadata } from "next";
import "../src/app/globals.css";

export const metadata: Metadata = {
  title: "AirPark | Premium parking in Johannesburg",
  description: "AirPark connects drivers and trusted hosts for secure parking."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
