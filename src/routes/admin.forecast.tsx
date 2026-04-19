import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Brain, Zap, AlertTriangle, TrendingUp, Calendar } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/forecast")({
  component: ForecastPage,
});

const next7Days = [
  { day: "السبت", date: "20/4", load: 18.4, peak: 22.1, risk: "medium" },
  { day: "الأحد", date: "21/4", load: 19.2, peak: 23.8, risk: "high" },
  { day: "الإثنين", date: "22/4", load: 19.8, peak: 24.5, risk: "high" },
  { day: "الثلاثاء", date: "23/4", load: 20.1, peak: 25.2, risk: "critical" },
  { day: "الأربعاء", date: "24/4", load: 19.6, peak: 24.0, risk: "high" },
  { day: "الخميس", date: "25/4", load: 17.8, peak: 21.4, risk: "medium" },
  { day: "الجمعة", date: "26/4", load: 16.2, peak: 19.8, risk: "low" },
];

const riskColors = {
  low: "accent",
  medium: "warning",
  high: "destructive",
  critical: "destructive",
};

function ForecastPage() {
  const [selected, setSelected] = useState(2);
  const max = Math.max(...next7Days.map((d) => d.peak));
  const day = next7Days[selected];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <Brain className="w-9 h-9 text-electric" /> التنبؤ الذكي بالأحمال
        </h1>
        <p className="text-muted-foreground mt-1">نموذج AI يتنبأ بالحمل لأسبوع كامل بدقة 94%</p>
      </div>

      {/* Critical alert */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-3xl p-5 border-2 border-destructive/50 bg-destructive/5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-destructive/20 flex items-center justify-center animate-pulse">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          <div className="flex-1">
            <h3 className="font-display font-black text-lg text-destructive">⚠️ تحذير: ذروة حرجة الثلاثاء 23/4</h3>
            <p className="text-sm text-muted-foreground mt-1">
              النموذج يتوقع 25.2 GW (حد الشبكة 26 GW). درجة الحرارة المتوقعة 41°م + موجة عمل + لا توجد إجازة.
            </p>
            <div className="flex gap-2 mt-3 flex-wrap">
              <button className="px-3 py-1.5 bg-destructive text-destructive-foreground rounded-lg text-xs font-bold">
                إرسال تنبيه جماعي الآن
              </button>
              <button className="px-3 py-1.5 bg-muted hover:bg-muted/70 rounded-lg text-xs font-bold">
                تفعيل خطة طوارئ
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 7-day forecast */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-electric" /> توقع 7 أيام (GW)
        </h2>
        <div className="grid grid-cols-7 gap-2">
          {next7Days.map((d, i) => {
            const color = riskColors[d.risk as keyof typeof riskColors];
            const active = i === selected;
            return (
              <button key={i} onClick={() => setSelected(i)}
                className={`p-3 rounded-2xl border-2 transition text-center ${
                  active ? `border-${color} bg-${color}/10 scale-105` : "border-border hover:border-muted-foreground/40"
                }`}>
                <p className="text-xs text-muted-foreground">{d.day}</p>
                <p className="text-xs font-mono">{d.date}</p>
                <div className="my-2 h-20 flex items-end justify-center">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.peak / max) * 100}%` }}
                    transition={{ delay: i * 0.08 }}
                    className={`w-6 rounded-t-md bg-${color}`}
                  />
                </div>
                <p className={`font-display font-black text-${color}`}>{d.peak}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected day breakdown */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-3xl p-6">
          <h3 className="font-display font-bold text-xl mb-1">{day.day} {day.date} — تفصيل الساعات</h3>
          <p className="text-sm text-muted-foreground mb-4">المتوسط {day.load} GW · الذروة {day.peak} GW</p>
          <div className="flex items-end gap-1 h-48">
            {Array.from({ length: 24 }, (_, h) => {
              const factor = 0.55 + Math.sin((h - 14) / 4) * 0.35 + (h >= 18 && h <= 22 ? 0.2 : 0);
              const v = +(day.peak * factor).toFixed(1);
              const isPeak = h >= 18 && h <= 22;
              return (
                <div key={h} className="flex-1 flex flex-col items-center justify-end gap-1 group">
                  <div className="opacity-0 group-hover:opacity-100 text-xs font-bold transition">{v}</div>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(v / day.peak) * 100}%` }}
                    transition={{ delay: h * 0.02 }}
                    className={`w-full rounded-t ${isPeak ? "bg-destructive" : "bg-electric/70"}`}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>00</span><span>06</span><span>12</span><span>18</span><span>23</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-2xl p-5">
            <h4 className="font-display font-bold mb-3 flex items-center gap-2">
              <Brain className="w-4 h-4 text-electric" /> عوامل النموذج
            </h4>
            <div className="space-y-2 text-sm">
              {[
                { l: "الحرارة المتوقعة", v: "41°م", c: "destructive" },
                { l: "الرطوبة", v: "62%", c: "warning" },
                { l: "يوم الأسبوع", v: "ثلاثاء (عمل)", c: "warning" },
                { l: "إجازات", v: "لا توجد", c: "muted-foreground" },
                { l: "أحداث رياضية", v: "مباراة 9م", c: "destructive" },
              ].map((f, i) => (
                <div key={i} className="flex justify-between p-2 rounded-lg bg-muted/20">
                  <span className="text-muted-foreground">{f.l}</span>
                  <span className={`font-bold text-${f.c}`}>{f.v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-5 border border-accent/30">
            <h4 className="font-display font-bold mb-2 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent" /> توصيات النموذج
            </h4>
            <ul className="text-xs space-y-1.5 text-muted-foreground">
              <li>✓ تشغيل توربينات احتياطية 5م</li>
              <li>✓ استيراد 1.2 GW من الأردن</li>
              <li>✓ تنبيه SMS لـ 800k مشترك بالقاهرة</li>
              <li>✓ زيادة سعر الذروة 10%</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Model accuracy */}
      <div className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-xl flex items-center gap-2">
            <Zap className="w-5 h-5 text-electric" /> دقة النموذج (آخر 30 يوم)
          </h3>
          <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-bold">94.2% دقة</span>
        </div>
        <div className="grid sm:grid-cols-4 gap-3">
          {[
            { l: "MAPE", v: "5.8%", desc: "نسبة الخطأ المطلق" },
            { l: "RMSE", v: "0.42", desc: "الخطأ التربيعي" },
            { l: "تنبؤات صحيحة", v: "28/30", desc: "ضمن هامش 5%" },
            { l: "أحداث متوقعة", v: "12/12", desc: "ذروات مكتشفة" },
          ].map((m, i) => (
            <div key={i} className="p-4 rounded-2xl bg-muted/20">
              <p className="text-xs text-muted-foreground">{m.l}</p>
              <p className="text-2xl font-display font-black text-electric mt-1">{m.v}</p>
              <p className="text-xs text-muted-foreground mt-1">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
