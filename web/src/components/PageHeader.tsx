import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/cn";

export function PageHeader({
  title,
  subtitle,
  badge,
  backHref,
  right,
  className,
}: {
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  backHref?: string;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex items-start gap-3 border-b border-white/[0.06] bg-[#08080a]/90 px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-xl",
        className
      )}
    >
      {backHref ? (
        <Link
          href={backHref}
          className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:text-gold"
          aria-label="Назад"
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>
      ) : (
        <div className="w-10 shrink-0" />
      )}
      <div className="min-w-0 flex-1 pt-1">
        <h1 className="font-display text-xl font-semibold tracking-tight text-zinc-50">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-0.5 truncate text-sm text-zinc-500">{subtitle}</p>
        )}
        {badge && <div className="mt-2">{badge}</div>}
      </div>
      {right && <div className="shrink-0 pt-1">{right}</div>}
    </header>
  );
}
