import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Download } from "lucide-react";
import { Card, PageHeader, GhostButton, SectionTitle } from "@/components/ui-primitives";

export const Route = createFileRoute("/analitica")({
  head: () => ({ meta: [{ title: "Analítica · Enlace CRM" }] }),
  component: AnaliticaPage,
});

function AnaliticaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Analítica"
        subtitle="Métricas, tendencias y reportes de tu operación."
        actions={
          <GhostButton>
            <Download className="size-4" /> Exportar
          </GhostButton>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {["Conversión por canal", "Retención mensual", "Top productos", "Embudo de ventas"].map(
          (t) => (
            <Card key={t}>
              <SectionTitle title={t} subtitle="Sin datos conectados" />
              <div className="h-56 rounded-xl border border-dashed border-border flex items-center justify-center text-sm text-muted-foreground">
                <BarChart3 className="size-5 mr-2" /> Gráfico aquí
              </div>
            </Card>
          ),
        )}
      </div>
    </div>
  );
}
