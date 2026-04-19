// Mock data generators for the demo
export const hourlyUsage = Array.from({ length: 24 }, (_, h) => ({
  hour: `${h}:00`,
  kwh: +(0.4 + Math.sin((h - 6) / 3) * 0.6 + Math.random() * 0.3).toFixed(2),
  price: h >= 18 && h <= 22 ? 1.55 : h >= 0 && h <= 5 ? 0.45 : 0.95,
}));

export const monthlyUsage = [
  { month: "يناير", kwh: 320, target: 350 },
  { month: "فبراير", kwh: 280, target: 350 },
  { month: "مارس", kwh: 310, target: 350 },
  { month: "أبريل", kwh: 295, target: 350 },
  { month: "مايو", kwh: 380, target: 350 },
  { month: "يونيو", kwh: 420, target: 350 },
  { month: "يوليو", kwh: 460, target: 400 },
  { month: "أغسطس", kwh: 390, target: 400 },
];

export const appliances = [
  { name: "تكييف الصالة", kwh: 145, percent: 38, icon: "❄️" },
  { name: "ثلاجة", kwh: 78, percent: 20, icon: "🧊" },
  { name: "سخان", kwh: 54, percent: 14, icon: "🚿" },
  { name: "إضاءة", kwh: 42, percent: 11, icon: "💡" },
  { name: "غسالة", kwh: 35, percent: 9, icon: "🌀" },
  { name: "أخرى", kwh: 30, percent: 8, icon: "🔌" },
];

export const achievements = [
  { id: 1, title: "الموفر المبتدئ", desc: "وفّرت 10% لأول مرة", icon: "🌱", earned: true },
  { id: 2, title: "محارب الذروة", desc: "تجنبت ساعات الذروة 7 أيام", icon: "⚔️", earned: true },
  { id: 3, title: "بطل البيئة", desc: "وفّرت 50kg CO₂", icon: "🌍", earned: true },
  { id: 4, title: "خبير التوفير", desc: "وفّر 30% شهرياً", icon: "👑", earned: false },
  { id: 5, title: "أسطورة الطاقة", desc: "أعلى 1% في منطقتك", icon: "⚡", earned: false },
  { id: 6, title: "صديق الشمس", desc: "ثبّت ألواح شمسية", icon: "☀️", earned: false },
];

export const leaderboard = [
  { rank: 1, name: "أحمد م.", saving: 42, points: 2840 },
  { rank: 2, name: "سارة ع.", saving: 38, points: 2510 },
  { rank: 3, name: "محمد ك.", saving: 35, points: 2380 },
  { rank: 4, name: "أنت", saving: 28, points: 1920, you: true },
  { rank: 5, name: "نورا ح.", saving: 26, points: 1840 },
  { rank: 6, name: "خالد ر.", saving: 22, points: 1620 },
];

export const cityLoad = [
  { city: "القاهرة", load: 92, status: "high" },
  { city: "الجيزة", load: 85, status: "high" },
  { city: "الإسكندرية", load: 71, status: "medium" },
  { city: "المنصورة", load: 64, status: "medium" },
  { city: "أسيوط", load: 48, status: "low" },
  { city: "أسوان", load: 56, status: "medium" },
  { city: "بورسعيد", load: 41, status: "low" },
  { city: "طنطا", load: 67, status: "medium" },
];

export const medicalRequests = [
  { id: "REQ-2041", name: "محمد عبدالله", device: "جهاز غسيل كلوي", status: "pending", date: "2025-04-15" },
  { id: "REQ-2042", name: "فاطمة السيد", device: "جهاز تنفس صناعي", status: "pending", date: "2025-04-16" },
  { id: "REQ-2043", name: "أحمد خالد", device: "جهاز أكسجين", status: "approved", date: "2025-04-12" },
  { id: "REQ-2044", name: "نورا يوسف", device: "ثلاجة أنسولين", status: "rejected", date: "2025-04-10" },
];

export const marketplace = [
  { name: "ثلاجة Inverter توفير 40%", price: 18500, save: 980, payback: 18, img: "🧊" },
  { name: "تكييف Inverter 1.5 حصان", price: 14200, save: 1450, payback: 10, img: "❄️" },
  { name: "سخان شمسي 200 لتر", price: 9500, save: 720, payback: 13, img: "☀️" },
  { name: "لمبات LED حزمة 10", price: 450, save: 180, payback: 3, img: "💡" },
];
