import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/logo-mark.png"
        alt="HUMYX"
        width={28}
        height={28}
        priority
        className="h-7 w-7 object-contain brightness-0 invert"
      />
      <span className="text-[15px] font-extrabold tracking-tight text-[color:var(--text)]">
        HUMYX
      </span>
    </div>
  );
}
