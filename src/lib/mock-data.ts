export type BiomarkerStatus = "good" | "warn" | "bad";

export type Biomarker = {
  key: string;
  name: string;
  value: number;
  unit: string;
  refLow: number;
  refHigh: number;
  status: BiomarkerStatus;
  category: "Metabolic" | "Lipids" | "Hematology" | "Thyroid" | "Vitamins" | "Inflammation";
  trend: { date: string; value: number }[];
  notes?: string;
};

export type LabReport = {
  id: string;
  title: string;
  date: string;
  lab: string;
  biomarkerCount: number;
  uploadedBy: "self" | "doctor";
};

export type Patient = {
  id: string;
  name: string;
  email: string;
  dob: string;
  sex: "F" | "M";
  lastReportDate: string;
  status: "stable" | "needs-review" | "critical";
  biomarkers: Biomarker[];
  reports: LabReport[];
};

const trend = (base: number, vol: number): { date: string; value: number }[] => {
  const out: { date: string; value: number }[] = [];
  const months = ["2025-10", "2025-12", "2026-02", "2026-04"];
  for (const m of months) {
    out.push({
      date: m,
      value: Math.round((base + (Math.random() - 0.5) * vol) * 100) / 100,
    });
  }
  return out;
};

const markersFor = (seed: number): Biomarker[] => [
  {
    key: "glucose",
    name: "Fasting Glucose",
    value: 92 + seed * 4,
    unit: "mg/dL",
    refLow: 70,
    refHigh: 99,
    status: seed > 1 ? "warn" : "good",
    category: "Metabolic",
    trend: trend(92 + seed * 4, 4),
  },
  {
    key: "hba1c",
    name: "HbA1c",
    value: 5.3 + seed * 0.15,
    unit: "%",
    refLow: 4.0,
    refHigh: 5.6,
    status: seed > 1 ? "warn" : "good",
    category: "Metabolic",
    trend: trend(5.3 + seed * 0.15, 0.2),
  },
  {
    key: "ldl",
    name: "LDL Cholesterol",
    value: 108 + seed * 18,
    unit: "mg/dL",
    refLow: 0,
    refHigh: 100,
    status: seed > 0 ? "bad" : "good",
    category: "Lipids",
    trend: trend(108 + seed * 18, 8),
  },
  {
    key: "hdl",
    name: "HDL Cholesterol",
    value: 58 - seed * 5,
    unit: "mg/dL",
    refLow: 40,
    refHigh: 120,
    status: "good",
    category: "Lipids",
    trend: trend(58 - seed * 5, 4),
  },
  {
    key: "tsh",
    name: "TSH",
    value: 2.1 + seed * 0.3,
    unit: "mIU/L",
    refLow: 0.4,
    refHigh: 4.0,
    status: "good",
    category: "Thyroid",
    trend: trend(2.1, 0.3),
  },
  {
    key: "vitd",
    name: "Vitamin D (25-OH)",
    value: 28 - seed * 6,
    unit: "ng/mL",
    refLow: 30,
    refHigh: 80,
    status: "warn",
    category: "Vitamins",
    trend: trend(28 - seed * 6, 3),
  },
  {
    key: "ferritin",
    name: "Ferritin",
    value: 75 + seed * 10,
    unit: "ng/mL",
    refLow: 30,
    refHigh: 300,
    status: "good",
    category: "Hematology",
    trend: trend(75 + seed * 10, 8),
  },
  {
    key: "crp",
    name: "hs-CRP",
    value: 0.9 + seed * 0.6,
    unit: "mg/L",
    refLow: 0,
    refHigh: 1.0,
    status: seed > 0 ? "warn" : "good",
    category: "Inflammation",
    trend: trend(0.9 + seed * 0.6, 0.3),
  },
];

const reportsFor = (): LabReport[] => [
  {
    id: "r-001",
    title: "Comprehensive Metabolic Panel",
    date: "2026-04-08",
    lab: "Quest Diagnostics",
    biomarkerCount: 14,
    uploadedBy: "doctor",
  },
  {
    id: "r-002",
    title: "Lipid + Thyroid Panel",
    date: "2026-02-14",
    lab: "LabCorp",
    biomarkerCount: 8,
    uploadedBy: "self",
  },
  {
    id: "r-003",
    title: "Annual Physical Bloodwork",
    date: "2025-12-02",
    lab: "Quest Diagnostics",
    biomarkerCount: 22,
    uploadedBy: "doctor",
  },
];

export const PATIENTS: Patient[] = [
  {
    id: "p-001",
    name: "Alex Morgan",
    email: "alex.morgan@example.com",
    dob: "1992-06-14",
    sex: "F",
    lastReportDate: "2026-04-08",
    status: "needs-review",
    biomarkers: markersFor(1),
    reports: reportsFor(),
  },
  {
    id: "p-002",
    name: "Jordan Reyes",
    email: "j.reyes@example.com",
    dob: "1985-02-28",
    sex: "M",
    lastReportDate: "2026-03-22",
    status: "stable",
    biomarkers: markersFor(0),
    reports: reportsFor().slice(0, 2),
  },
  {
    id: "p-003",
    name: "Sam Okafor",
    email: "sam.o@example.com",
    dob: "1978-11-03",
    sex: "M",
    lastReportDate: "2026-04-12",
    status: "critical",
    biomarkers: markersFor(2),
    reports: reportsFor(),
  },
  {
    id: "p-004",
    name: "Priya Shah",
    email: "priya.shah@example.com",
    dob: "1996-07-19",
    sex: "F",
    lastReportDate: "2026-01-30",
    status: "stable",
    biomarkers: markersFor(0),
    reports: reportsFor().slice(1),
  },
  {
    id: "p-005",
    name: "Dani Fernandes",
    email: "dani.f@example.com",
    dob: "1990-03-05",
    sex: "F",
    lastReportDate: "2026-04-15",
    status: "needs-review",
    biomarkers: markersFor(1),
    reports: reportsFor(),
  },
];

export function getPatientById(id: string) {
  return PATIENTS.find((p) => p.id === id) ?? null;
}

export function getDefaultPatient(): Patient {
  return PATIENTS[0];
}
