import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { DollarSign, TrendingUp, AlertTriangle, Users } from "lucide-react";
import { StatCard } from "@/components/StatCard";

export const Route = createFileRoute("/admin/billing")({
  component: AdminBillingPage,
});

const collectors = [
  { name: "محمد عبدالعزيز", region: "الجيزة", collected: 142000, target: 180000 },
  { name: "أحمد سامي", region: "القاهرة", collected: 215000, target: 200000 },
  { name: "نورا فؤاد", region: "الإسكندرية", collected: 98000, target: 120000 },
  { name: "خالد مصطفى", region: "المنصورة", collected: 156000, target: 150000 },
];

function AdminBillingPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <DollarSign className="w-9 h-9 text-accent" /> منظومة التحصيل المالي
        </h1>
        <p className="text-muted-foreground mt-1">تقارير الفواتير والتحصيل النقدي</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="إيرادات الشهر" value="842M" unit="ج.م" trend="↑ 8% YoY" color="accent" />
        <StatCard icon={TrendingUp} label="معدل التحصيل" value="87%" trend="↑ 4% عن الماضي" color="primary" />
        <StatCard icon={AlertTriangle} label="فواتير متأخرة" value="124k" trend="84M ج.م" color="destructive" />
        <StatCard icon={Users} label="المندوبون النشطون" value="312" trend="في 27 محافظة" color="electric" />
      </div>

      {/* Methods breakdown */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-xl mb-4">توزيع طرق الدفع</h2>
        <div className="grid sm:grid-cols-4 gap-4">
          {[
            { name: "Instapay", pct: 42, amount: "354M", color: "var(--color-primary)" },
            { name: "Fawry", pct: 28, amount: "236M", color: "var(--color-warning)" },
            { name: "كاش", pct: 18, amount: "152M", color: "var(--color-accent)" },
            { name: "تحصيل منزلي", pct: 12, amount: "100M", color: "var(--color-electric)" },
          ].map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }} className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-3">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="var(--color-muted)" strokeWidth="10" fill="none" opacity="0.3" />
                  <motion.circle cx="50" cy="50" r="40" stroke={m.color} strokeWidth="10" fill="none"
                    strokeLinecap="round" strokeDasharray={2 * Math.PI * 40}
                    initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - m.pct / 100) }}
                    transition={{ duration: 1.2, delay: i * 0.1 }}
                    style={{ filter: `drop-shadow(0 0 8px ${m.color})` }} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-2xl font-display font-black">{m.pct}%</div>
              </div>
              <p className="font-bold">{m.name}</p>
              <p className="text-sm text-muted-foreground">{m.amount} ج.م</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Collectors */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-xl mb-4">أداء المندوبين</h2>
        <div className="space-y-3">
          {collectors.map((c, i) => {
            const pct = (c.collected / c.target) * 100;
            return (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }} className="p-4 rounded-xl bg-muted/30">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-bold">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.region}</p>
                  </div>
                  <div className="text-left">
                    <p className="font-display font-black">{(c.collected / 1000).toFixed(0)}k / {(c.target / 1000).toFixed(0)}k ج</p>
                    <p className={`text-xs font-bold ${pct >= 100 ? "text-accent" : "text-warning"}`}>
                      {pct.toFixed(0)}% من الهدف
                    </p>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(100, pct)}%` }}
                    transition={{ delay: i * 0.05 + 0.2, duration: 0.8 }}
                    className={`h-full ${pct >= 100 ? "bg-accent" : "bg-gradient-electric"}`} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
