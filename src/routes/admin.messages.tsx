import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Megaphone, Send } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/messages")({
  component: MessagesPage,
});

function MessagesPage() {
  const [audience, setAudience] = useState("all");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const send = () => {
    if (!msg.trim()) return;
    setSent(true);
    setMsg("");
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <Megaphone className="w-9 h-9 text-electric" /> مركز الرسائل والتحفيز
        </h1>
        <p className="text-muted-foreground mt-1">إرسال تنبيهات جماعية ورسائل مخصصة حسب السلوك</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Compose */}
        <div className="glass rounded-3xl p-6 space-y-4">
          <h2 className="font-display font-bold text-xl">رسالة جديدة</h2>

          <div>
            <label className="text-sm font-bold mb-2 block">الجمهور المستهدف</label>
            <select value={audience} onChange={(e) => setAudience(e.target.value)}
              className="w-full bg-input border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric">
              <option value="all">جميع المستخدمين (2.4M)</option>
              <option value="high">المهدرون فقط (180k)</option>
              <option value="region">منطقة محددة</option>
              <option value="medical">حالات طبية</option>
              <option value="savers">الموفرون - تهنئة</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-bold mb-2 block">نص الرسالة</label>
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              rows={5}
              placeholder="اكتب رسالتك هنا..."
              className="w-full bg-input border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric resize-none"
            />
          </div>

          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg glass text-sm hover:bg-card transition">📱 SMS</button>
            <button className="px-4 py-2 rounded-lg glass text-sm hover:bg-card transition">🔔 Push</button>
            <button className="px-4 py-2 rounded-lg glass text-sm hover:bg-card transition">📧 Email</button>
          </div>

          <button onClick={send}
            className="w-full py-3 rounded-xl bg-electric text-electric-foreground font-display font-black hover:scale-[1.02] transition flex items-center justify-center gap-2">
            <Send className="w-5 h-5" />
            إرسال الآن
          </button>

          {sent && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-accent/20 text-accent text-center font-bold">
              ✓ تم إرسال الرسالة بنجاح
            </motion.div>
          )}
        </div>

        {/* Templates */}
        <div className="glass rounded-3xl p-6">
          <h2 className="font-display font-bold text-xl mb-4">قوالب جاهزة</h2>
          <div className="space-y-3">
            {[
              { title: "تحذير ذروة", body: "ساعة الذروة قربت 🔥. حاول تأجل الأجهزة الكبيرة لتوفير 60% من تكلفتها." },
              { title: "تهنئة الموفرين", body: "ألف مبروك! وصلت لمستوى خبير توفير 🏆. مكافأتك بانتظارك في المحفظة." },
              { title: "تنبيه فاتورة", body: "متبقي 3 أيام على استحقاق الفاتورة. ادفع الآن لتجنب الغرامات." },
              { title: "حملة بيئية", body: "كل كيلوواط توفره = خطوة لمصر أنظف 🌍. أنت بطل البيئة." },
            ].map((t, i) => (
              <button key={i} onClick={() => setMsg(t.body)}
                className="w-full text-right p-4 rounded-xl glass hover:bg-card transition">
                <p className="font-bold mb-1">{t.title}</p>
                <p className="text-sm text-muted-foreground line-clamp-2">{t.body}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent campaigns */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold text-xl mb-4">آخر الحملات</h2>
        <div className="space-y-2">
          {[
            { title: "تحذير ذروة الجيزة", reach: "850k", date: "اليوم 6:30م", rate: "78%" },
            { title: "حملة الأجهزة الموفرة", reach: "2.1M", date: "أمس", rate: "62%" },
            { title: "تذكير دفع فواتير مارس", reach: "340k", date: "منذ 3 أيام", rate: "91%" },
          ].map((c, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/40">
              <div className="flex-1">
                <p className="font-bold">{c.title}</p>
                <p className="text-xs text-muted-foreground">وصلت لـ {c.reach} · {c.date}</p>
              </div>
              <div className="text-left">
                <div className="text-2xl font-display font-black text-accent">{c.rate}</div>
                <div className="text-xs text-muted-foreground">معدل الفتح</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
