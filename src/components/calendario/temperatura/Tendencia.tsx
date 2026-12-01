import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { Trend } from "@/lib/calendario/temperatura";

const fmt1 = (n: number) => (Math.round(n * 10) / 10).toLocaleString("pt-BR");

/** Faixa compacta: total do período + comparação com a média dos 4 anteriores. */
export function Tendencia({ trend }: { trend: Trend }) {
  const Icon = trend.direction === "up" ? TrendingUp : trend.direction === "down" ? TrendingDown : Minus;
  const color =
    trend.direction === "up"
      ? "text-emerald-600"
      : trend.direction === "down"
        ? "text-amber-600"
        : "text-muted-foreground";
  return (
    <Card className="flex-row flex-wrap items-center gap-x-6 gap-y-2 p-4">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold tabular-nums">{trend.current}</span>
        <span className="text-sm text-muted-foreground">
          evento{trend.current === 1 ? "" : "s"} no período
        </span>
      </div>
      <div className={`flex items-center gap-1.5 text-sm font-medium ${color}`}>
        <Icon className="h-4 w-4" />
        {trend.deltaPct > 0 ? "+" : ""}
        {trend.deltaPct}% vs. média ({fmt1(trend.avgPrevious)})
      </div>
      <p className="text-xs text-muted-foreground sm:ml-auto">
        Comparado com a média dos 4 períodos anteriores
      </p>
    </Card>
  );
}
