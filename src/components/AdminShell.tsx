import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Map, FileCheck, Megaphone, DollarSign, BarChart3, LogOut, Menu, X, Shield, LineChart, Users, Brain, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { logout, getSession } from "@/lib/auth";

const navItems = [
  { to: "/admin", label: "نظرة عامة", icon: BarChart3 },
  { to: "/admin/users", label: "المشتركون", icon: Users },
  { to: "/admin/forecast", label: "التنبؤ بالأحمال", icon: Brain },
  { to: "/admin/fraud", label: "كشف التلاعب", icon: ShieldAlert },
  { to: "/admin/analytics", label: "تحليلات متقدمة", icon: LineChart },
  { to: "/admin/load-map", label: "خريطة الأحمال", icon: Map },
  { to: "/admin/medical", label: "مراجعة الاستثناءات", icon: FileCheck },
  { to: "/admin/messages", label: "مركز الرسائل", icon: Megaphone },
  { to: "/admin/billing", label: "التحصيل المالي", icon: DollarSign },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const loc = useLocation();
  const nav = useNavigate();
  const session = getSession();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      <aside className={`fixed lg:static inset-y-0 right-0 z-40 w-72 bg-sidebar border-l border-sidebar-border transform transition-transform ${open ? "translate-x-0" : "translate-x-full lg:translate-x-0"}`}>
        <div className="p-6 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-electric/20 border border-electric/40 flex items-center justify-center">
              <Shield className="w-6 h-6 text-electric" />
            </div>
            <div>
              <h1 className="font-display font-black text-lg leading-none">WattWise</h1>
              <p className="text-xs text-electric mt-1">لوحة الإدارة</p>
            </div>
          </Link>
        </div>

        <nav className="p-4 space-y-1">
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
                    ? "bg-electric text-electric-foreground font-bold"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 inset-x-0 p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-10 h-10 rounded-full bg-electric flex items-center justify-center font-bold text-electric-foreground">
              <span suppressHydrationWarning>{session?.name?.[0] ?? "A"}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm truncate" suppressHydrationWarning>{session?.name}</p>
              <p className="text-xs text-electric">مدير النظام</p>
            </div>
          </div>
          <button
            onClick={() => { logout(); nav({ to: "/login" }); }}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm hover:bg-destructive/10 hover:text-destructive transition"
          >
            <LogOut className="w-4 h-4" />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="lg:hidden sticky top-0 z-30 glass border-b border-border p-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-electric" />
            <span className="font-display font-black">WattWise Admin</span>
          </Link>
          <button onClick={() => setOpen(!open)} className="p-2">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </header>
        <div className="p-4 lg:p-8">{children}</div>
      </main>

      {open && <div className="lg:hidden fixed inset-0 bg-black/60 z-30" onClick={() => setOpen(false)} />}
    </div>
  );
}
