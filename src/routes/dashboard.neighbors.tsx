import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Users, TrendingUp, Award } from "lucide-react";

export const Route = createFileRoute("/dashboard/neighbors")({
  component: NeighborsPage,
});

const neighbors = [
  { name: "أحمد م.", kwh: 198, you: false, badge: "🥇" },
  { name: "سارة ع.", kwh: 215, you: false, badge: "🥈" },
  { name: "محمد ك.", kwh: 232, you: false, badge: "🥉" },
  { name: "أنت", kwh: 248, you: true },
  { name: "نورا ح.", kwh: 265, you: false },
  { name: "خالد ر.", kwh: 289, you: false },
  { name: "متوسط الحي", kwh: 270, you: false, avg: true },
  { name: "مهدر #1", kwh: 412, you: false, bad: true },
];

function NeighborsPage() {
  const max = Math.max(...neighbors.map((n) => n.kwh));
  const yours = neighbors.find((n) => n.you)!;
  const avg = neighbors.find((n) => n.avg)!;
  const diff = (((yours.kwh - avg.kwh) / avg.kwh) * 100).toFixed(0);
  const better = yours.kwh < avg.kwh;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <Users className="w-9 h-9 text-electric" /> الجار الرقمي
        </h1>
        <p className="text-muted-foreground mt-1">قارن استهلاكك بجيرانك في نفس المربع السكني</p>
      </div>

      {/* Hero comparison */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className={`rounded-3xl p-8 relative overflow-hidden ${
          better ? "bg-gradient-electric text-primary-foreground shadow-glow" : "glass border-r-4 border-destructive"
        }`}>
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="relative grid md:grid-cols-2 gap-6 items-center">
          <div>
            <p className="text-sm opacity-80 mb-2">مقارنتك مع متوسط الحي</p>
            <div className="text-6xl font-display font-black">
              {better ? "↓" : "↑"} {Math.abs(+diff)}%
            </div>
            <p className="mt-3 text-lg font-bold">
              {better
                ? "👏 ممتاز! أنت من الموفرين في حيك"
                : "⚠️ أنت تستهلك أكثر من متوسط جيرانك"}
            </p>
            <p className="text-sm opacity-80 mt-2">
              {better
                ? "لو كل بيت في الحي عمل زيك، الحي يوفر 1,840 kWh شهرياً"
                : "بتقليل 20% توفّر 95 ج.م شهرياً + تحسن مرتبتك"}
            </p>
          </div>
          <div className="space-y-3">
            <div className="glass rounded-2xl p-4">
              <p className="text-sm opacity-80">استهلاكك</p>
              <p className="text-3xl font-display font-black">{yours.kwh} kWh</p>
            </div>
            <div className="glass rounded-2xl p-4">
              <p className="text-sm opacity-80">متوسط الحي</p>
              <p className="text-3xl font-display font-black">{avg.kwh} kWh</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bar chart comparison */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 text-warning" /> ترتيب الحي
        </h2>
        <div className="space-y-3">
          {neighbors.map((n, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-4 p-3 rounded-xl ${
                n.you ? "bg-primary/10 border border-primary/40" :
                n.avg ? "bg-electric/10 border border-electric/40" :
                "hover:bg-muted/30"
              }`}>
              <div className="w-8 text-center text-2xl">{n.badge ?? (n.you ? "👤" : n.avg ? "📊" : n.bad ? "⛔" : "🏠")}</div>
              <div className="w-32 font-bold truncate">{n.name}</div>
              <div className="flex-1 h-3 rounded-full bg-muted overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${(n.kwh / max) * 100}%` }}
                  transition={{ delay: i * 0.05 + 0.2, duration: 0.8 }}
                  className={`h-full ${
                    n.you ? "bg-gradient-electric" :
                    n.avg ? "bg-electric" :
                    n.bad ? "bg-destructive" :
                    n.kwh < avg.kwh ? "bg-accent" : "bg-warning"
                  }`} />
              </div>
              <div className="w-20 text-left font-display font-black">{n.kwh}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: "🌟", title: "الموفر الأعلى", desc: "أحمد م. يستهلك 198 kWh — يطفئ كل شيء قبل النوم" },
          { icon: "⏰", title: "نمط جيرانك", desc: "60% من جيرانك يغسلون الفجر — جرّب تعمل زيهم" },
          { icon: "🎯", title: "تحدي الحي", desc: "لو وفّر الحي 15% الشهر ده، كل سكان يحصلوا على 200 نقطة" },
        ].map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}
            className="glass rounded-2xl p-5">
            <div className="text-4xl mb-2">{t.icon}</div>
            <h3 className="font-display font-bold mb-1">{t.title}</h3>
            <p className="text-sm text-muted-foreground">{t.desc}</p>
          </motion.div>
        ))}
      </div>

      <TrendingUp className="hidden" />
    </div>
  );
}
