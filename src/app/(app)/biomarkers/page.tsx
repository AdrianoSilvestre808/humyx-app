import { BiomarkerCard } from "@/components/biomarker-card";
import { getDefaultPatient } from "@/lib/mock-data";

export default function BiomarkersPage() {
  const patient = getDefaultPatient();
  const byCategory = patient.biomarkers.reduce<Record<string, typeof patient.biomarkers>>(
    (acc, b) => {
      (acc[b.category] ??= []).push(b);
      return acc;
    },
    {},
  );

  return (
    <div className="flex flex-col gap-10">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
          Full panel
        </p>
        <h1 className="mt-2 text-[2.2rem] font-extrabold leading-[1.04] tracking-tight">
          Your <em>biomarkers</em>, grouped by system.
        </h1>
      </header>

      {Object.entries(byCategory).map(([cat, items]) => (
        <section key={cat}>
          <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-[color:var(--text-muted)]">
            {cat}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((b) => (
              <BiomarkerCard key={b.key} b={b} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
