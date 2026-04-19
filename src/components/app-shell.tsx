"use client";

import { cn } from "@/lib/cn";
import {
  Activity,
  BookOpen,
  Home,
  LogOut,
  Sparkles,
  Stethoscope,
  Upload,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import type { Role } from "@/lib/session";
import { logoutAction } from "@/app/actions";

type NavItem = { href: string; label: string; icon: React.ReactNode };

const patientNav: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: <Home size={17} /> },
  { href: "/biomarkers", label: "Biomarkers", icon: <Activity size={17} /> },
  { href: "/reports", label: "Lab Reports", icon: <BookOpen size={17} /> },
  { href: "/upload", label: "Upload", icon: <Upload size={17} /> },
  { href: "/guidance", label: "Guidance", icon: <Sparkles size={17} /> },
];

const doctorNav: NavItem[] = [
  { href: "/clinic", label: "Patients", icon: <Users size={17} /> },
  { href: "/upload", label: "Upload", icon: <Upload size={17} /> },
  { href: "/guidance", label: "Guidance", icon: <Sparkles size={17} /> },
];

export function AppShell({
  role,
  name,
  children,
}: {
  role: Role;
  name: string;
  children: React.ReactNode;
}) {
  const nav = role === "doctor" ? doctorNav : patientNav;

  return (
    <div className="flex min-h-screen">
      <Sidebar nav={nav} role={role} name={name} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar role={role} name={name} />
        <main className="flex-1 px-8 pb-16 pt-8">
          <div className="mx-auto w-full max-w-[1320px]">{children}</div>
        </main>
      </div>
    </div>
  );
}

function Sidebar({ nav, role, name }: { nav: NavItem[]; role: Role; name: string }) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-[248px] flex-shrink-0 border-r border-[color:var(--border)] bg-black/10 px-5 py-6 md:flex md:flex-col">
      <div className="px-1">
        <Logo />
      </div>

      <nav className="mt-10 flex flex-1 flex-col gap-1">
        {nav.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-colors",
                active
                  ? "bg-[color:var(--c-mid)]/18 text-[color:var(--text)]"
                  : "text-[color:var(--text-soft)] hover:bg-white/5 hover:text-[color:var(--text)]",
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg",
                  active ? "text-[color:var(--c-lightest)]" : "text-[color:var(--text-muted)]",
                )}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 rounded-2xl border border-[color:var(--border)] bg-white/[0.03] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--c-mid)]/25 text-[color:var(--c-lightest)]">
            {role === "doctor" ? <Stethoscope size={16} /> : "A"}
          </div>
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold">{name}</div>
            <div className="text-[11px] uppercase tracking-wider text-[color:var(--text-muted)]">
              {role === "doctor" ? "Doctor" : "Patient"}
            </div>
          </div>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[color:var(--border)] px-3 py-1.5 text-xs font-semibold text-[color:var(--text-soft)] transition-colors hover:border-[color:var(--border-strong)] hover:text-[color:var(--text)]"
          >
            <LogOut size={13} /> Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}

function Topbar({ role, name }: { role: Role; name: string }) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[color:var(--border)] bg-[color:var(--bg)]/70 px-8 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div className="md:hidden">
          <Logo />
        </div>
        <div className="hidden items-center gap-2 text-[12.5px] text-[color:var(--text-muted)] md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--good)]" />
          Prototype environment — no real data
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right text-[12px] sm:block">
          <div className="font-semibold text-[color:var(--text)]">{name}</div>
          <div className="text-[color:var(--text-muted)] capitalize">{role}</div>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--c-mid)]/25 text-[color:var(--c-lightest)] md:hidden">
          {role === "doctor" ? <Stethoscope size={16} /> : name[0]}
        </div>
      </div>
    </header>
  );
}
