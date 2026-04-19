import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Brain, TrendingDown, Home, Zap, Target } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/ai")({
  component: AIPage,
});

const dnaTraits = [
  { label: "ذكي", value: 78, color: "var(--color-primary)" },
  { label: "موفر", value: 65, color: "var(--color-accent)" },
  { label: "متفاعل", value: 82, color: "var(--color-electric)" },
  { label: "ملتزم", value: 71, color: "var(--color-warning)" },
];

function AIPage() {
  const [target, setTarget] = useState(20);
  const [appliance, setAppliance] = useState({ ac: 1, fridge: 1, heater: 1 });

  const totalSaving =
    (1 - appliance.ac) * 1200 +
    (1 - appliance.fridge) * 600 +
    (1 - appliance.heater) * 800;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <Brain className="w-9 h-9 text-primary" /> الذكاء والابتكار
        </h1>
        <p className="text-muted-foreground mt-1">توقعات ذكية، توأم رقمي، ومحاكاة الأجهزة</p>
      </div>

      {/* AI Prediction */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
        <div className="relative grid lg:grid-cols-2 gap-6 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold mb-3">
              <Brain className="w-3.5 h-3.5" /> AI Prediction
            </div>
            <h2 className="text-3xl font-display font-black mb-2">توقع فاتورة الشهر</h2>
            <p className="text-muted-foreground mb-4">
              لو كملت بنفس النمط الحالي، فاتورتك المتوقعة هتكون:
            </p>
            <div className="text-6xl font-display font-black text-gradient-electric">650 ج.م</div>
            <p className="text-sm text-warning mt-2">⚠️ أعلى بـ 22% من شهر الماضي</p>
          </div>
          <div className="space-y-3">
            <div className="glass rounded-xl p-4">
              <p className="text-sm font-bold mb-1">💡 اقتراح 1</p>
              <p className="text-sm text-muted-foreground">شغّل الغسالة الفجر بدلاً من الظهر — توفير 45 ج.م</p>
            </div>
            <div className="glass rounded-xl p-4">
              <p className="text-sm font-bold mb-1">💡 اقتراح 2</p>
              <p className="text-sm text-muted-foreground">ارفع التكييف من 18° لـ 22° — توفير 95 ج.م</p>
            </div>
            <div className="glass rounded-xl p-4">
              <p className="text-sm font-bold mb-1">💡 اقتراح 3</p>
              <p className="text-sm text-muted-foreground">شيل السخان الكهربائي للساعة 5 ص — توفير 60 ج.م</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Energy DNA */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-3xl p-6">
          <h2 className="font-display font-bold text-2xl mb-4">🧬 Energy DNA</h2>
          <div className="text-center mb-6">
            <div className="text-5xl font-display font-black text-gradient-electric">موفر ذكي</div>
            <p className="text-sm text-muted-foreground mt-2">ملفك السلوكي بناءً على 90 يوم</p>
          </div>
          <div className="space-y-4">
            {dnaTraits.map((t, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-bold">{t.label}</span>
                  <span>{t.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${t.value}%` }}
                    viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full" style={{ background: t.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Smart Saving Mode */}
        <div className="glass rounded-3xl p-6">
          <h2 className="font-display font-bold text-2xl mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-accent" /> وضع التوفير الذكي
          </h2>
          <p className="text-muted-foreground mb-4 text-sm">حدد هدفك والنظام يبني خطة يومية تلقائيًا</p>
          <div className="text-center mb-4">
            <div className="text-6xl font-display font-black text-accent">{target}%</div>
            <p className="text-sm text-muted-foreground mt-1">هدف التوفير الشهري</p>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            value={target}
            onChange={(e) => setTarget(+e.target.value)}
            className="w-full accent-accent"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>5%</span><span>50%</span>
          </div>
          <div className="mt-6 p-4 rounded-xl bg-accent/10 border border-accent/30">
            <p className="text-sm font-bold mb-2">📋 خطتك اليومية المقترحة:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• تكييف 24° بدلاً من 20°</li>
              <li>• غسيل وكوي بعد 12 منتصف الليل</li>
              <li>• إطفاء التلفزيون من المفتاح</li>
              <li>• استخدام 70% من إضاءة الصالة</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Appliance Simulator */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-2xl mb-2 flex items-center gap-2">
          <Zap className="w-6 h-6 text-primary" /> محاكي الأجهزة (Appliance Simulator)
        </h2>
        <p className="text-muted-foreground text-sm mb-6">شوف كم هتوفر سنوياً لو غيّرت أجهزتك لـ Inverter</p>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          {[
            { key: "ac" as const, label: "تكييف", emoji: "❄️" },
            { key: "fridge" as const, label: "ثلاجة", emoji: "🧊" },
            { key: "heater" as const, label: "سخان", emoji: "🚿" },
          ].map((a) => (
            <div key={a.key} className="glass rounded-2xl p-4 text-center">
              <div className="text-4xl mb-2">{a.emoji}</div>
              <p className="font-bold mb-3">{a.label}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setAppliance({ ...appliance, [a.key]: 1 })}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${
                    appliance[a.key] === 1 ? "bg-muted" : "bg-muted/30 text-muted-foreground"
                  }`}
                >قديم</button>
                <button
                  onClick={() => setAppliance({ ...appliance, [a.key]: 0.4 })}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${
                    appliance[a.key] !== 1 ? "bg-gradient-electric text-primary-foreground shadow-glow" : "bg-muted/30 text-muted-foreground"
                  }`}
                >Inverter</button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-gradient-electric text-primary-foreground p-6 text-center">
          <p className="text-sm opacity-80 mb-1">توفيرك السنوي المتوقع</p>
          <div className="text-5xl font-display font-black">{totalSaving.toLocaleString("ar-EG")} ج.م</div>
        </div>
      </div>

      {/* Digital Twin */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-2xl mb-4 flex items-center gap-2">
          <Home className="w-6 h-6 text-electric" /> التوأم الرقمي للبيت
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { name: "صالة", kwh: 4.2, color: "var(--color-destructive)" },
            { name: "مطبخ", kwh: 3.1, color: "var(--color-warning)" },
            { name: "غرفة 1", kwh: 1.8, color: "var(--color-accent)" },
            { name: "غرفة 2", kwh: 2.4, color: "var(--color-primary)" },
            { name: "حمام", kwh: 0.8, color: "var(--color-accent)" },
            { name: "بلكونة", kwh: 0.3, color: "var(--color-accent)" },
            { name: "مكتب", kwh: 1.5, color: "var(--color-primary)" },
            { name: "غسيل", kwh: 2.0, color: "var(--color-warning)" },
          ].map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.05 }}
              className="aspect-square rounded-2xl flex flex-col items-center justify-center text-center p-3 relative overflow-hidden glass cursor-pointer"
              style={{ borderColor: r.color, borderWidth: 2 }}>
              <div className="absolute inset-0 opacity-20" style={{ background: r.color }} />
              <div className="relative">
                <p className="font-bold">{r.name}</p>
                <p className="text-2xl font-display font-black mt-1">{r.kwh}</p>
                <p className="text-xs text-muted-foreground">kWh/يوم</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Environmental impact */}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="glass rounded-3xl p-6 grid md:grid-cols-3 gap-6 text-center">
        <div>
          <div className="text-5xl mb-2">🌳</div>
          <div className="text-3xl font-display font-black text-accent">2.4</div>
          <p className="text-sm text-muted-foreground">شجرة تعادل توفيرك</p>
        </div>
        <div>
          <div className="text-5xl mb-2">💨</div>
          <div className="text-3xl font-display font-black text-electric">34 kg</div>
          <p className="text-sm text-muted-foreground">CO₂ تم تجنبها</p>
        </div>
        <div>
          <div className="text-5xl mb-2">🌍</div>
          <div className="text-3xl font-display font-black text-primary">A+</div>
          <p className="text-sm text-muted-foreground">تصنيفك البيئي</p>
        </div>
      </motion.div>

      <TrendingDown className="hidden" />
    </div>
  );
}
