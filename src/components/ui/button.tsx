import { cn } from "@/lib/cn";
import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "outline" | "subtle";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
};

const variantCls: Record<Variant, string> = {
  primary:
    "bg-[color:var(--c-lightest)] text-[color:var(--c-darkest)] hover:brightness-105 shadow-[var(--shadow-soft)]",
  ghost:
    "bg-transparent text-[color:var(--text)] hover:bg-white/5 border border-transparent",
  outline:
    "bg-transparent text-[color:var(--text)] border border-[color:var(--border-strong)] hover:bg-white/5",
  subtle:
    "bg-white/5 text-[color:var(--text)] border border-[color:var(--border)] hover:bg-white/10",
};

const sizeCls: Record<Size, string> = {
  sm: "h-8 px-3 text-xs rounded-full",
  md: "h-10 px-5 text-sm rounded-full",
  lg: "h-12 px-7 text-sm rounded-full",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  ...props
}: Props) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none",
        variantCls[variant],
        sizeCls[size],
        className,
      )}
      {...props}
    />
  );
}
