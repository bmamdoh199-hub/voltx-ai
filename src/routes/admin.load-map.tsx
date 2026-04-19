import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Map } from "lucide-react";
import { cityLoad } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/load-map")({
  component: LoadMapPage,
});

function LoadMapPage() {
  const colorFor = (s: string) =>
    s === "high" ? "var(--color-destructive)" : s === "medium" ? "var(--color-warning)" : "var(--color-accent)";

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <Map className="w-9 h-9 text-electric" /> خريطة الأحمال اللحظية
        </h1>
        <p className="text-muted-foreground mt-1">مراقبة استهلاك المدن والمناطق آنيًا</p>
      </div>

      {/* Map representation */}
      <div className="glass rounded-3xl p-6">
        <div className="relative aspect-[16/9] rounded-2xl bg-gradient-hero overflow-hidden">
          {/* Stylized Egypt-ish map dots */}
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 800 450">
            <path d="M200 50 L600 50 L650 200 L580 400 L250 420 L150 250 Z" fill="none" stroke="white" strokeWidth="2" />
          </svg>

          {cityLoad.map((c, i) => {
            const positions = [
              { top: "30%", left: "55%" }, // Cairo
              { top: "32%", left: "52%" }, // Giza
              { top: "20%", left: "48%" }, // Alex
              { top: "25%", left: "62%" }, // Mansoura
              { top: "70%", left: "55%" }, // Asyut
              { top: "85%", left: "60%" }, // Aswan
              { top: "18%", left: "60%" }, // Port Said
              { top: "26%", left: "55%" }, // Tanta
            ];
            const p = positions[i];
            const size = 30 + c.load / 2;
            return (
              <motion.div key={c.city}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                style={{ top: p.top, left: p.left }}>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  className="rounded-full"
                  style={{
                    width: size, height: size,
                    background: colorFor(c.status),
                    boxShadow: `0 0 30px ${colorFor(c.status)}`,
                  }}
                />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 rounded glass text-xs whitespace-nowrap font-bold opacity-0 group-hover:opacity-100 transition">
                  {c.city}: {c.load}%
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4 mt-4 text-sm">
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-destructive" /> ضغط عالي (أعلى من 80%)</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-warning" /> متوسط (50-80%)</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-accent" /> طبيعي (أقل من 50%)</span>
        </div>
      </div>

      {/* Cities table */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-xl mb-4">تفاصيل المدن</h2>
        <div className="space-y-2">
          {[...cityLoad].sort((a, b) => b.load - a.load).map((c, i) => (
            <motion.div key={c.city} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/40">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center font-black"
                style={{ background: `${colorFor(c.status)}33`, color: colorFor(c.status) }}>
                {i + 1}
              </div>
              <div className="flex-1">
                <p className="font-bold">{c.city}</p>
                <div className="h-2 rounded-full bg-muted mt-2 overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${c.load}%` }}
                    transition={{ delay: i * 0.04 + 0.2, duration: 0.6 }}
                    className="h-full" style={{ background: colorFor(c.status) }} />
                </div>
              </div>
              <div className="text-left">
                <div className="font-display font-black text-2xl">{c.load}%</div>
                <div className="text-xs text-muted-foreground">من السعة</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
