import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BiomarkerCard } from "@/components/biomarker-card";
import { TrendChart } from "@/components/trend-chart";
import { getPatientById } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Upload } from "lucide-react";

export default async function PatientDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const patient = getPatientById(id);
  if (!patient) notFound();

  const focus = patient.biomarkers.find((b) => b.status !== "good") ?? patient.biomarkers[0];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link
          href="/clinic"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[color:var(--text-muted)] hover:text-[color:var(--text)]"
        >
          <ArrowLeft size={14} /> All patients
        </Link>
      </div>

      <section className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--c-mid)]/25 text-[24px] font-bold text-[color:var(--c-lightest)]">
            {patient.name[0]}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
              Patient record
            </p>
            <h1 className="mt-1 text-[2rem] font-extrabold leading-[1.04] tracking-tight">
              {patient.name}
            </h1>
            <div className="mt-2 flex items-center gap-3 text-[13px] text-[color:var(--text-soft)]">
              <span>DOB {patient.dob}</span>
              <span>·</span>
              <span>{patient.sex}</span>
              <span>·</span>
              <Badge
                tone={
                  patient.status === "stable"
                    ? "good"
                    : patient.status === "critical"
                    ? "bad"
                    : "warn"
                }
              >
                {patient.status === "needs-review" ? "Needs review" : patient.status}
              </Badge>
            </div>
          </div>
        </div>
        <Button asChild>
          <Link href={`/upload?patient=${patient.id}`}>
            <Upload size={15} /> Upload result
          </Link>
        </Button>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
                Focus · {focus.category}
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
                    {r.date} · {r.lab}
                  </div>
                </div>
                <Badge tone="neutral">
                  {r.uploadedBy === "doctor" ? "By you" : "Self"}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section>
        <h2 className="mb-4 text-[1.4rem] font-extrabold tracking-tight">
          <em>Biomarkers</em>
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {patient.biomarkers.map((b) => (
            <BiomarkerCard key={b.key} b={b} />
          ))}
        </div>
      </section>
    </div>
  );
}
