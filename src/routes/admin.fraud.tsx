import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ShieldAlert, AlertTriangle, Eye, CheckCircle2, XCircle, MapPin } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/fraud")({
  component: FraudPage,
});

const cases = [
  { id: "FRD-9821", user: "حسن إبراهيم", nid: "29801231234567", city: "الجيزة", type: "قراءة منخفضة شاذة", severity: "high", confidence: 92, detected: "2025-04-17", evidence: "استهلاك 12 kWh/شهر مع عقار 4 غرف + 6 أفراد" },
  { id: "FRD-9822", user: "ورشة الأمل", nid: "29512051234567", city: "العاشر", type: "تصنيف تجاري كسكني", severity: "critical", confidence: 98, detected: "2025-04-17", evidence: "نمط 24/7 + قفزات 80 kWh ساعة الصباح" },
  { id: "FRD-9823", user: "كريم سعيد", nid: "29711121234567", city: "القاهرة", type: "استثناء طبي مشكوك فيه", severity: "medium", confidence: 76, detected: "2025-04-16", evidence: "وثائق طبية بنفس الختم مكررة لـ 3 طلبات" },
  { id: "FRD-9824", user: "مصنع نور", nid: "29402141234567", city: "العبور", type: "عداد مكسور/متعطل", severity: "high", confidence: 88, detected: "2025-04-16", evidence: "صفر قراءة لمدة 14 يوم + استهلاك سابق 12k kWh" },
  { id: "FRD-9825", user: "مها فؤاد", nid: "29602231234567", city: "الإسكندرية", type: "قفزة مفاجئة", severity: "low", confidence: 64, detected: "2025-04-15", evidence: "زيادة 340% خلال أسبوع بدون موسمية" },
];

const sevColors = { low: "muted-foreground", medium: "warning", high: "destructive", critical: "destructive" };
const sevLabels = { low: "منخفض", medium: "متوسط", high: "عالٍ", critical: "حرج" };

function FraudPage() {
  const [filter, setFilter] = useState<"all" | "high" | "critical">("all");
  const [items, setItems] = useState(cases);

  const filtered = items.filter((c) => filter === "all" || c.severity === filter);

  const resolve = (id: string, action: "confirm" | "dismiss") => {
    setItems(items.filter((c) => c.id !== id));
    console.log(`Case ${id}: ${action}`);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <ShieldAlert className="w-9 h-9 text-destructive" /> كشف التلاعب والاحتيال
        </h1>
        <p className="text-muted-foreground mt-1">نموذج AI يكتشف الأنماط الشاذة في الاستهلاك تلقائياً</p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { l: "حالات هذا الشهر", v: "312", c: "destructive", i: "🚨" },
          { l: "خسائر مقدّرة", v: "8.4M", u: "ج.م", c: "warning", i: "💸" },
          { l: "تم الاسترداد", v: "5.1M", u: "ج.م", c: "accent", i: "✅" },
          { l: "دقة النموذج", v: "89%", c: "electric", i: "🧠" },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-4">
            <div className="text-2xl mb-1">{s.i}</div>
            <p className="text-xs text-muted-foreground">{s.l}</p>
            <p className={`text-2xl font-display font-black text-${s.c} mt-1`}>
              {s.v} {s.u && <span className="text-xs">{s.u}</span>}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {([
          { k: "all", l: "كل الحالات", c: items.length },
          { k: "critical", l: "حرجة", c: items.filter(i => i.severity === "critical").length },
          { k: "high", l: "عالية", c: items.filter(i => i.severity === "high").length },
        ] as const).map((t) => (
          <button key={t.k} onClick={() => setFilter(t.k as typeof filter)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 ${
              filter === t.k ? "bg-destructive text-destructive-foreground" : "bg-muted/30 hover:bg-muted"
            }`}>
            {t.l}
            <span className="px-1.5 py-0.5 rounded bg-background/30 text-xs">{t.c}</span>
          </button>
        ))}
      </div>

      {/* Cases list */}
      <div className="space-y-3">
        {filtered.map((c, i) => {
          const color = sevColors[c.severity as keyof typeof sevColors];
          return (
            <motion.div key={c.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className={`glass rounded-2xl p-5 border-r-4 border-${color}`}>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-${color}/20 flex items-center justify-center shrink-0`}>
                  <AlertTriangle className={`w-6 h-6 text-${color}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-muted-foreground">{c.id}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold bg-${color}/20 text-${color}`}>
                      {sevLabels[c.severity as keyof typeof sevLabels]}
                    </span>
                    <span className="px-2 py-0.5 rounded text-xs bg-electric/10 text-electric font-bold">
                      ثقة {c.confidence}%
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg">{c.type}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    <span className="font-bold text-foreground">{c.user}</span> · {c.nid} ·{" "}
                    <MapPin className="inline w-3 h-3" /> {c.city}
                  </p>
                  <p className="text-xs mt-2 p-2 rounded-lg bg-muted/30 border-r-2 border-border">
                    📋 <span className="text-muted-foreground">{c.evidence}</span>
                  </p>
                </div>

                <div className="flex gap-2 md:flex-col">
                  <button title="عرض التفاصيل" className="p-2.5 rounded-xl bg-muted/40 hover:bg-muted">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button onClick={() => resolve(c.id, "confirm")}
                    title="تأكيد المخالفة"
                    className="p-2.5 rounded-xl bg-destructive/20 hover:bg-destructive text-destructive hover:text-destructive-foreground transition">
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => resolve(c.id, "dismiss")}
                    title="إنذار خطأ"
                    className="p-2.5 rounded-xl bg-accent/20 hover:bg-accent text-accent hover:text-accent-foreground transition">
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
        {filtered.length === 0 && (
          <div className="glass rounded-2xl p-10 text-center text-muted-foreground">
            🎉 لا توجد حالات في هذا التصنيف
          </div>
        )}
      </div>

      {/* Pattern detection summary */}
      <div className="glass rounded-3xl p-6">
        <h3 className="font-display font-bold text-xl mb-4">🔍 أنماط متكررة</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { p: "تصنيف تجاري كسكني", c: 84, t: "العاشر، العبور", color: "destructive" },
            { p: "وثائق طبية مزورة", c: 47, t: "القاهرة، الجيزة", color: "warning" },
            { p: "عدادات معطّلة", c: 121, t: "محافظات الصعيد", color: "warning" },
          ].map((p, i) => (
            <div key={i} className={`p-4 rounded-2xl border bg-${p.color}/10 border-${p.color}/30`}>
              <p className="text-xs text-muted-foreground">نمط شائع</p>
              <h4 className={`font-display font-bold mt-1 text-${p.color}`}>{p.p}</h4>
              <p className="text-3xl font-display font-black mt-2">{p.c} <span className="text-sm text-muted-foreground">حالة</span></p>
              <p className="text-xs text-muted-foreground mt-1">📍 {p.t}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
