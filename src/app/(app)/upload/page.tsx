import { Card } from "@/components/ui/card";
import { Dropzone } from "./dropzone";
import { getSession } from "@/lib/session";
import { PATIENTS } from "@/lib/mock-data";

export default async function UploadPage() {
  const session = await getSession();
  const isDoctor = session?.role === "doctor";

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
          New result
        </p>
        <h1 className="mt-2 text-[2.2rem] font-extrabold leading-[1.04] tracking-tight">
          Upload a <em>lab report.</em>
        </h1>
        <p className="mt-3 max-w-[620px] text-[14.5px] leading-relaxed text-[color:var(--text-soft)]">
          Drop a PDF of your lab results. In the prototype we stub the parse step — a
          real lab API integration comes later.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Card className="p-6">
          <Dropzone
            patients={isDoctor ? PATIENTS.map((p) => ({ id: p.id, name: p.name })) : null}
          />
        </Card>

        <Card className="p-6">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
            What happens next
          </div>
          <ol className="mt-4 flex flex-col gap-4 text-[13.5px] text-[color:var(--text-soft)]">
            <Step n={1} title="Upload">
              PDF is encrypted in transit and at rest.
            </Step>
            <Step n={2} title="Parse">
              Biomarkers are extracted and matched against reference ranges.
            </Step>
            <Step n={3} title="Review">
              Preview the parsed values before they hit your dashboard.
            </Step>
            <Step n={4} title="Track">
              Results appear as trend lines alongside your history.
            </Step>
          </ol>
        </Card>
      </div>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[color:var(--border-strong)] bg-white/[0.03] text-[12px] font-bold">
        {n}
      </div>
      <div>
        <div className="font-semibold text-[color:var(--text)]">{title}</div>
        <div className="text-[12.5px] text-[color:var(--text-muted)]">{children}</div>
      </div>
    </li>
  );
}
