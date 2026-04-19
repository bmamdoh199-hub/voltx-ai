import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Stethoscope, Upload, ShieldCheck, FileText } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/medical")({
  component: MedicalPage,
});

function MedicalPage() {
  const [submitted, setSubmitted] = useState(false);
  const [device, setDevice] = useState("");
  const [hours, setHours] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <Stethoscope className="w-9 h-9 text-electric" /> الاستثناءات الطبية
        </h1>
        <p className="text-muted-foreground mt-1">سجّل الأجهزة الطبية لضمان استهلاك مستقر بدون عقوبات</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-5 border-r-4 border-electric flex items-start gap-4">
        <ShieldCheck className="w-6 h-6 text-electric flex-shrink-0 mt-1" />
        <div>
          <h4 className="font-bold mb-1">حماية كاملة للحالات الطبية</h4>
          <p className="text-sm text-muted-foreground">
            رفع المستندات يتم مراجعته خلال 48 ساعة. بعد الموافقة، يضاف الاستهلاك الإضافي للأجهزة الطبية تلقائيًا للهدف الشهري.
          </p>
        </div>
      </motion.div>

      <form onSubmit={onSubmit} className="glass rounded-3xl p-6 space-y-5">
        <h2 className="font-display font-bold text-xl">طلب جديد</h2>

        <div>
          <label className="text-sm font-bold mb-2 block">نوع الجهاز الطبي</label>
          <select
            value={device}
            onChange={(e) => setDevice(e.target.value)}
            required
            className="w-full bg-input border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">اختر الجهاز</option>
            <option>جهاز غسيل كلوي</option>
            <option>جهاز تنفس صناعي</option>
            <option>جهاز أكسجين</option>
            <option>ثلاجة أنسولين / أدوية</option>
            <option>جهاز شفط</option>
            <option>أخرى</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-bold mb-2 block">ساعات التشغيل اليومية</label>
          <input
            type="number"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            required
            min={1} max={24}
            placeholder="مثال: 8"
            className="w-full bg-input border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="text-sm font-bold mb-2 block">المستندات المطلوبة</label>
          <div className="border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary transition cursor-pointer">
            <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-2" />
            <p className="font-bold">اضغط أو اسحب الملفات هنا</p>
            <p className="text-xs text-muted-foreground mt-1">تقرير طبي + بطاقة + فاتورة الجهاز (PDF / JPG)</p>
          </div>
        </div>

        <button type="submit"
          className="w-full py-3 rounded-xl bg-gradient-electric text-primary-foreground font-display font-black shadow-glow hover:scale-[1.02] transition">
          إرسال الطلب للمراجعة
        </button>

        {submitted && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-accent/20 border border-accent/30 text-accent text-center font-bold">
            ✓ تم استلام طلبك. ستصلك نتيجة المراجعة خلال 48 ساعة.
          </motion.div>
        )}
      </form>

      {/* My requests */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5" /> طلباتي السابقة
        </h2>
        <div className="space-y-2">
          {[
            { id: "REQ-1981", device: "ثلاجة أنسولين", status: "approved", date: "2024-12-10" },
            { id: "REQ-2105", device: "جهاز أكسجين", status: "pending", date: "2025-04-14" },
          ].map((r, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/40">
              <div className="flex-1">
                <p className="font-bold">{r.device}</p>
                <p className="text-xs text-muted-foreground">{r.id} · {r.date}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                r.status === "approved" ? "bg-accent/20 text-accent" : "bg-warning/20 text-warning"
              }`}>
                {r.status === "approved" ? "موافق" : "قيد المراجعة"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
