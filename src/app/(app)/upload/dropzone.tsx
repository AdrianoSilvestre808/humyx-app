"use client";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, FileText, Loader2, UploadCloud, X } from "lucide-react";
import { useState, useRef, type DragEvent } from "react";

type Step = "idle" | "parsing" | "done";

type ParsedMarker = { name: string; value: string; status: "good" | "warn" | "bad" };

const STUB_RESULT: ParsedMarker[] = [
  { name: "Fasting Glucose", value: "94 mg/dL", status: "good" },
  { name: "HbA1c", value: "5.4%", status: "good" },
  { name: "LDL Cholesterol", value: "118 mg/dL", status: "bad" },
  { name: "HDL Cholesterol", value: "56 mg/dL", status: "good" },
  { name: "Vitamin D (25-OH)", value: "24 ng/mL", status: "warn" },
  { name: "hs-CRP", value: "1.2 mg/L", status: "warn" },
];

export function Dropzone({
  patients,
}: {
  patients: { id: string; name: string }[] | null;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState<Step>("idle");
  const [dragOver, setDragOver] = useState(false);
  const [patientId, setPatientId] = useState<string>(patients?.[0]?.id ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  const onFiles = (files: FileList | null) => {
    if (!files || !files[0]) return;
    const f = files[0];
    if (f.type !== "application/pdf") {
      alert("Please upload a PDF file.");
      return;
    }
    setFile(f);
    setStep("idle");
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    onFiles(e.dataTransfer.files);
  };

  const startParse = () => {
    if (!file) return;
    setStep("parsing");
    setTimeout(() => setStep("done"), 1600);
  };

  const reset = () => {
    setFile(null);
    setStep("idle");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="flex flex-col gap-5">
      {patients && (
        <label className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
            Patient
          </span>
          <select
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            className="h-11 rounded-full border border-[color:var(--border)] bg-white/[0.03] px-4 text-[13.5px] focus:border-[color:var(--border-strong)] focus:outline-none"
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id} className="bg-[color:var(--bg-raised)]">
                {p.name}
              </option>
            ))}
          </select>
        </label>
      )}

      {!file ? (
        <div
          onDrop={onDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex flex-col items-center justify-center gap-4 rounded-[18px] border-2 border-dashed p-12 text-center transition-all duration-200 cursor-pointer",
            dragOver
              ? "border-[color:var(--c-mid)] bg-[color:var(--c-mid)]/10"
              : "border-[color:var(--border)] bg-white/[0.02] hover:border-[color:var(--border-strong)]",
          )}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--c-mid)]/20 text-[color:var(--c-lightest)]">
            <UploadCloud size={22} />
          </div>
          <div>
            <div className="text-[15px] font-bold">Drop a PDF here</div>
            <div className="mt-1 text-[12.5px] text-[color:var(--text-muted)]">
              or click to choose · max 20 MB
            </div>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => onFiles(e.target.files)}
          />
        </div>
      ) : (
        <div className="rounded-[18px] border border-[color:var(--border)] bg-white/[0.02] p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[color:var(--c-mid)]/20 text-[color:var(--c-lightest)]">
                <FileText size={18} />
              </div>
              <div>
                <div className="text-[14px] font-semibold">{file.name}</div>
                <div className="text-[12px] text-[color:var(--text-muted)]">
                  {(file.size / 1024).toFixed(1)} KB
                </div>
              </div>
            </div>
            <button
              onClick={reset}
              className="text-[color:var(--text-muted)] hover:text-[color:var(--text)]"
              aria-label="Remove"
            >
              <X size={16} />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-2">
            {step === "idle" && <Button onClick={startParse}>Parse results</Button>}
            {step === "parsing" && (
              <Button disabled>
                <Loader2 size={15} className="animate-spin" /> Parsing…
              </Button>
            )}
            {step === "done" && (
              <>
                <Badge tone="good">
                  <CheckCircle2 size={12} /> Parsed
                </Badge>
                <Button variant="outline" size="sm" onClick={reset}>
                  Upload another
                </Button>
              </>
            )}
          </div>

          {step === "done" && (
            <div className="mt-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
                Preview — {STUB_RESULT.length} biomarkers detected
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {STUB_RESULT.map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center justify-between rounded-xl border border-[color:var(--border)] bg-white/[0.02] px-4 py-3"
                  >
                    <div>
                      <div className="text-[13px] font-semibold">{m.name}</div>
                      <div className="text-[12px] text-[color:var(--text-muted)]">
                        {m.value}
                      </div>
                    </div>
                    <Badge tone={m.status}>
                      {m.status === "good"
                        ? "In range"
                        : m.status === "warn"
                        ? "Borderline"
                        : "Out of range"}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
