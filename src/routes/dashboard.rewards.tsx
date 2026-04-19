import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Trophy, Gift, Star } from "lucide-react";
import { achievements } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/rewards")({
  component: RewardsPage,
});

const rewards = [
  { name: "خصم 50 ج على الفاتورة", cost: 500, icon: "💳" },
  { name: "خصم 150 ج على الفاتورة", cost: 1400, icon: "💰" },
  { name: "تجديد رخصة سيارة بخصم", cost: 2000, icon: "🚗" },
  { name: "اشتراك خدمة حكومية", cost: 1200, icon: "🏛️" },
];

function RewardsPage() {
  const points = 1920;
  const level = 4;
  const nextLevel = 2500;
  const progress = (points / nextLevel) * 100;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black">محفظة المكافآت 🎁</h1>
        <p className="text-muted-foreground mt-1">حوّل توفيرك لمكافآت حقيقية</p>
      </div>

      {/* Wallet card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl p-8 bg-gradient-electric text-primary-foreground shadow-glow relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/20 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-sm opacity-80">رصيدك الحالي</p>
              <div className="text-6xl font-display font-black mt-2">{points.toLocaleString("ar-EG")}</div>
              <p className="text-sm opacity-80 mt-1">نقطة WattWise</p>
            </div>
            <div className="text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/20">
                <Trophy className="w-5 h-5" />
                <span className="font-black">المستوى {level}</span>
              </div>
              <p className="text-xs mt-2 opacity-80">خبير توفير 🌟</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>للمستوى {level + 1}</span>
              <span className="font-bold">{points} / {nextLevel}</span>
            </div>
            <div className="h-3 rounded-full bg-black/20 overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: 0.3 }} className="h-full bg-white" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Achievements */}
      <div>
        <h2 className="font-display font-bold text-2xl mb-4 flex items-center gap-2">
          <Star className="w-6 h-6 text-warning" /> الإنجازات
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}
              className={`glass rounded-2xl p-5 ${a.earned ? "shadow-glow border-primary/40" : "opacity-50"}`}>
              <div className="text-5xl mb-3">{a.icon}</div>
              <h3 className="font-display font-bold text-lg">{a.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{a.desc}</p>
              {a.earned ? (
                <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold">
                  ✓ مكتمل
                </div>
              ) : (
                <div className="mt-3 text-xs text-muted-foreground">🔒 مقفل</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Redeem */}
      <div>
        <h2 className="font-display font-bold text-2xl mb-4 flex items-center gap-2">
          <Gift className="w-6 h-6 text-accent" /> استبدل نقاطك
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {rewards.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-5 flex items-center gap-4">
              <div className="text-4xl">{r.icon}</div>
              <div className="flex-1">
                <h3 className="font-bold">{r.name}</h3>
                <p className="text-sm text-muted-foreground">{r.cost.toLocaleString("ar-EG")} نقطة</p>
              </div>
              <button
                disabled={points < r.cost}
                className="px-5 py-2.5 rounded-xl bg-gradient-electric text-primary-foreground font-bold text-sm shadow-glow disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed hover:scale-105 transition"
              >
                استبدال
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
