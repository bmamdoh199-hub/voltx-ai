import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Zap, TrendingDown, Brain, Trophy, Leaf, ShieldCheck, ArrowLeft, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WattWise — منصة ذكية لترشيد استهلاك الكهرباء" },
      { name: "description", content: "حوّل فاتورة الكهرباء من عبء إلى لعبة ذكية. توقعات بالذكاء الاصطناعي، مكافآت، ومقارنة مع الجيران." },
      { property: "og:title", content: "WattWise — طاقتك. ذكاؤك." },
      { property: "og:description", content: "منصة SaaS ذكية لإدارة وترشيد استهلاك الكهرباء للأفراد والمنشآت." },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Zap, title: "عداد لحظي ذكي", desc: "تتبع استهلاكك ثانية بثانية مع مؤشر بصري ذكي" },
  { icon: Brain, title: "ذكاء اصطناعي", desc: "توقع فاتورتك قبل نهاية الشهر واحصل على نصائح فورية" },
  { icon: Trophy, title: "نظام مكافآت", desc: "كل كيلوواط توفره يتحول لنقاط وخصومات حقيقية" },
  { icon: TrendingDown, title: "كشف التسريب", desc: "تنبيه فوري عند أي استهلاك غير طبيعي" },
  { icon: Leaf, title: "أثرك البيئي", desc: "شاهد كم CO₂ وفّرت وكم شجرة تعادل" },
  { icon: ShieldCheck, title: "استثناءات طبية", desc: "حماية للحالات الطبية الخاصة بدون عقوبات" },
];

function Landing() {
  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Nav */}
      <nav className="container mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}
            className="w-11 h-11 rounded-xl bg-gradient-electric flex items-center justify-center shadow-glow">
            <Zap className="w-6 h-6 text-primary-foreground" />
          </motion.div>
          <span className="font-display font-black text-xl">WattWise</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-5 py-2.5 rounded-xl glass hover:bg-card transition font-bold text-sm">
            تسجيل الدخول
          </Link>
          <Link to="/login" className="hidden sm:inline-flex px-5 py-2.5 rounded-xl bg-gradient-electric text-primary-foreground font-bold text-sm shadow-glow hover:scale-105 transition">
            ابدأ مجاناً
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-6 pt-16 pb-24 text-center relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm">مدعوم بالذكاء الاصطناعي · جاهز للوزارة والشركات</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-display font-black mb-6 leading-tight">
          كهربا أذكى.<br />
          <span className="text-gradient-electric animate-electric">فاتورة أقل.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          منصة WattWise تحوّل ترشيد الكهرباء إلى لعبة ممتعة — مع ذكاء اصطناعي يتنبأ بفاتورتك،
          مكافآت حقيقية، ومقارنة تنافسية مع جيرانك.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/login" className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-electric text-primary-foreground font-display font-black text-lg shadow-glow hover:scale-105 transition">
            ادخل لوحتك
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition" />
          </Link>
          <Link to="/login" className="px-8 py-4 rounded-xl glass font-bold hover:bg-card transition">
            دخول الإدارة
          </Link>
        </motion.div>

        {/* Floating stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-4xl mx-auto">
          {[
            { v: "32%", l: "متوسط التوفير" },
            { v: "1.2M", l: "كيلوواط موفرة" },
            { v: "850k", l: "kg CO₂" },
            { v: "98%", l: "رضا المستخدمين" },
          ].map((s, i) => (
            <div key={i} className="glass rounded-2xl p-5">
              <div className="text-3xl font-display font-black text-gradient-electric">{s.v}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-display font-black mb-4">كل اللي محتاجه في مكان واحد</h2>
          <p className="text-muted-foreground text-lg">منظومة متكاملة من الذكاء، المكافآت، والتحكم</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 group hover:shadow-glow transition-all">
                <div className="w-14 h-14 rounded-xl bg-gradient-electric flex items-center justify-center mb-4 shadow-glow group-hover:scale-110 transition">
                  <Icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-20">
        <div className="glass rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-electric opacity-10" />
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-display font-black mb-4">
              جاهز توفّر <span className="text-gradient-electric">30%+</span> من فاتورتك؟
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              انضم لآلاف الأسر اللي بدأت رحلتها مع WattWise
            </p>
            <Link to="/login" className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-gradient-electric text-primary-foreground font-display font-black text-lg shadow-glow hover:scale-105 transition">
              ابدأ الآن مجاناً
              <Zap className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="container mx-auto px-6 py-10 text-center text-muted-foreground text-sm border-t border-border">
        © 2025 WattWise — طاقتك. ذكاؤك.
      </footer>
    </div>
  );
}
