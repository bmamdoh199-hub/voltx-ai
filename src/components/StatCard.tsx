import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

export function StatCard({
  icon: Icon,
  label,
  value,
  unit,
  trend,
  color = "primary",
  delay = 0,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  unit?: string;
  trend?: string;
  color?: "primary" | "accent" | "electric" | "warning" | "destructive";
  delay?: number;
}) {
  const colorMap = {
    primary: "text-primary bg-primary/10 border-primary/30",
    accent: "text-accent bg-accent/10 border-accent/30",
    electric: "text-electric bg-electric/10 border-electric/30",
    warning: "text-warning bg-warning/10 border-warning/30",
    destructive: "text-destructive bg-destructive/10 border-destructive/30",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass rounded-2xl p-5 relative overflow-hidden group"
    >
      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-3 ${colorMap[color]}`}>
        <Icon className="w-6 h-6" />
      </div>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-3xl font-display font-black">{value}</h3>
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
      {trend && <p className="text-xs text-accent mt-2">{trend}</p>}
    </motion.div>
  );
}
