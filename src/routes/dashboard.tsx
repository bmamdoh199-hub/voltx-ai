import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { UserShell } from "@/components/UserShell";
import { getSession } from "@/lib/auth";

export const Route = createFileRoute("/dashboard")({
  beforeLoad: () => {
    if (typeof window !== "undefined") {
      const s = getSession();
      if (!s) throw redirect({ to: "/login" });
      if (s.role === "admin") throw redirect({ to: "/admin" });
      if (!s.profile?.completed) throw redirect({ to: "/onboarding" });
    }
  },
  component: () => (
    <UserShell>
      <Outlet />
    </UserShell>
  ),
});
