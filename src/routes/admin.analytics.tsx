import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BarChart3, Clock, TrendingUp, MapPin } from "lucide-react";

export const Route = createFileRoute("/admin/analytics")({
  component: AnalyticsPage,
});

const peakHours = Array.from({ length: 24 }, (_, h) => ({
  hour: h,
  load: +(40 + Math.sin((h - 14) / 4) * 35 + (h >= 18 && h <= 22 ? 25 : 0) + Math.random() * 5).toFixed(0),
}));

function AnalyticsPage() {
  const max = Math.max(...peakHours.map((p) => p.load));

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <BarChart3 className="w-9 h-9 text-electric" /> تحليلات متقدمة
        </h1>
        <p className="text-muted-foreground mt-1">دعم القرار الحكومي ببيانات حقيقية</p>
      </div>

      {/* Peak hours */}
      <div className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-xl flex items-center gap-2">
            <Clock className="w-5 h-5 text-destructive" /> توزيع الحمل خلال اليوم
          </h2>
          <span className="text-sm text-muted-foreground">آخر 30 يوم - متوسط</span>
        </div>
        <div className="flex items-end gap-1 h-56">
          {peakHours.map((p, i) => {
            const isPeak = p.load > 80;
            const isLow = p.load < 40;
            return (
              <div key={i} className="flex-1 group relative h-full flex items-end">
                <motion.div initial={{ height: 0 }} animate={{ height: `${(p.load / max) * 100}%` }}
                  transition={{ delay: i * 0.02, duration: 0.5 }}
                  className={`w-full rounded-t-md ${
                    isPeak ? "bg-destructive shadow-glow" : isLow ? "bg-accent" : "bg-primary"
                  }`}
                  style={{ filter: isPeak ? "drop-shadow(0 0 6px var(--color-destructive))" : undefined }} />
                <div className="opacity-0 group-hover:opacity-100 absolute -top-9 right-1/2 translate-x-1/2 bg-popover px-2 py-1 rounded text-xs whitespace-nowrap pointer-events-none z-10">
                  {p.hour}:00 · {p.load}%
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>00</span><span>06</span><span>12</span><span>18</span><span>23</span>
        </div>
        <div className="mt-4 grid sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/30">
            <p className="text-xs text-muted-foreground">ساعة الذروة الأعلى</p>
            <p className="text-2xl font-display font-black text-destructive">8م</p>
          </div>
          <div className="p-3 rounded-xl bg-accent/10 border border-accent/30">
            <p className="text-xs text-muted-foreground">أرخص ساعة</p>
            <p className="text-2xl font-display font-black text-accent">3 فجراً</p>
          </div>
          <div className="p-3 rounded-xl bg-primary/10 border border-primary/30">
            <p className="text-xs text-muted-foreground">فجوة الذروة</p>
            <p className="text-2xl font-display font-black text-primary">52%</p>
          </div>
        </div>
      </div>

      {/* Top consuming + saving regions */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-3xl p-6">
          <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-destructive" /> أكثر مناطق استهلاكاً
          </h2>
          <div className="space-y-3">
            {[
              { city: "القاهرة الجديدة", kwh: "412M", trend: "+8%" },
              { city: "الشيخ زايد", kwh: "298M", trend: "+5%" },
              { city: "العاشر من رمضان", kwh: "245M", trend: "+12%" },
              { city: "6 أكتوبر", kwh: "211M", trend: "+3%" },
              { city: "العبور", kwh: "184M", trend: "+6%" },
            ].map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/30">
                <div className="w-8 h-8 rounded-lg bg-destructive/20 text-destructive font-black flex items-center justify-center">
                  {i + 1}
                </div>
                <span className="flex-1 font-bold">{r.city}</span>
                <div className="text-left">
                  <div className="font-display font-black">{r.kwh}</div>
                  <div className="text-xs text-destructive">{r.trend}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6">
          <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" /> أكثر مناطق توفيراً
          </h2>
          <div className="space-y-3">
            {[
              { city: "أسوان", kwh: "-22%", users: "84k" },
              { city: "الأقصر", kwh: "-18%", users: "62k" },
              { city: "مرسى مطروح", kwh: "-16%", users: "31k" },
              { city: "قنا", kwh: "-14%", users: "78k" },
              { city: "سوهاج", kwh: "-12%", users: "92k" },
            ].map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/30">
                <div className="w-8 h-8 rounded-lg bg-accent/20 text-accent font-black flex items-center justify-center">
                  🏆
                </div>
                <div className="flex-1">
                  <p className="font-bold">{r.city}</p>
                  <p className="text-xs text-muted-foreground">{r.users} مشترك نشط</p>
                </div>
                <div className="font-display font-black text-accent text-xl">{r.kwh}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Decision insights */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-xl mb-4">🎯 توصيات اتخاذ القرار</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { color: "destructive", title: "تحرك عاجل", body: "زيادة سعر الذروة (7-9م) بنسبة 15% قد يقلل الحمل بـ 22% خلال شهرين", icon: "🚨" },
            { color: "warning", title: "حملة وعي", body: "60% من سكان القاهرة لا يعرفون أوقات الفجر الرخيصة. حملة SMS مقترحة", icon: "📢" },
            { color: "accent", title: "نموذج للنسخ", body: "نموذج أسوان (-22%) قابل للتطبيق على المحافظات المماثلة", icon: "✅" },
            { color: "electric", title: "استثمار طاقة", body: "تركيب ألواح شمسية في 5,000 منزل بأسوان يقلل الحمل القومي 0.8%", icon: "☀️" },
          ].map((rec, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`p-5 rounded-2xl border bg-${rec.color}/10 border-${rec.color}/30`}>
              <div className="flex items-start gap-3">
                <div className="text-3xl">{rec.icon}</div>
                <div>
                  <h3 className={`font-display font-bold text-${rec.color}`}>{rec.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{rec.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
