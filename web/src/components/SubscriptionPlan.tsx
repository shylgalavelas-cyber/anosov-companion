import { Check } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { cn } from "@/lib/cn";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export function SubscriptionPlan({ plan }: { plan: Plan }) {
  return (
    <GlassCard
      className={cn(
        "relative overflow-hidden p-5 transition duration-500 hover:border-gold/30",
        plan.highlighted && "border-gold/40 ring-1 ring-gold/25 animate-shimmer"
      )}
    >
      {plan.highlighted && (
        <span className="absolute right-4 top-4 rounded-full bg-gold/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold">
          Popular
        </span>
      )}
      <h3 className="font-display text-xl text-zinc-50">{plan.name}</h3>
      <p className="mt-1 text-sm text-zinc-500">{plan.description}</p>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-display text-3xl font-semibold text-gold">
          {plan.price}
        </span>
        <span className="text-sm text-zinc-500">{plan.period}</span>
      </div>
      <ul className="mt-5 space-y-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-zinc-300">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            {f}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={cn(
          "mt-6 w-full rounded-xl py-3.5 text-sm font-semibold transition active:scale-[0.98]",
          plan.highlighted
            ? "bg-gradient-to-r from-gold to-[#b8944a] text-[#0a0a0c]"
            : "border border-white/15 bg-white/5 text-zinc-200 hover:border-gold/30"
        )}
      >
        Выбрать {plan.name}
      </button>
    </GlassCard>
  );
}
