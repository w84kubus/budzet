"use client";

import { useMemo, useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { formatAmount } from "@/domain/money";
import { calculateTrends } from "@/domain/statistics";
import { useTranslation } from "@/lib/i18n";
import type {
  Period,
  Transaction,
  FixedExpenseInstance,
} from "@/domain/types";

type Props = {
  periods: Period[];
  allTransactions: Transaction[];
  allInstances: FixedExpenseInstance[];
};

type ChartView = "savings" | "expenses" | "impulses" | "rate";

export function TrendsTab({
  periods,
  allTransactions,
  allInstances,
}: Props) {
  const { t } = useTranslation();
  const [activeView, setActiveView] = useState<ChartView>("savings");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const chartConfig: Record<
    ChartView,
    { label: string; dataKey: string; color: string; unit: string; isPercent?: boolean }
  > = useMemo(() => ({
    savings: {
      label: t.stats.chartSavings,
      dataKey: "totalSavings",
      color: "var(--color-good)",
      unit: ` ${t.common.zl}`,
    },
    expenses: {
      label: t.stats.chartExpenses,
      dataKey: "totalExpenses",
      color: "var(--color-text)",
      unit: ` ${t.common.zl}`,
    },
    impulses: {
      label: t.stats.chartImpulses,
      dataKey: "impulseExpenses",
      color: "var(--color-bad)",
      unit: ` ${t.common.zl}`,
    },
    rate: {
      label: t.stats.chartRate,
      dataKey: "savingsRate",
      color: "var(--color-brass)",
      unit: "%",
      isPercent: true,
    },
  }), [t]);

  const trends = useMemo(
    () => calculateTrends(periods, allTransactions, allInstances),
    [periods, allTransactions, allInstances]
  );

  if (trends.length === 0) {
    return (
      <div className="rounded-xl bg-panel p-8 text-center">
        <p className="text-sm text-muted">
          {t.stats.noTrendData}
        </p>
      </div>
    );
  }

  const config = chartConfig[activeView];
  const chartData = trends.map((tr) => ({
    label: tr.label,
    [config.dataKey]: tr[config.dataKey as keyof typeof tr],
  }));

  // Plural helper for periods
  const periodPlural = (n: number) => {
    if (n === 1) return t.stats.period1;
    if (n >= 2 && n <= 4) return t.stats.period2;
    return t.stats.period5;
  };

  // Format Y axis
  const formatYAxis = (value: number) => {
    if (config.isPercent) return `${value}%`;
    return `${(value / 100).toFixed(0)}`;
  };

  return (
    <div className="space-y-4">
      {/* Chart selector tabs */}
      <div className="flex gap-1 rounded-xl bg-panel p-1">
        {(Object.keys(chartConfig) as ChartView[]).map((view) => (
          <button
            key={view}
            onClick={() => setActiveView(view)}
            className={`flex-1 rounded-lg py-2 text-micro font-medium transition-colors ${
              activeView === view
                ? "bg-panel-2 text-text"
                : "text-muted hover:text-text"
            }`}
          >
            {chartConfig[view].label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-xl bg-panel p-4">
        <h3 className="mb-1 text-body font-medium text-text">
          {config.label}
        </h3>
        <p className="mb-4 text-micro text-muted">
          {t.stats.lastPeriods
            .replace("{n}", String(trends.length))
            .replace("{plural}", periodPlural(trends.length))}
        </p>

        {mounted && (
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {activeView === "savings" ? (
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient
                      id="savingsGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="var(--color-good)"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="100%"
                        stopColor="var(--color-good)"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-line)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: "var(--color-muted)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={formatYAxis}
                    tick={{ fontSize: 11, fill: "var(--color-muted)" }}
                    axisLine={false}
                    tickLine={false}
                    width={50}
                  />
                  <Tooltip
                    content={
                      <CustomTooltip config={config} zl={t.common.zl} />
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey={config.dataKey}
                    stroke={config.color}
                    strokeWidth={2}
                    fill="url(#savingsGradient)"
                    dot={{ fill: config.color, r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              ) : (
                <LineChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-line)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: "var(--color-muted)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={formatYAxis}
                    tick={{ fontSize: 11, fill: "var(--color-muted)" }}
                    axisLine={false}
                    tickLine={false}
                    width={50}
                  />
                  <Tooltip
                    content={
                      <CustomTooltip config={config} zl={t.common.zl} />
                    }
                  />
                  <Line
                    type="monotone"
                    dataKey={config.dataKey}
                    stroke={config.color}
                    strokeWidth={2}
                    dot={{ fill: config.color, r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Current values summary */}
      {trends.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-panel p-3">
            <p className="text-micro text-muted">{t.stats.totalSavingsSum}</p>
            <p className="mt-1 font-mono text-body-lg font-semibold tabular-nums text-good">
              {formatAmount(trends[trends.length - 1].totalSavings)} {t.common.zl}
            </p>
          </div>
          <div className="rounded-xl bg-panel p-3">
            <p className="text-micro text-muted">{t.stats.lastExpensesLabel}</p>
            <p className="mt-1 font-mono text-body-lg font-semibold tabular-nums text-text">
              {formatAmount(trends[trends.length - 1].totalExpenses)} {t.common.zl}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function CustomTooltip({
  active,
  payload,
  config,
  zl,
}: {
  active?: boolean;
  payload?: Array<{ value: number; payload: { label: string } }>;
  config: { isPercent?: boolean };
  zl: string;
}) {
  if (!active || !payload?.[0]) return null;
  const val = payload[0].value;
  return (
    <div className="rounded-lg bg-panel-2 px-3 py-2 shadow-lg">
      <p className="text-micro text-muted">{payload[0].payload.label}</p>
      <p className="font-mono text-sm font-semibold tabular-nums text-text">
        {config.isPercent ? `${val}%` : `${formatAmount(val)} ${zl}`}
      </p>
    </div>
  );
}
