import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Zap, TrendingDown, Leaf, DollarSign, Users, Bell, Sun, AlertTriangle, Plane } from "lucide-react";
import { useEffect, useState } from "react";
import { StatCard } from "@/components/StatCard";
import { CircularGauge } from "@/components/CircularGauge";
import { hourlyUsage, appliances, leaderboard } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardHome,
});

function DashboardHome() {
  const [liveKwh, setLiveKwh] = useState(248);
  const [awayMode, setAwayMode] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setLiveKwh((v) => +(v + (Math.random() - 0.4) * 0.8).toFixed(1)), 2000);
    return () => clearInterval(t);
  }, []);

  const target = 350;
  const maxHourly = Math.max(...hourlyUsage.map((h) => h.kwh));

  return (
    <div className="space-y-5 lg:space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-4xl font-display font-black">أهلاً، يا بطل ⚡</h1>
          <p className="text-sm md:text-base text-muted-foreground mt-1">دلوقتي وقت ذروة — حاول تأجل التكييف</p>
        </div>
        <button
          onClick={() => setAwayMode(!awayMode)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition ${
            awayMode ? "bg-electric text-electric-foreground shadow-glow" : "glass hover:bg-card"
          }`}
        >
          <Plane className="w-4 h-4" />
          {awayMode ? "وضع الإجازة مفعّل" : "تفعيل وضع الإجازة"}
        </button>
      </div>

      {/* Time-of-use alert */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
        className="glass rounded-2xl p-5 border-r-4 border-warning flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-warning/20 flex items-center justify-center flex-shrink-0">
          <Bell className="w-5 h-5 text-warning" />
        </div>
        <div className="flex-1">
          <h4 className="font-bold mb-1">⚠️ وقت الذروة الآن (6م – 10م)</h4>
          <p className="text-sm text-muted-foreground">السعر مرتفع 1.55 ج/كيلوواط. أجل الغسالة والمكواة للفجر (0.45 ج) لتوفير 70%.</p>
        </div>
      </motion.div>

      {/* Live meter + gauge */}
      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">الاستهلاك اللحظي</p>
              <div className="flex items-baseline gap-2 mt-1">
                <motion.span key={liveKwh} initial={{ scale: 1.2, color: "var(--color-primary)" }}
                  animate={{ scale: 1 }} className="text-4xl md:text-5xl font-display font-black">
                  {liveKwh.toFixed(1)}
                </motion.span>
                <span className="text-sm md:text-base text-muted-foreground">kWh اليوم</span>
              </div>
            </div>
            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1, repeat: Infinity }}
              className="w-14 h-14 rounded-full bg-gradient-electric flex items-center justify-center shadow-glow">
              <Zap className="w-7 h-7 text-primary-foreground" />
            </motion.div>
          </div>

          {/* Hourly bars */}
          <div className="mt-6">
            <p className="text-xs text-muted-foreground mb-3">آخر 24 ساعة</p>
            <div className="flex items-end gap-1 h-32">
              {hourlyUsage.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${(h.kwh / maxHourly) * 100}%` }}
                  transition={{ delay: i * 0.02 }}
                  className="flex-1 rounded-t-md relative group cursor-pointer"
                  style={{
                    background: h.price > 1.2 ? "var(--color-destructive)" : h.price < 0.6 ? "var(--color-accent)" : "var(--color-primary)",
                    opacity: 0.85,
                  }}
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-9 right-1/2 translate-x-1/2 bg-popover px-2 py-1 rounded text-xs whitespace-nowrap pointer-events-none">
                    {h.hour} · {h.kwh}kWh
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>00</span><span>06</span><span>12</span><span>18</span><span>23</span>
            </div>
            <div className="flex gap-4 mt-3 text-xs">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-accent" /> فجر — رخيص</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-primary" /> عادي</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-destructive" /> ذروة</span>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass rounded-3xl p-6">
          <p className="text-sm text-muted-foreground mb-4 text-center">الاستهلاك الشهري</p>
          <CircularGauge value={248} max={target} label={`المتبقي: ${target - 248} kWh`} />
        </motion.div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <StatCard icon={DollarSign} label="فاتورة هذا الشهر" value="412" unit="ج.م" trend="↓ 18% عن الشهر الماضي" color="primary" delay={0} />
        <StatCard icon={Leaf} label="CO₂ موفّر" value="34" unit="kg" trend="= 2 شجرة 🌳" color="accent" delay={0.05} />
        <StatCard icon={Users} label="مقارنة بالجيران" value="-12%" trend="أنت أفضل من 73% منهم" color="electric" delay={0.1} />
        <StatCard icon={TrendingDown} label="نقاط المكافآت" value="1,920" unit="نقطة" trend="↑ +180 هذا الأسبوع" color="warning" delay={0.15} />
      </div>

      {/* Anomaly alert */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="glass rounded-2xl p-5 border-r-4 border-destructive flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-destructive/20 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-5 h-5 text-destructive" />
        </div>
        <div className="flex-1">
          <h4 className="font-bold mb-1">🚨 استهلاك غير طبيعي مكتشف</h4>
          <p className="text-sm text-muted-foreground">زيادة 45% بين الساعة 2-4 صباحاً. السبب المحتمل: السخان شغال طول الليل.</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground text-sm font-bold whitespace-nowrap">فحص</button>
      </motion.div>

      {/* Appliances + Leaderboard */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-3xl p-6">
          <h3 className="font-display font-bold text-xl mb-4">توزيع استهلاك الأجهزة</h3>
          <div className="space-y-3">
            {appliances.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2"><span className="text-lg">{a.icon}</span> {a.name}</span>
                  <span className="font-bold">{a.kwh} kWh</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${a.percent}%` }}
                    transition={{ delay: i * 0.05 + 0.2, duration: 0.8 }}
                    className="h-full bg-gradient-electric" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6">
          <h3 className="font-display font-bold text-xl mb-4">🏆 ترتيب المنطقة</h3>
          <div className="space-y-2">
            {leaderboard.map((u, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                className={`flex items-center gap-3 p-3 rounded-xl transition ${
                  u.you ? "bg-gradient-electric text-primary-foreground shadow-glow" : "hover:bg-muted/50"
                }`}>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${
                  u.rank === 1 ? "bg-warning text-warning-foreground" :
                  u.rank === 2 ? "bg-muted-foreground text-background" :
                  u.rank === 3 ? "bg-destructive/60 text-destructive-foreground" :
                  u.you ? "bg-primary-foreground/20" : "bg-muted"
                }`}>{u.rank}</span>
                <span className="flex-1 font-bold">{u.name}</span>
                <div className="text-left">
                  <div className="font-black">{u.points}</div>
                  <div className="text-xs opacity-70">وفّر {u.saving}%</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Solar */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="glass rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-warning/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 rounded-full bg-warning/30 flex items-center justify-center">
              <Sun className="w-9 h-9 text-warning" />
            </motion.div>
            <div>
              <h3 className="font-display font-bold text-xl">الطاقة الشمسية</h3>
              <p className="text-sm text-muted-foreground">منتج اليوم: 12.4 kWh · فائض للشبكة: 4.2 kWh</p>
            </div>
          </div>
          <div className="text-left">
            <div className="text-3xl font-display font-black text-warning">+85 ج.م</div>
            <div className="text-xs text-muted-foreground">أرباح الشهر من البيع</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
