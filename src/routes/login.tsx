import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Zap, User, Lock, ArrowLeft, UserPlus, LogIn, IdCard, Gauge } from "lucide-react";
import { useState } from "react";
import { login, signup } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "تسجيل الدخول — WattWise" },
      { name: "description", content: "ادخل لحسابك في WattWise وابدأ رحلة التوفير الذكي." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [meterHolder, setMeterHolder] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      if (!name.trim()) return setError("اكتب اسمك الكامل");
      if (username.trim().length < 3) return setError("اسم المستخدم لازم 3 حروف على الأقل");
      if (password.length < 6) return setError("كلمة المرور لازم 6 حروف على الأقل");
      if (password !== confirm) return setError("كلمتا المرور غير متطابقتين");
      if (!/^\d{14}$/.test(nationalId.trim())) return setError("الرقم القومي لازم 14 رقم");
      if (!meterHolder.trim()) return setError("اكتب اسم صاحب العداد");
      const res = signup(
        name.trim(),
        username.trim(),
        password,
        nationalId.trim(),
        meterHolder.trim(),
      );
      if (!res.session) return setError(res.error ?? "فشل إنشاء الحساب");
      if (res.session.role === "admin") return nav({ to: "/admin" });
      return nav({ to: "/onboarding" });
    }

    const s = login(username.trim(), password);
    if (!s) return setError("بيانات غير صحيحة");
    if (s.role === "admin") return nav({ to: "/admin" });
    if (!s.profile?.completed) return nav({ to: "/onboarding" });
    nav({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-hero">
      <Link to="/" className="absolute top-6 right-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition">
        <ArrowLeft className="w-4 h-4" />
        الرئيسية
      </Link>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass rounded-3xl p-8 shadow-elegant">
        <div className="text-center mb-6">
          <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex w-16 h-16 rounded-2xl bg-gradient-electric items-center justify-center shadow-glow mb-4">
            <Zap className="w-9 h-9 text-primary-foreground" />
          </motion.div>
          <h1 className="text-3xl font-display font-black">
            {mode === "login" ? "أهلاً بعودتك" : "أنشئ حسابك"}
          </h1>
          <p className="text-muted-foreground mt-2">
            {mode === "login" ? "سجّل دخولك واستكمل رحلة التوفير" : "ابدأ رحلتك مع WattWise اليوم"}
          </p>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-muted/30 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => { setMode("login"); setError(""); }}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition ${
              mode === "login" ? "bg-gradient-electric text-primary-foreground shadow-glow" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <LogIn className="w-4 h-4" />
            دخول
          </button>
          <button
            type="button"
            onClick={() => { setMode("signup"); setError(""); }}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition ${
              mode === "signup" ? "bg-gradient-electric text-primary-foreground shadow-glow" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <UserPlus className="w-4 h-4" />
            حساب جديد
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="text-sm font-bold mb-2 block">الاسم بالكامل</label>
              <div className="relative">
                <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-input border border-border rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition"
                  placeholder="مثال: أحمد محمد"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-bold mb-2 block">اسم المستخدم</label>
            <div className="relative">
              <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-input border border-border rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition"
                placeholder="اكتب اسم المستخدم"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-bold mb-2 block">كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-input border border-border rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {mode === "signup" && (
            <div>
              <label className="text-sm font-bold mb-2 block">تأكيد كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full bg-input border border-border rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
          )}

          {mode === "signup" && (
            <div>
              <label className="text-sm font-bold mb-2 block">الرقم القومي (14 رقم)</label>
              <div className="relative">
                <IdCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  inputMode="numeric"
                  maxLength={14}
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value.replace(/\D/g, ""))}
                  className="w-full bg-input border border-border rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition tracking-widest"
                  placeholder="••••••••••••••"
                  required
                />
              </div>
            </div>
          )}

          {mode === "signup" && (
            <div>
              <label className="text-sm font-bold mb-2 block">العداد باسم مين؟</label>
              <div className="relative">
                <Gauge className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  value={meterHolder}
                  onChange={(e) => setMeterHolder(e.target.value)}
                  className="w-full bg-input border border-border rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition"
                  placeholder="اسم صاحب العداد بالكامل"
                  required
                />
              </div>
            </div>
          )}

          {error && <p className="text-destructive text-sm">{error}</p>}

          <button type="submit"
            className="w-full py-3 rounded-xl bg-gradient-electric text-primary-foreground font-display font-black shadow-glow hover:scale-[1.02] transition">
            {mode === "login" ? "دخول" : "إنشاء الحساب"}
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          {mode === "login" ? "ماعندكش حساب؟ " : "عندك حساب بالفعل؟ "}
          <button
            type="button"
            onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}
            className="text-electric font-bold hover:underline"
          >
            {mode === "login" ? "أنشئ حساب جديد" : "سجّل دخولك"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
