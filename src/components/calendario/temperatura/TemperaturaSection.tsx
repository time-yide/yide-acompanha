import { getTemperaturaForCoordinator, type TempPeriod } from "@/lib/calendario/temperatura";
import { DiasMaisCheios } from "./DiasMaisCheios";
import { CargaPorPessoa } from "./CargaPorPessoa";
import { HorariosDePico } from "./HorariosDePico";
import { Tendencia } from "./Tendencia";

export async function TemperaturaSection({
  coordinatorId,
  refDate,
  period,
}: {
  coordinatorId: string;
  refDate: Date;
  period: TempPeriod;
}) {
  // Nomes do time já vêm no resultado cacheado (antes era 1 consulta extra
  // fora do cache a cada visita).
  const { temperatura, trend, nomes } = await getTemperaturaForCoordinator(
    coordinatorId,
    refDate,
    period,
  );

  // Layout: tendência numa faixa compacta no topo; embaixo, à esquerda os dois
  // gráficos de barras empilhados e à direita o mapa de calor (o mais alto).
  // Assim nenhum card estica pra acompanhar a altura do vizinho e sobra buraco.
  return (
    <div className="space-y-3">
      <Tendencia trend={trend} />
      <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
        <div className="min-w-0 space-y-3">
          <DiasMaisCheios byWeekday={temperatura.byWeekday} />
          <CargaPorPessoa byPerson={temperatura.byPerson} nomes={nomes} />
        </div>
        <div className="min-w-0">
          <HorariosDePico peakByHour={temperatura.peakByHour} />
        </div>
      </div>
    </div>
  );
}
