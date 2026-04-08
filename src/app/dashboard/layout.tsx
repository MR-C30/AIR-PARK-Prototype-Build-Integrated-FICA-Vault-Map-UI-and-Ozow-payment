import { redirect } from "next/navigation";
import { requireDashboardUser } from "@/lib/auth-server";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireDashboardUser();
  if (!user) redirect("/auth");
  return <>{children}</>;
}
