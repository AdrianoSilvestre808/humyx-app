import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

type Tone = "good" | "warn" | "bad" | "neutral";

const toneCls: Record<Tone, string> = {
  good: "bg-[color:var(--good)]/15 text-[color:var(--good)] border-[color:var(--good)]/30",
  warn: "bg-[color:var(--warn)]/15 text-[color:var(--warn)] border-[color:var(--warn)]/30",
  bad: "bg-[color:var(--bad)]/15 text-[color:var(--bad)] border-[color:var(--bad)]/30",
  neutral:
    "bg-white/5 text-[color:var(--text-soft)] border-[color:var(--border)]",
};

export function Badge({
  className,
  tone = "neutral",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
        toneCls[tone],
        className,
      )}
      {...props}
    />
  );
}
