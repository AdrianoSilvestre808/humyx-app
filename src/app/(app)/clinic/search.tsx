"use client";

import { Search } from "lucide-react";

export function ClinicSearch() {
  return (
    <div className="relative">
      <Search
        size={14}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--text-muted)]"
      />
      <input
        type="search"
        placeholder="Search patients…"
        className="h-9 w-[220px] rounded-full border border-[color:var(--border)] bg-white/[0.03] pl-9 pr-3 text-[13px] placeholder:text-[color:var(--text-muted)] focus:border-[color:var(--border-strong)] focus:outline-none"
      />
    </div>
  );
}
