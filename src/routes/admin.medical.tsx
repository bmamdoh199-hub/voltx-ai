import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FileCheck, Check, X, Eye } from "lucide-react";
import { useState } from "react";
import { medicalRequests } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/medical")({
  component: AdminMedicalPage,
});

function AdminMedicalPage() {
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [items, setItems] = useState(medicalRequests);

  const filtered = filter === "all" ? items : items.filter((i) => i.status === filter);

  const setStatus = (id: string, status: string) =>
    setItems(items.map((i) => (i.id === id ? { ...i, status } : i)));

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-black flex items-center gap-3">
          <FileCheck className="w-9 h-9 text-electric" /> مراجعة الاستثناءات الطبية
        </h1>
        <p className="text-muted-foreground mt-1">مراجعة + تحقق + كشف التلاعب</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { k: "all", l: "الكل", c: items.length, color: "primary" },
          { k: "pending", l: "قيد المراجعة", c: items.filter(i => i.status === "pending").length, color: "warning" },
          { k: "approved", l: "موافق", c: items.filter(i => i.status === "approved").length, color: "accent" },
          { k: "rejected", l: "مرفوض", c: items.filter(i => i.status === "rejected").length, color: "destructive" },
        ].map((b) => (
          <button key={b.k} onClick={() => setFilter(b.k as typeof filter)}
            className={`glass rounded-2xl p-4 text-right transition ${
              filter === b.k ? "ring-2 ring-electric shadow-glow-green" : "hover:bg-card"
            }`}>
            <p className="text-xs text-muted-foreground">{b.l}</p>
            <p className={`text-3xl font-display font-black mt-1 text-${b.color}`}>{b.c}</p>
          </button>
        ))}
      </div>

      <div className="glass rounded-3xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/30 text-sm">
            <tr>
              <th className="text-right p-4 font-bold">رقم الطلب</th>
              <th className="text-right p-4 font-bold">المستخدم</th>
              <th className="text-right p-4 font-bold">الجهاز</th>
              <th className="text-right p-4 font-bold">التاريخ</th>
              <th className="text-right p-4 font-bold">الحالة</th>
              <th className="text-right p-4 font-bold">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                className="border-t border-border hover:bg-muted/20">
                <td className="p-4 font-mono text-sm">{r.id}</td>
                <td className="p-4 font-bold">{r.name}</td>
                <td className="p-4 text-sm text-muted-foreground">{r.device}</td>
                <td className="p-4 text-sm text-muted-foreground">{r.date}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    r.status === "approved" ? "bg-accent/20 text-accent" :
                    r.status === "rejected" ? "bg-destructive/20 text-destructive" :
                    "bg-warning/20 text-warning"
                  }`}>
                    {r.status === "approved" ? "موافق" : r.status === "rejected" ? "مرفوض" : "قيد المراجعة"}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg hover:bg-muted transition" title="عرض">
                      <Eye className="w-4 h-4" />
                    </button>
                    {r.status === "pending" && (
                      <>
                        <button onClick={() => setStatus(r.id, "approved")}
                          className="p-2 rounded-lg bg-accent/20 hover:bg-accent text-accent hover:text-accent-foreground transition" title="موافقة">
                          <Check className="w-4 h-4" />
                        </button>
                        <button onClick={() => setStatus(r.id, "rejected")}
                          className="p-2 rounded-lg bg-destructive/20 hover:bg-destructive text-destructive hover:text-destructive-foreground transition" title="رفض">
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
