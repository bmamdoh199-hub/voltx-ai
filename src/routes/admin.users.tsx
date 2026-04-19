import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Users, Search, Filter, MoreVertical, Crown, Leaf, AlertTriangle, Ban, Mail } from "lucide-react";
import { useState, useMemo } from "react";

export const Route = createFileRoute("/admin/users")({
  component: AdminUsersPage,
});

type Tier = "saver" | "average" | "waster" | "smart";
type Status = "active" | "suspended" | "pending";

const mockUsers = Array.from({ length: 48 }, (_, i) => {
  const tiers: Tier[] = ["saver", "average", "waster", "smart"];
  const statuses: Status[] = ["active", "active", "active", "suspended", "pending"];
  const cities = ["القاهرة", "الجيزة", "الإسكندرية", "أسوان", "المنصورة", "طنطا", "الأقصر"];
  const names = ["أحمد", "محمد", "سارة", "نورا", "خالد", "فاطمة", "يوسف", "مريم", "علي", "هاجر"];
  const lastNames = ["السيد", "حسن", "عبدالله", "محمود", "كامل", "رضا", "فؤاد", "سامي"];
  return {
    id: `USR-${10240 + i}`,
    name: `${names[i % names.length]} ${lastNames[i % lastNames.length]}`,
    nid: `2987${String(123456 + i).padStart(8, "0")}`,
    city: cities[i % cities.length],
    kwh: 180 + ((i * 37) % 320),
    tier: tiers[i % tiers.length],
    status: statuses[i % statuses.length],
    points: ((i * 137) % 3200),
    joined: `2024-${String(((i % 12) + 1)).padStart(2, "0")}-${String(((i % 27) + 1)).padStart(2, "0")}`,
  };
});

const tierConfig: Record<Tier, { label: string; color: string; icon: string }> = {
  saver: { label: "موفر", color: "accent", icon: "🌱" },
  smart: { label: "ذكي", color: "electric", icon: "🧠" },
  average: { label: "متوسط", color: "warning", icon: "⚖️" },
  waster: { label: "مهدِر", color: "destructive", icon: "🔥" },
};

function AdminUsersPage() {
  const [q, setQ] = useState("");
  const [tier, setTier] = useState<Tier | "all">("all");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return mockUsers.filter((u) => {
      const matchQ = !q || u.name.includes(q) || u.id.includes(q) || u.nid.includes(q) || u.city.includes(q);
      const matchT = tier === "all" || u.tier === tier;
      return matchQ && matchT;
    });
  }, [q, tier]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <Users className="w-9 h-9 text-electric" /> إدارة المشتركين
        </h1>
        <p className="text-muted-foreground mt-1">بحث، تصنيف، وإدارة كل المستخدمين</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { l: "إجمالي", v: "2.4M", c: "primary", i: "👥" },
          { l: "نشط الآن", v: "184k", c: "accent", i: "🟢" },
          { l: "موفرون", v: "612k", c: "electric", i: "🌱" },
          { l: "مهدِرون", v: "94k", c: "destructive", i: "🔥" },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-4">
            <div className="text-2xl mb-1">{s.i}</div>
            <p className="text-xs text-muted-foreground">{s.l}</p>
            <p className={`text-2xl font-display font-black text-${s.c} mt-1`}>{s.v}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="glass rounded-2xl p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث بالاسم، الرقم القومي، أو رقم المشترك..."
            className="w-full bg-muted/30 border border-border rounded-xl pr-10 pl-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-electric"
          />
        </div>
        <div className="flex gap-2 items-center">
          <Filter className="w-4 h-4 text-muted-foreground" />
          {(["all", "saver", "smart", "average", "waster"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTier(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                tier === t ? "bg-electric text-electric-foreground" : "bg-muted/30 hover:bg-muted"
              }`}
            >
              {t === "all" ? "الكل" : tierConfig[t].label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/30">
              <tr>
                <th className="text-right p-4 font-bold">المشترك</th>
                <th className="text-right p-4 font-bold hidden md:table-cell">المدينة</th>
                <th className="text-right p-4 font-bold">الاستهلاك</th>
                <th className="text-right p-4 font-bold">التصنيف</th>
                <th className="text-right p-4 font-bold hidden lg:table-cell">النقاط</th>
                <th className="text-right p-4 font-bold">الحالة</th>
                <th className="text-right p-4 font-bold"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 20).map((u, i) => {
                const tc = tierConfig[u.tier];
                return (
                  <motion.tr
                    key={u.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-t border-border hover:bg-muted/20"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full bg-${tc.color}/20 flex items-center justify-center text-lg`}>
                          {tc.icon}
                        </div>
                        <div>
                          <p className="font-bold">{u.name}</p>
                          <p className="text-xs text-muted-foreground font-mono">{u.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground hidden md:table-cell">{u.city}</td>
                    <td className="p-4 font-display font-black">{u.kwh} <span className="text-xs text-muted-foreground">kWh</span></td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold bg-${tc.color}/20 text-${tc.color}`}>
                        {tc.label}
                      </span>
                    </td>
                    <td className="p-4 hidden lg:table-cell">
                      <span className="flex items-center gap-1 font-bold text-warning">
                        <Crown className="w-3.5 h-3.5" /> {u.points}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                        u.status === "active" ? "bg-accent/20 text-accent" :
                        u.status === "suspended" ? "bg-destructive/20 text-destructive" :
                        "bg-warning/20 text-warning"
                      }`}>
                        {u.status === "active" ? "نشط" : u.status === "suspended" ? "موقوف" : "معلق"}
                      </span>
                    </td>
                    <td className="p-4 relative">
                      <button onClick={() => setSelected(selected === u.id ? null : u.id)} className="p-1.5 hover:bg-muted rounded-lg">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      {selected === u.id && (
                        <div className="absolute left-2 top-12 z-10 w-44 glass border border-border rounded-xl shadow-xl py-1.5">
                          <button className="w-full text-right px-3 py-2 text-sm hover:bg-muted/30 flex items-center gap-2">
                            <Mail className="w-4 h-4" /> إرسال رسالة
                          </button>
                          <button className="w-full text-right px-3 py-2 text-sm hover:bg-muted/30 flex items-center gap-2 text-warning">
                            <AlertTriangle className="w-4 h-4" /> إنذار ترشيد
                          </button>
                          <button className="w-full text-right px-3 py-2 text-sm hover:bg-destructive/10 text-destructive flex items-center gap-2">
                            <Ban className="w-4 h-4" /> إيقاف الحساب
                          </button>
                        </div>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-border text-sm text-muted-foreground flex items-center justify-between">
          <span>عرض 20 من {filtered.length.toLocaleString()} مشترك</span>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 rounded-lg bg-muted/30 hover:bg-muted text-xs">السابق</button>
            <button className="px-3 py-1.5 rounded-lg bg-electric text-electric-foreground text-xs font-bold">1</button>
            <button className="px-3 py-1.5 rounded-lg bg-muted/30 hover:bg-muted text-xs">2</button>
            <button className="px-3 py-1.5 rounded-lg bg-muted/30 hover:bg-muted text-xs">3</button>
            <button className="px-3 py-1.5 rounded-lg bg-muted/30 hover:bg-muted text-xs">التالي</button>
          </div>
        </div>
      </div>

      {/* Quick segments */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="glass rounded-2xl p-5 border border-accent/30">
          <Leaf className="w-8 h-8 text-accent mb-2" />
          <h3 className="font-display font-bold">VIP الموفرون</h3>
          <p className="text-xs text-muted-foreground mt-1">12,400 مشترك تجاوزوا 30% توفير</p>
          <button className="mt-3 text-xs font-bold text-accent hover:underline">إرسال مكافأة جماعية ←</button>
        </div>
        <div className="glass rounded-2xl p-5 border border-destructive/30">
          <AlertTriangle className="w-8 h-8 text-destructive mb-2" />
          <h3 className="font-display font-bold">قائمة المراقبة</h3>
          <p className="text-xs text-muted-foreground mt-1">94,200 مشترك تجاوزوا الهدف بـ 50%+</p>
          <button className="mt-3 text-xs font-bold text-destructive hover:underline">حملة توعية ←</button>
        </div>
        <div className="glass rounded-2xl p-5 border border-warning/30">
          <Crown className="w-8 h-8 text-warning mb-2" />
          <h3 className="font-display font-bold">المرشحون لـ"خبير"</h3>
          <p className="text-xs text-muted-foreground mt-1">3,180 مشترك على بُعد خطوة</p>
          <button className="mt-3 text-xs font-bold text-warning hover:underline">دفعة تحفيزية ←</button>
        </div>
      </div>
    </div>
  );
}
