"use client";

import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { SubscriptionPlan, type Plan } from "@/components/SubscriptionPlan";

const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "0 ₽",
    period: "/ навсегда",
    description: "Познакомиться с персонажами",
    features: [
      "5 сообщений в день",
      "Все 4 персонажа",
      "История на устройстве",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: "990 ₽",
    period: "/ месяц",
    description: "Для ежедневного общения",
    highlighted: true,
    features: [
      "Безлимитные сообщения",
      "Приоритетные ответы",
      "Расширенная память диалога",
      "Ранний доступ к новым персонажам",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: "2490 ₽",
    period: "/ месяц",
    description: "Максимум персонализации",
    features: [
      "Всё из Gold",
      "Голосовые ответы (скоро)",
      "Кастомный тон персонажа",
      "VIP-поддержка",
    ],
  },
];

export default function SubscriptionPage() {
  return (
    <PageTransition>
      <div>
        <PageHeader
          title="Premium"
          subtitle="Unlock the full ANOSOV COMPANION experience"
        />

        <div className="space-y-5 px-4 py-4">
          <p className="text-center text-sm leading-relaxed text-zinc-500">
            ChatGPT intelligence · Character AI personas · luxury dark theme
          </p>
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
            >
              <SubscriptionPlan plan={plan} />
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
