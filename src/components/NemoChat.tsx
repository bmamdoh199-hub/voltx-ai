import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { getSession } from "@/lib/auth";

type Msg = { role: "nemo" | "user"; text: string };

function nemoReply(input: string, ctx: { name?: string; ideal?: number }): string {
  const t = input.toLowerCase();
  if (/(مرحبا|اهلا|أهلا|hi|hello|سلام)/.test(t))
    return `أهلاً ${ctx.name ?? "صديقي"} 👋 أنا Nemo، مساعدك لترشيد الكهرباء. اسألني أي حاجة!`;
  if (/(مثالي|عادل|استهلاك|كم).*kwh|kwh|كيلو/.test(t) || /استهلاك.*مثالي/.test(t))
    return ctx.ideal
      ? `استهلاكك المثالي العادل هو حوالي ${ctx.ideal} kWh في الشهر بناءً على بياناتك.`
      : "كمل بياناتك الأول من صفحة الإعداد عشان أقدر أحسبلك الاستهلاك المثالي.";
  if (/(تكييف|مكيف|ايرك|ac)/.test(t))
    return "تكييفك بيستهلك أكتر حاجة 🔥. خلي الدرجة 24°C، ونضّف الفلاتر كل شهر، وقفله قبل النوم بساعة. توفير لحد 25%.";
  if (/(سخان|مياه ساخنة)/.test(t))
    return "السخان: شغّله 15 دقيقة قبل الاستحمام بس، واعزله كويس. التوفير ممكن يوصل 30%.";
  if (/(ذروة|peak|غالي)/.test(t))
    return "ساعات الذروة من 6م لـ10م — التعريفة بتزيد. أجّل الغسالة والمكواة لبعد 11م.";
  if (/(فاتورة|حساب|تكلفة)/.test(t))
    return "افتح صفحة الفواتير 💳، فيها تفاصيل آخر فاتورة وتوقع الفاتورة الجاية.";
  if (/(شمس|solar|طاقة متجددة)/.test(t))
    return "ألواح شمسية 3kW ممكن تغطي 60% من استهلاك شقة عادية وتسترد تكلفتها في 4-5 سنين ☀️.";
  if (/(جار|نيبر|neighbor)/.test(t))
    return "في صفحة «الجار الرقمي» تقدر تقارن نفسك بجيرانك بشكل مجهول وتشوف ترتيبك 🏆.";
  if (/(مكافآ|نقاط|reward)/.test(t))
    return "كل ما توفر، تكسب نقاط 🎁 — اصرفها على خصومات في السوق الأخضر.";
  if (/(شكرا|تمام|تسلم)/.test(t)) return "في الخدمة دايماً 💚";
  return "ممكن أساعدك في: حساب استهلاكك المثالي، نصائح ترشيد، شرح الفاتورة، الطاقة الشمسية، أو مقارنة الجيران. اسأل براحتك!";
}

export function NemoChat() {
  const [open, setOpen] = useState(false);
  const session = getSession();
  const ideal = session?.profile?.idealKwh;
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "nemo",
      text: `أهلاً ${session?.name ?? ""} 👋 أنا Nemo. اسألني عن استهلاكك، فاتورتك، أو أي نصيحة لترشيد الكهرباء.`,
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;
    const userMsg: Msg = { role: "user", text };
    const reply: Msg = {
      role: "nemo",
      text: nemoReply(text, { name: session?.name, ideal }),
    };
    setMsgs((m) => [...m, userMsg, reply]);
    setInput("");
  };

  const suggestions = ["استهلاكي المثالي؟", "نصايح للتكييف", "ساعات الذروة؟", "الطاقة الشمسية"];

  return (
    <>
      {/* Floating button — يرتفع فوق الـ bottom nav على الموبايل */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 lg:bottom-6 left-4 lg:left-6 z-40 w-14 h-14 rounded-full bg-gradient-electric shadow-glow flex items-center justify-center text-primary-foreground"
        aria-label="افتح Nemo"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-44 lg:bottom-24 left-4 lg:left-6 right-4 lg:right-auto z-40 lg:w-[380px] h-[min(520px,calc(100vh-14rem))] glass rounded-3xl shadow-elegant border border-border flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-electric text-primary-foreground flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-display font-black">Nemo</p>
                <p className="text-xs opacity-90">مساعدك الذكي لترشيد الكهرباء</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {msgs.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                      m.role === "user"
                        ? "bg-muted text-foreground rounded-bl-sm"
                        : "bg-gradient-electric text-primary-foreground rounded-br-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            <div className="px-3 pb-2 flex gap-2 flex-wrap">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setMsgs((m) => [
                      ...m,
                      { role: "user", text: s },
                      { role: "nemo", text: nemoReply(s, { name: session?.name, ideal }) },
                    ]);
                  }}
                  className="text-xs px-3 py-1 rounded-full bg-muted hover:bg-muted/70 transition"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={send} className="p-3 border-t border-border flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="اكتب سؤالك..."
                className="flex-1 bg-input border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-xl bg-gradient-electric text-primary-foreground flex items-center justify-center shadow-glow"
                aria-label="إرسال"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
