import { motion } from "framer-motion";

export function CircularGauge({
  value,
  max,
  label,
  unit = "kWh",
}: {
  value: number;
  max: number;
  label: string;
  unit?: string;
}) {
  const pct = Math.min(100, (value / max) * 100);
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  const color = pct < 60 ? "var(--color-accent)" : pct < 85 ? "var(--color-warning)" : "var(--color-destructive)";

  return (
    <div className="relative w-56 h-56 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r={radius} stroke="var(--color-muted)" strokeWidth="14" fill="none" opacity="0.3" />
        <motion.circle
          cx="100"
          cy="100"
          r={radius}
          stroke={color}
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ filter: `drop-shadow(0 0 12px ${color})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="text-5xl font-display font-black"
        >
          {value}
        </motion.span>
        <span className="text-sm text-muted-foreground mt-1">{unit}</span>
        <span className="text-xs text-muted-foreground mt-2">{label}</span>
        <span className="mt-2 text-xs font-bold" style={{ color }}>
          {pct.toFixed(0)}% من الهدف
        </span>
      </div>
    </div>
  );
}
