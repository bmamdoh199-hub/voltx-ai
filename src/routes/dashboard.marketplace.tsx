import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ShoppingBag, TrendingDown, Calendar } from "lucide-react";
import { marketplace } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/marketplace")({
  component: MarketplacePage,
});

function MarketplacePage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <ShoppingBag className="w-9 h-9 text-accent" /> السوق الأخضر
        </h1>
        <p className="text-muted-foreground mt-1">أجهزة موفرة مختارة لك بناءً على استهلاكك — مع تقسيط</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-5 border-r-4 border-accent">
        <p className="font-bold mb-1">💡 محرك الاقتراحات الذكي</p>
        <p className="text-sm text-muted-foreground">
          لاحظنا أن ثلاجتك تستهلك 78 kWh شهريًا (40% أعلى من المعدل). تغييرها لـ Inverter يوفر لك ~980 ج.م سنويًا.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-5">
        {marketplace.map((p, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }} whileHover={{ y: -6 }}
            className="glass rounded-3xl p-6 hover:shadow-glow-green transition group">
            <div className="flex items-start gap-4 mb-4">
              <div className="text-6xl">{p.img}</div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg leading-tight">{p.name}</h3>
                <p className="text-2xl font-display font-black mt-2">{p.price.toLocaleString("ar-EG")} ج.م</p>
                <p className="text-xs text-muted-foreground">أو {Math.round(p.price / 12).toLocaleString("ar-EG")} ج/شهر × 12</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl bg-accent/10 border border-accent/30 p-3">
                <div className="flex items-center gap-1.5 text-xs text-accent mb-1">
                  <TrendingDown className="w-3.5 h-3.5" /> توفير سنوي
                </div>
                <p className="font-display font-black text-accent">{p.save} ج</p>
              </div>
              <div className="rounded-xl bg-primary/10 border border-primary/30 p-3">
                <div className="flex items-center gap-1.5 text-xs text-primary mb-1">
                  <Calendar className="w-3.5 h-3.5" /> استرداد التكلفة
                </div>
                <p className="font-display font-black text-primary">{p.payback} شهر</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 py-3 rounded-xl bg-gradient-electric text-primary-foreground font-bold shadow-glow hover:scale-[1.02] transition">
                اشترِ الآن
              </button>
              <button className="px-5 py-3 rounded-xl glass hover:bg-card transition font-bold">
                التقسيط
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
