import { loginAction } from "@/app/actions";
import { Logo } from "@/components/ui/logo";
import { Stethoscope, UserRound } from "lucide-react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function LoginPage() {
  const s = await getSession();
  if (s) redirect(s.role === "doctor" ? "/clinic" : "/dashboard");

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-[540px]">
        <div className="mb-10 flex flex-col items-center gap-4">
          <Logo />
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
              Prototype access
            </p>
            <h1 className="mt-3 text-[2.6rem] font-extrabold leading-[1.04] tracking-tight">
              Your blood tells a <em>story.</em>
            </h1>
            <p className="mt-4 max-w-[380px] text-[15px] leading-relaxed text-[color:var(--text-soft)]">
              Pick a role to preview the HUMYX dashboard. No signup, no data stored.
            </p>
          </div>
        </div>

        <div className="glass p-2">
          <form action={loginAction} className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <RoleButton
              role="patient"
              title="Sign in as Patient"
              subtitle="See your results, trends, and guidance."
              icon={<UserRound size={18} />}
            />
            <RoleButton
              role="doctor"
              title="Sign in as Doctor"
              subtitle="Manage patients and upload results."
              icon={<Stethoscope size={18} />}
            />
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-[color:var(--text-muted)]">
          Educational prototype. Not medical advice.
        </p>
      </div>
    </div>
  );
}

function RoleButton({
  role,
  title,
  subtitle,
  icon,
}: {
  role: "patient" | "doctor";
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      name="role"
      value={role}
      type="submit"
      className="group relative flex flex-col gap-3 rounded-[16px] border border-[color:var(--border)] bg-white/[0.02] p-5 text-left transition-all duration-200 hover:border-[color:var(--border-strong)] hover:bg-white/[0.06]"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--c-mid)]/20 text-[color:var(--c-lightest)]">
        {icon}
      </div>
      <div>
        <div className="text-[15px] font-bold">{title}</div>
        <div className="mt-0.5 text-[12.5px] text-[color:var(--text-soft)]">{subtitle}</div>
      </div>
      <span className="absolute right-4 top-4 text-[color:var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[color:var(--text)]">
        →
      </span>
    </button>
  );
}
