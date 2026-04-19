import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sun, Zap, TrendingUp, DollarSign } from "lucide-react";
import { StatCard } from "@/components/StatCard";

export const Route = createFileRoute("/dashboard/solar")({
  component: SolarPage,
});

const dailyProduction = Array.from({ length: 24 }, (_, h) => ({
  hour: h,
  produced: h >= 6 && h <= 18 ? +(Math.sin(((h - 6) / 12) * Math.PI) * 4 + Math.random() * 0.5).toFixed(2) : 0,
  consumed: +(0.8 + Math.random() * 1.2).toFixed(2),
}));

function SolarPage() {
  const totalProduced = dailyProduction.reduce((s, d) => s + d.produced, 0).toFixed(1);
  const totalConsumed = dailyProduction.reduce((s, d) => s + d.consumed, 0).toFixed(1);
  const surplus = (+totalProduced - +totalConsumed).toFixed(1);
  const max = Math.max(...dailyProduction.map((d) => Math.max(d.produced, d.consumed)));

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <motion.span animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
            <Sun className="w-9 h-9 text-warning" />
          </motion.span>
          الطاقة الشمسية
        </h1>
        <p className="text-muted-foreground mt-1">إنتاجك، استهلاكك، وأرباحك من الفائض</p>
      </div>

      {/* Hero card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl p-8 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, oklch(0.80 0.18 75), oklch(0.85 0.20 95))" }}>
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/30 rounded-full blur-3xl" />
        <div className="relative grid md:grid-cols-3 gap-6 text-warning-foreground">
          <div>
            <p className="text-sm opacity-80">إنتاج اليوم</p>
            <div className="text-5xl font-display font-black mt-1">{totalProduced}</div>
            <p className="opacity-80">kWh شمسي ☀️</p>
          </div>
          <div>
            <p className="text-sm opacity-80">فائض للشبكة</p>
            <div className="text-5xl font-display font-black mt-1">{surplus}</div>
            <p className="opacity-80">kWh مُصدّر 🔄</p>
          </div>
          <div>
            <p className="text-sm opacity-80">أرباح اليوم</p>
            <div className="text-5xl font-display font-black mt-1">{(+surplus * 1.2).toFixed(0)} ج</div>
            <p className="opacity-80">من بيع الفائض 💰</p>
          </div>
        </div>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Sun} label="ألواح مثبتة" value="12" unit="لوح" color="warning" />
        <StatCard icon={Zap} label="السعة الكلية" value="4.2" unit="kW" color="primary" />
        <StatCard icon={TrendingUp} label="أرباح الشهر" value="847" unit="ج.م" trend="↑ 12%" color="accent" />
        <StatCard icon={DollarSign} label="استرداد التركيب" value="62%" trend="3 سنين متبقية" color="electric" />
      </div>

      {/* Production vs Consumption chart */}
      <div className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-xl">الإنتاج مقابل الاستهلاك (24 ساعة)</h2>
          <div className="flex gap-3 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-warning" /> منتج</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-electric" /> مستهلك</span>
          </div>
        </div>
        <div className="flex items-end gap-1 h-48">
          {dailyProduction.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-0.5 group relative">
              <motion.div initial={{ height: 0 }} animate={{ height: `${(d.produced / max) * 100}%` }}
                transition={{ delay: i * 0.02, duration: 0.5 }}
                className="w-full bg-warning rounded-t-sm"
                style={{ filter: "drop-shadow(0 0 4px var(--color-warning))" }} />
              <motion.div initial={{ height: 0 }} animate={{ height: `${(d.consumed / max) * 100}%` }}
                transition={{ delay: i * 0.02 + 0.2, duration: 0.5 }}
                className="w-full bg-electric/60 rounded-t-sm" />
              <div className="opacity-0 group-hover:opacity-100 absolute -top-12 right-1/2 translate-x-1/2 bg-popover px-2 py-1 rounded text-xs whitespace-nowrap pointer-events-none z-10">
                {d.hour}:00 · ☀️{d.produced} · ⚡{d.consumed}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>00</span><span>06</span><span>12</span><span>18</span><span>23</span>
        </div>
      </div>

      {/* Earnings + tips */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-3xl p-6">
          <h2 className="font-display font-bold text-xl mb-4">💰 أرباح بيع الكهرباء</h2>
          <div className="space-y-2">
            {[
              { month: "أبريل 2025", surplus: 142, earn: 170 },
              { month: "مارس 2025", surplus: 128, earn: 154 },
              { month: "فبراير 2025", surplus: 95, earn: 114 },
              { month: "يناير 2025", surplus: 78, earn: 94 },
            ].map((m, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                <span className="font-bold">{m.month}</span>
                <div className="text-left">
                  <div className="font-display font-black text-warning">{m.earn} ج</div>
                  <div className="text-xs text-muted-foreground">{m.surplus} kWh مُصدّرة</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6">
          <h2 className="font-display font-bold text-xl mb-4">💡 نصائح لزيادة الإنتاج</h2>
          <div className="space-y-3">
            {[
              { icon: "🧽", t: "نظف الألواح أسبوعياً — يزيد الإنتاج 8%" },
              { icon: "🌳", t: "قلّم الشجرة المظللة جنوب اللوح الثالث" },
              { icon: "📐", t: "زاوية الميل المثلى لمنطقتك: 28°" },
              { icon: "🔋", t: "فكر في إضافة بطارية — وفر الفائض لليل" },
            ].map((tip, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl bg-muted/30">
                <span className="text-2xl">{tip.icon}</span>
                <p className="text-sm">{tip.t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
