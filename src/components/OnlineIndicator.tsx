"use client";

import { useBudgetStore } from "@/stores/budget-store";
import { useTranslation } from "@/lib/i18n";

export function OnlineIndicator() {
  const { t } = useTranslation();
  const isOnline = useBudgetStore((s) => s.isOnline);

  if (isOnline) return null;

  return (
    <div className="flex items-center gap-2 rounded-lg bg-panel-2 px-3 py-1.5 text-xs text-muted">
      <span className="h-2 w-2 rounded-full bg-bad" />
      {t.online.offline}
    </div>
  );
}
