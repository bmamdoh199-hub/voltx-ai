import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Home, Building2, Store, Factory, Briefcase, Package, Users, Ruler, Sparkles } from "lucide-react";
import { useState } from "react";
import { getSession, updateProfile, computeIdealKwh, type PropertyType } from "@/lib/auth";

export const Route = createFileRoute("/onboarding")({
  beforeLoad: () => {
    if (typeof window !== "undefined") {
      const s = getSession();
      if (!s) throw redirect({ to: "/login" });
      if (s.role === "admin") throw redirect({ to: "/admin" });
      if (s.profile?.completed) throw redirect({ to: "/dashboard" });
    }
  },
  head: () => ({
    meta: [{ title: "إكمال البيانات — WattWise" }],
  }),
  component: OnboardingPage,
});

const propertyOptions: { value: PropertyType; label: string; icon: typeof Home }[] = [
  { value: "apartment", label: "شقة", icon: Home },
  { value: "villa", label: "فيلا", icon: Building2 },
  { value: "shop", label: "محل", icon: Store },
  { value: "office", label: "مكتب/شركة", icon: Briefcase },
  { value: "factory", label: "مصنع", icon: Factory },
  { value: "other", label: "أخرى", icon: Package },
];

function OnboardingPage() {
  const nav = useNavigate();
  const session = getSession();
  const [propertyType, setPropertyType] = useState<PropertyType>("apartment");
  const [area, setArea] = useState<number | "">("");
  const [occupants, setOccupants] = useState<number | "">("");
  const [region, setRegion] = useState("");
  const [error, setError] = useState("");

  const preview =
    typeof area === "number" && typeof occupants === "number" && area > 0 && occupants > 0
      ? computeIdealKwh({ propertyType, area, occupants })
      : null;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (typeof area !== "number" || area < 10) return setError("اكتب مساحة العقار بالمتر");
    if (typeof occupants !== "number" || occupants < 1)
      return setError("اكتب عدد الأشخاص اللي بيستخدموا العقار");
    updateProfile({ propertyType, area, occupants, region });
    nav({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-hero flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl glass rounded-3xl p-8 shadow-elegant"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric/10 text-electric text-sm font-bold mb-3">
            <Sparkles className="w-4 h-4" /> الخطوة 2 من 2
          </div>
          <h1 className="text-3xl font-display font-black">
            أهلاً <span suppressHydrationWarning>{session?.name}</span> 👋
          </h1>
          <p className="text-muted-foreground mt-2">
            احنا محتاجين بيانات بسيطة عن عقارك عشان نحسبلك «الاستهلاك المثالي العادل»
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          {/* Property type */}
          <div>
            <label className="text-sm font-bold mb-3 block">نوع العقار</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {propertyOptions.map((opt) => {
                const Icon = opt.icon;
                const active = propertyType === opt.value;
                return (
                  <button
                    type="button"
                    key={opt.value}
                    onClick={() => setPropertyType(opt.value)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition ${
                      active
                        ? "border-electric bg-electric/10 shadow-glow"
                        : "border-border hover:border-electric/50"
                    }`}
                  >
                    <Icon className={`w-7 h-7 ${active ? "text-electric" : "text-muted-foreground"}`} />
                    <span className="font-bold text-sm">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-bold mb-2 block">المساحة (متر مربع)</label>
              <div className="relative">
                <Ruler className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="number"
                  min={10}
                  value={area}
                  onChange={(e) => setArea(e.target.value === "" ? "" : Number(e.target.value))}
                  className="w-full bg-input border border-border rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="مثال: 120"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-bold mb-2 block">عدد الأشخاص</label>
              <div className="relative">
                <Users className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="number"
                  min={1}
                  value={occupants}
                  onChange={(e) =>
                    setOccupants(e.target.value === "" ? "" : Number(e.target.value))
                  }
                  className="w-full bg-input border border-border rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="مثال: 4"
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-bold mb-2 block">المنطقة (اختياري)</label>
            <input
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full bg-input border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="مثال: مدينة نصر، القاهرة"
            />
          </div>

          {/* Live preview */}
          {preview !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-5 rounded-2xl bg-gradient-electric text-primary-foreground shadow-glow"
            >
              <p className="text-sm opacity-90">استهلاكك المثالي العادل المتوقع</p>
              <p className="text-4xl font-display font-black mt-1">
                {preview} <span className="text-lg font-normal opacity-90">kWh / شهر</span>
              </p>
              <p className="text-xs opacity-80 mt-2">
                محسوب على أساس نوع العقار، المساحة، وعدد الأشخاص
              </p>
            </motion.div>
          )}

          {error && <p className="text-destructive text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-electric text-primary-foreground font-display font-black shadow-glow hover:scale-[1.02] transition"
          >
            ابدأ الرحلة 🚀
          </button>
        </form>
      </motion.div>
    </div>
  );
}
