import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Users, Zap, AlertTriangle, DollarSign, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { monthlyUsage } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/")({
  component: AdminHome,
});

function AdminHome() {
  const max = Math.max(...monthlyUsage.map((m) => Math.max(m.kwh, m.target)));

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black">نظرة عامة على المنظومة</h1>
        <p className="text-muted-foreground mt-1">مؤشرات لحظية لاتخاذ القرار الحكومي</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="إجمالي المشتركين" value="2.4M" trend="↑ +12k هذا الشهر" color="electric" />
        <StatCard icon={Zap} label="استهلاك الشبكة الآن" value="18.2" unit="GW" trend="ذروة محتملة 7م" color="warning" />
        <StatCard icon={DollarSign} label="إيرادات الشهر" value="842M" unit="ج.م" trend="↑ 8% YoY" color="accent" />
        <StatCard icon={AlertTriangle} label="بلاغات تلاعب" value="312" trend="قيد المراجعة" color="destructive" />
      </div>

      {/* Monthly chart */}
      <div className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-bold text-xl">الاستهلاك الشهري vs الهدف</h2>
            <p className="text-sm text-muted-foreground">آخر 8 شهور</p>
          </div>
          <div className="flex gap-3 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-primary" /> فعلي</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-accent" /> هدف</span>
          </div>
        </div>
        <div className="flex items-end gap-3 h-64">
          {monthlyUsage.map((m, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end gap-1 h-full">
                <motion.div initial={{ height: 0 }} animate={{ height: `${(m.kwh / max) * 100}%` }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  className="flex-1 rounded-t-lg bg-gradient-electric shadow-glow" />
                <motion.div initial={{ height: 0 }} animate={{ height: `${(m.target / max) * 100}%` }}
                  transition={{ delay: i * 0.05 + 0.2, duration: 0.6 }}
                  className="flex-1 rounded-t-lg bg-accent/60" />
              </div>
              <p className="text-xs text-muted-foreground">{m.month}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-3xl p-6">
          <h3 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" /> تحليلات سريعة
          </h3>
          <div className="space-y-3">
            {[
              { label: "أعلى وقت ذروة", value: "7م – 9م", color: "destructive" },
              { label: "أكثر منطقة استهلاك", value: "القاهرة الكبرى", color: "warning" },
              { label: "أكثر منطقة موفرة", value: "أسوان", color: "accent" },
              { label: "متوسط التوفير الوطني", value: "+18.4%", color: "primary" },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                <span className="text-sm text-muted-foreground">{s.label}</span>
                <span className={`font-display font-black text-${s.color}`}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6">
          <h3 className="font-display font-bold text-xl mb-4">📢 إجراءات مقترحة</h3>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-warning/10 border border-warning/30">
              <p className="font-bold mb-1">⚠️ خطر زيادة الحمل</p>
              <p className="text-sm text-muted-foreground">منطقة الجيزة تقترب من حد التحميل. أرسل تنبيه ترشيد جماعي.</p>
            </div>
            <div className="p-4 rounded-xl bg-accent/10 border border-accent/30">
              <p className="font-bold mb-1">🎉 احتفاء بالموفرين</p>
              <p className="text-sm text-muted-foreground">12,400 مستخدم وصلوا لمستوى "خبير" — أرسل لهم مكافأة.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
