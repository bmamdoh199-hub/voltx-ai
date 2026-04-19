import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CreditCard, Download, CheckCircle2, Clock } from "lucide-react";

export const Route = createFileRoute("/dashboard/billing")({
  component: BillingPage,
});

const bills = [
  { id: "INV-2025-04", month: "أبريل 2025", amount: 412, status: "current", due: "2025-05-10" },
  { id: "INV-2025-03", month: "مارس 2025", amount: 380, status: "paid", paid: "2025-04-08", method: "Instapay" },
  { id: "INV-2025-02", month: "فبراير 2025", amount: 425, status: "paid", paid: "2025-03-07", method: "Fawry" },
  { id: "INV-2025-01", month: "يناير 2025", amount: 510, status: "paid", paid: "2025-02-09", method: "كاش" },
  { id: "INV-2024-12", month: "ديسمبر 2024", amount: 480, status: "paid", paid: "2025-01-10", method: "Instapay" },
];

function BillingPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black">الفواتير والدفع 💳</h1>
        <p className="text-muted-foreground mt-1">سجل كامل بكل فواتيرك وطرق الدفع</p>
      </div>

      {/* Current bill */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl p-8 bg-gradient-electric text-primary-foreground shadow-glow relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/20 rounded-full blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-sm opacity-80">فاتورة الشهر الحالي</p>
            <div className="text-6xl font-display font-black mt-1">412 ج.م</div>
            <p className="text-sm opacity-80 mt-2">📅 موعد الاستحقاق: 10 مايو 2025</p>
          </div>
          <button className="px-8 py-4 rounded-xl bg-background text-foreground font-display font-black hover:scale-105 transition shadow-elegant">
            ادفع الآن
          </button>
        </div>
      </motion.div>

      {/* Payment methods */}
      <div>
        <h2 className="font-display font-bold text-xl mb-3">طرق الدفع المتاحة</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { name: "Instapay", icon: "💸", color: "primary" },
            { name: "Fawry", icon: "🏪", color: "warning" },
            { name: "كاش", icon: "💵", color: "accent" },
            { name: "تحصيل منزلي", icon: "🏠", color: "electric" },
          ].map((m, i) => (
            <motion.button key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 text-center hover:shadow-glow transition">
              <div className="text-4xl mb-2">{m.icon}</div>
              <p className="font-bold">{m.name}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* History */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-xl mb-4">السجل الكامل</h2>
        <div className="space-y-2">
          {bills.map((b, i) => (
            <motion.div key={b.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted/40 transition">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                b.status === "paid" ? "bg-accent/20 text-accent" : "bg-warning/20 text-warning"
              }`}>
                {b.status === "paid" ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold">{b.month}</p>
                <p className="text-xs text-muted-foreground">
                  {b.id} {b.method && `· ${b.method}`}
                </p>
              </div>
              <div className="text-left">
                <p className="font-display font-black text-lg">{b.amount} ج</p>
                <p className="text-xs text-muted-foreground">
                  {b.status === "paid" ? `دُفعت ${b.paid}` : `استحقاق ${b.due}`}
                </p>
              </div>
              <button className="p-2 rounded-lg hover:bg-muted transition" title="تحميل PDF">
                <Download className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <CreditCard className="hidden" />
    </div>
  );
}
