import { NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { getTodayDate } from "@/lib/datetime/timezone";
import { sendResumoFimDiaGestao } from "@/lib/resumo-diario-gestao/send-fim";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

/** Resumo do FIM do dia (como o dia correu) no WhatsApp da Yasmin. Roda às 18h de Cuiabá. */
export async function GET(req: Request) {
  const expected = process.env.CRON_SECRET;
  const auth = req.headers.get("authorization");
  if (!expected || auth !== `Bearer ${expected}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServiceRoleClient();
  const today = getTodayDate();

  const { data: existing } = await supabase
    .from("cron_runs")
    .select("ran_at")
    .eq("job_name", "resumo-fim-dia-gestao")
    .eq("run_date", today)
    .maybeSingle();
  if (existing) {
    return NextResponse.json({ skipped: true, reason: "already ran today" });
  }

  await supabase.from("cron_runs").insert({ job_name: "resumo-fim-dia-gestao", run_date: today });

  const result = await sendResumoFimDiaGestao();
  return NextResponse.json(result);
}
