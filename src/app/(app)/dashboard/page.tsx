import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { BiomarkerCard } from "@/components/biomarker-card";
import { TrendChart } from "@/components/trend-chart";
import { getDefaultPatient } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

export default function PatientDashboard() {
  const patient = getDefaultPatient();
  const focus = patient.biomarkers.find((b) => b.key === "ldl") ?? patient.biomarkers[0];

  const goodCount = patient.biomarkers.filter((b) => b.status === "good").length;
  const warnCount = patient.biomarkers.filter((b) => b.status === "warn").length;
  const badCount = patient.biomarkers.filter((b) => b.status === "bad").length;

  return (
    <div className="flex flex-col gap-8">
      {/* Hero */}
      <section className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
            Welcome back
          </p>
          <h1 className="mt-2 text-[2.4rem] font-extrabold leading-[1.04] tracking-tight">
            Hi {patient.name.split(" ")[0]} — here&apos;s your <em>MYX</em>.
          </h1>
          <p className="mt-3 max-w-[560px] text-[14.5px] leading-relaxed text-[color:var(--text-soft)]">
            Latest results from{" "}
            <span className="text-[color:var(--text)]">{patient.reports[0].date}</span>{" "}
            · {patient.reports[0].lab}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="subtle" asChild>
            <Link href="/reports">
              <FileText size={15} /> All reports
            </Link>
          </Button>
          <Button asChild>
            <Link href="/upload">
              Upload results <ArrowUpRight size={15} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Summary strip */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryStat label="In range" value={goodCount} tone="good" />
        <SummaryStat label="Borderline" value={warnCount} tone="warn" />
        <SummaryStat label="Out of range" value={badCount} tone="bad" />
      </section>

      {/* Focus card + chart */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
                {focus.category} · trend
              </div>
              <div className="mt-1 text-[22px] font-extrabold tracking-tight">
                {focus.name}
              </div>
            </div>
            <Badge tone={focus.status}>
              {focus.value} {focus.unit}
            </Badge>
          </div>
          <div className="mt-6">
            <TrendChart
              data={focus.trend}
              refLow={focus.refLow}
              refHigh={focus.refHigh}
              unit={focus.unit}
            />
          </div>
          <div className="mt-4 flex items-center gap-4 text-[12px] text-[color:var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[color:var(--good)]/70" />
              Reference range {focus.refLow}–{focus.refHigh} {focus.unit}
            </span>
          </div>
        </Card>

        <Card className="p-6">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
            Recent reports
          </div>
          <div className="mt-4 flex flex-col divide-y divide-[color:var(--border)]">
            {patient.reports.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <div className="truncate text-[14px] font-semibold">{r.title}</div>
                  <div className="text-[12px] text-[color:var(--text-muted)]">
                    {r.date} · {r.lab} · {r.biomarkerCount} markers
                  </div>
                </div>
                <Badge tone="neutral">
                  {r.uploadedBy === "doctor" ? "By doctor" : "Self"}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Biomarker grid */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-[1.5rem] font-extrabold tracking-tight">
              All <em>biomarkers</em>
            </h2>
            <p className="mt-1 text-[13px] text-[color:var(--text-soft)]">
              Your full panel from the latest draw.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {patient.biomarkers.map((b) => (
            <BiomarkerCard key={b.key} b={b} />
          ))}
        </div>
      </section>
    </div>
  );
}

function SummaryStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "good" | "warn" | "bad";
}) {
  const colorVar =
    tone === "good"
      ? "var(--good)"
      : tone === "warn"
      ? "var(--warn)"
      : "var(--bad)";
  return (
    <Card className="flex items-center justify-between p-5">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
          {label}
        </div>
        <div className="mt-2 text-[28px] font-extrabold tracking-tight">{value}</div>
      </div>
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full border text-lg font-bold"
        style={{
          borderColor: `color-mix(in srgb, ${colorVar} 40%, transparent)`,
          color: colorVar,
          background: `color-mix(in srgb, ${colorVar} 14%, transparent)`,
        }}
      >
        ●
      </div>
    </Card>
  );
}
