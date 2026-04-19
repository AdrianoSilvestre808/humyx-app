import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Biomarker } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

export function BiomarkerCard({ b }: { b: Biomarker }) {
  const pct = rangePct(b);
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
            {b.category}
          </div>
          <div className="mt-1 truncate text-[14px] font-semibold text-[color:var(--text)]">
            {b.name}
          </div>
        </div>
        <Badge tone={b.status}>{statusLabel(b.status)}</Badge>
      </div>

      <div className="mt-5 flex items-baseline gap-2">
        <div className="text-[32px] font-extrabold leading-none tracking-tight">
          {b.value}
        </div>
        <div className="text-[12px] text-[color:var(--text-muted)]">{b.unit}</div>
      </div>

      <div className="mt-5">
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/5">
          <div
            className="absolute left-0 top-0 h-full rounded-full bg-[color:var(--c-mid)]/40"
            style={{
              left: "20%",
              width: "60%",
            }}
          />
          <div
            className={cn(
              "absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2",
              b.status === "good" && "bg-[color:var(--good)] border-[color:var(--bg)]",
              b.status === "warn" && "bg-[color:var(--warn)] border-[color:var(--bg)]",
              b.status === "bad" && "bg-[color:var(--bad)] border-[color:var(--bg)]",
            )}
            style={{ left: `${pct}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-[color:var(--text-muted)]">
          <span>{b.refLow}</span>
          <span className="uppercase tracking-wider">Reference</span>
          <span>{b.refHigh}</span>
        </div>
      </div>
    </Card>
  );
}

function rangePct(b: Biomarker) {
  const pad = (b.refHigh - b.refLow) * 0.25;
  const lo = b.refLow - pad;
  const hi = b.refHigh + pad;
  const p = ((b.value - lo) / (hi - lo)) * 100;
  return Math.max(2, Math.min(98, p));
}

function statusLabel(s: "good" | "warn" | "bad") {
  if (s === "good") return "In range";
  if (s === "warn") return "Borderline";
  return "Out of range";
}
