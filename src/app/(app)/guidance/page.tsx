import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Lock, Sparkles } from "lucide-react";

export default function GuidancePage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <div className="flex items-center gap-2">
          <Badge tone="neutral">
            <Sparkles size={11} /> Premium
          </Badge>
          <Badge tone="warn">
            <Lock size={11} /> Coming soon
          </Badge>
        </div>
        <h1 className="mt-3 text-[2.2rem] font-extrabold leading-[1.04] tracking-tight">
          <em>Guidance</em>, grounded in research.
        </h1>
        <p className="mt-3 max-w-[640px] text-[14.5px] leading-relaxed text-[color:var(--text-soft)]">
          Personalized, evidence-linked next steps for every biomarker in your panel —
          lifestyle, nutrition, and medication context, curated from peer-reviewed sources.
        </p>
      </header>

      <Card className="p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[color:var(--warn)]/20 text-[color:var(--warn)]">
            <AlertTriangle size={16} />
          </div>
          <div className="text-[13.5px] leading-relaxed text-[color:var(--text-soft)]">
            <span className="font-bold text-[color:var(--text)]">Educational only.</span>{" "}
            HUMYX guidance is a summary of research — not a diagnosis or prescription.
            Always discuss medication and treatment decisions with a licensed clinician
            before making changes.
          </div>
        </div>
      </Card>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SAMPLE_GUIDANCE.map((g) => (
          <Card key={g.marker} className="relative overflow-hidden p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
                    {g.category}
                  </div>
                  <div className="mt-1 text-[17px] font-extrabold tracking-tight">
                    {g.marker}
                  </div>
                </div>
                <Badge tone={g.tone}>{g.label}</Badge>
              </div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-[color:var(--text-soft)]">
                {g.preview}
              </p>
              <div className="mt-5 flex items-center gap-2">
                <Button size="sm" variant="subtle" disabled>
                  <Lock size={12} /> Unlock full guidance
                </Button>
                <span className="text-[11.5px] text-[color:var(--text-muted)]">
                  {g.refs} peer-reviewed references
                </span>
              </div>
            </div>
          </Card>
        ))}
      </section>

      <Card className="flex flex-col items-start gap-5 overflow-hidden p-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-[520px]">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
            HUMYX Plus
          </div>
          <div className="mt-2 text-[1.6rem] font-extrabold tracking-tight">
            Unlock personalized <em>guidance.</em>
          </div>
          <p className="mt-2 text-[13.5px] text-[color:var(--text-soft)]">
            Full research-backed protocols per biomarker, medication interactions, and
            clinician-reviewed next steps.
          </p>
        </div>
        <Button size="lg" disabled>
          <Lock size={14} /> Available at launch
        </Button>
      </Card>
    </div>
  );
}

const SAMPLE_GUIDANCE = [
  {
    marker: "LDL Cholesterol",
    category: "Lipids",
    tone: "bad" as const,
    label: "Out of range",
    preview:
      "Elevated LDL is associated with atherosclerotic cardiovascular risk. Evidence supports dietary fiber (10–25g/day), regular aerobic activity, and — depending on 10-year risk — statin therapy under medical supervision.",
    refs: 12,
  },
  {
    marker: "Vitamin D (25-OH)",
    category: "Vitamins",
    tone: "warn" as const,
    label: "Borderline",
    preview:
      "Values between 20–30 ng/mL are considered insufficient. Studies show 1,000–2,000 IU/day vitamin D3 with a meal containing fat can raise serum levels over 8–12 weeks.",
    refs: 9,
  },
  {
    marker: "hs-CRP",
    category: "Inflammation",
    tone: "warn" as const,
    label: "Borderline",
    preview:
      "Persistently elevated hs-CRP suggests chronic low-grade inflammation. Mediterranean-style diet, sleep hygiene, and stress modulation have moderate evidence for reduction.",
    refs: 14,
  },
  {
    marker: "HbA1c",
    category: "Metabolic",
    tone: "good" as const,
    label: "In range",
    preview:
      "Current values reflect good glycemic control. Maintenance strategies: consistent protein/fiber breakfasts, resistance training 2–3×/week, and limiting ultra-processed carbohydrates.",
    refs: 7,
  },
];
