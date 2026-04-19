import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getDefaultPatient } from "@/lib/mock-data";
import { Download, FileText } from "lucide-react";
import Link from "next/link";

export default function ReportsPage() {
  const patient = getDefaultPatient();

  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
            Documents
          </p>
          <h1 className="mt-2 text-[2.2rem] font-extrabold leading-[1.04] tracking-tight">
            Lab <em>reports</em>
          </h1>
        </div>
        <Button asChild>
          <Link href="/upload">Upload new</Link>
        </Button>
      </header>

      <Card className="overflow-hidden p-0">
        <div className="divide-y divide-[color:var(--border)]">
          {patient.reports.map((r) => (
            <div
              key={r.id}
              className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/[0.03]"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[color:var(--c-mid)]/20 text-[color:var(--c-lightest)]">
                  <FileText size={18} />
                </div>
                <div>
                  <div className="text-[15px] font-semibold">{r.title}</div>
                  <div className="text-[12.5px] text-[color:var(--text-muted)]">
                    {r.date} · {r.lab} · {r.biomarkerCount} markers
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge tone="neutral">
                  {r.uploadedBy === "doctor" ? "By doctor" : "Self"}
                </Badge>
                <Button variant="ghost" size="sm">
                  <Download size={14} /> PDF
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
