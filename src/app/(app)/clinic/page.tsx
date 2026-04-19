import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PATIENTS } from "@/lib/mock-data";
import Link from "next/link";
import { ArrowUpRight, Upload, Users } from "lucide-react";
import { ClinicSearch } from "./search";

export default function ClinicPage() {
  const needsReview = PATIENTS.filter((p) => p.status !== "stable").length;
  const total = PATIENTS.length;

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
            Clinic
          </p>
          <h1 className="mt-2 text-[2.4rem] font-extrabold leading-[1.04] tracking-tight">
            Your <em>patients.</em>
          </h1>
          <p className="mt-3 max-w-[560px] text-[14.5px] leading-relaxed text-[color:var(--text-soft)]">
            {total} active · {needsReview} flagged for review
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="subtle" asChild>
            <Link href="/upload">
              <Upload size={15} /> Upload for patient
            </Link>
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total patients" value={total} icon={<Users size={16} />} />
        <StatCard label="Needs review" value={needsReview} tone="warn" />
        <StatCard
          label="Critical"
          value={PATIENTS.filter((p) => p.status === "critical").length}
          tone="bad"
        />
      </section>

      <Card className="overflow-hidden p-0">
        <div className="flex items-center justify-between border-b border-[color:var(--border)] px-6 py-4">
          <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
            Patient list
          </div>
          <ClinicSearch />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13.5px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-wider text-[color:var(--text-muted)]">
                <th className="px-6 py-3 font-semibold">Patient</th>
                <th className="px-6 py-3 font-semibold">DOB</th>
                <th className="px-6 py-3 font-semibold">Last report</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--border)]">
              {PATIENTS.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-white/[0.03]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--c-mid)]/25 text-[13px] font-bold text-[color:var(--c-lightest)]">
                        {p.name[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-[color:var(--text)]">
                          {p.name}
                        </div>
                        <div className="text-[12px] text-[color:var(--text-muted)]">
                          {p.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[color:var(--text-soft)]">{p.dob}</td>
                  <td className="px-6 py-4 text-[color:var(--text-soft)]">
                    {p.lastReportDate}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      tone={
                        p.status === "stable"
                          ? "good"
                          : p.status === "critical"
                          ? "bad"
                          : "warn"
                      }
                    >
                      {p.status === "needs-review" ? "Needs review" : p.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/patients/${p.id}`}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[color:var(--text)] hover:text-[color:var(--c-lightest)]"
                    >
                      Open <ArrowUpRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function StatCard({
  label,
  value,
  tone,
  icon,
}: {
  label: string;
  value: number;
  tone?: "good" | "warn" | "bad";
  icon?: React.ReactNode;
}) {
  const color =
    tone === "warn"
      ? "var(--warn)"
      : tone === "bad"
      ? "var(--bad)"
      : "var(--c-lightest)";
  return (
    <Card className="flex items-center justify-between p-5">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
          {label}
        </div>
        <div className="mt-2 text-[28px] font-extrabold tracking-tight">{value}</div>
      </div>
      <div
        className="flex h-11 w-11 items-center justify-center rounded-full border"
        style={{
          borderColor: `color-mix(in srgb, ${color} 40%, transparent)`,
          color,
          background: `color-mix(in srgb, ${color} 12%, transparent)`,
        }}
      >
        {icon ?? "●"}
      </div>
    </Card>
  );
}
