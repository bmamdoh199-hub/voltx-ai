import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Zap,
  LayoutDashboard,
  Wallet,
  Trophy,
  Sparkles,
  Stethoscope,
  ShoppingBag,
  LogOut,
  Menu,
  X,
  Users,
  Sun,
  MoreHorizontal,
} from "lucide-react";
import { useState } from "react";
import { logout, getSession } from "@/lib/auth";
import { NemoChat } from "@/components/NemoChat";

const navItems = [
  { to: "/dashboard", label: "الرئيسية", icon: LayoutDashboard },
  { to: "/dashboard/neighbors", label: "الجار الرقمي", icon: Users },
  { to: "/dashboard/rewards", label: "المكافآت", icon: Trophy },
  { to: "/dashboard/ai", label: "الذكاء", icon: Sparkles },
  { to: "/dashboard/solar", label: "الطاقة الشمسية", icon: Sun },
  { to: "/dashboard/billing", label: "الفواتير", icon: Wallet },
  { to: "/dashboard/medical", label: "الاستثناءات", icon: Stethoscope },
  { to: "/dashboard/marketplace", label: "السوق الأخضر", icon: ShoppingBag },
];

// أهم 4 تبويبات للـ Bottom Nav على الموبايل + زر "المزيد"
const bottomNavItems = [
  { to: "/dashboard", label: "الرئيسية", icon: LayoutDashboard },
  { to: "/dashboard/billing", label: "الفواتير", icon: Wallet },
  { to: "/dashboard/rewards", label: "المكافآت", icon: Trophy },
  { to: "/dashboard/ai", label: "الذكاء", icon: Sparkles },
];

export function UserShell({ children }: { children: React.ReactNode }) {
  const loc = useLocation();
  const nav = useNavigate();
  const session = getSession();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    nav({ to: "/login" });
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar — Desktop static / Mobile drawer */}
      <aside
        className={`fixed lg:static inset-y-0 right-0 z-50 w-72 bg-sidebar border-l border-sidebar-border transform transition-transform ${
          open ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 border-b border-sidebar-border flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-10 h-10 rounded-xl bg-gradient-electric flex items-center justify-center shadow-glow"
            >
              <Zap className="w-6 h-6 text-primary-foreground" />
            </motion.div>
            <div>
              <h1 className="font-display font-black text-lg leading-none">WattWise</h1>
              <p className="text-xs text-muted-foreground mt-1">طاقتك. ذكاؤك.</p>
            </div>
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="lg:hidden p-2 -m-2 text-muted-foreground"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-200px)]">
          {navItems.map((item) => {
            const active = loc.pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  active
                    ? "bg-gradient-electric text-primary-foreground shadow-glow font-bold"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 inset-x-0 p-4 border-t border-sidebar-border bg-sidebar">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-electric flex items-center justify-center font-bold text-primary-foreground">
              <span suppressHydrationWarning>{session?.name?.[0] ?? "U"}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm truncate" suppressHydrationWarning>
                {session?.name}
              </p>
              <p className="text-xs text-muted-foreground">مستخدم نشط</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm hover:bg-destructive/10 hover:text-destructive transition"
          >
            <LogOut className="w-4 h-4" />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 glass border-b border-border px-4 py-3 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-electric flex items-center justify-center shadow-glow">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="leading-tight">
              <p className="font-display font-black text-base">WattWise</p>
              <p className="text-[10px] text-muted-foreground" suppressHydrationWarning>
                {session?.name}
              </p>
            </div>
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 -m-2 rounded-lg hover:bg-muted/50 transition"
            aria-label="القائمة"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Content with bottom padding on mobile to clear bottom nav */}
        <div className="p-4 lg:p-8 pb-28 lg:pb-8">{children}</div>
      </main>

      {/* Mobile drawer overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-sidebar/95 backdrop-blur-md border-t border-sidebar-border"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-stretch justify-around">
          {bottomNavItems.map((item) => {
            const active = loc.pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex-1 flex flex-col items-center justify-center gap-1 py-2.5 transition ${
                  active ? "text-electric" : "text-muted-foreground"
                }`}
              >
                <div
                  className={`w-10 h-7 rounded-full flex items-center justify-center transition ${
                    active ? "bg-electric/15" : ""
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold leading-none">{item.label}</span>
              </Link>
            );
          })}
          <button
            onClick={() => setOpen(true)}
            className="flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-muted-foreground"
          >
            <div className="w-10 h-7 rounded-full flex items-center justify-center">
              <MoreHorizontal className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold leading-none">المزيد</span>
          </button>
        </div>
      </nav>

      <NemoChat />
    </div>
  );
}
