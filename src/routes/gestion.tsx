import { createFileRoute, redirect } from "@tanstack/react-router";
import { Download, Plus } from "lucide-react";
import { PageHeader, PrimaryButton, GhostButton } from "@/components/ui-primitives";
import { FiltrosAvanzados } from "@/components/gestion/FiltrosAvanzados";
import { PanelMetricas } from "@/components/gestion/PanelMetricas";
import { GestionProvider } from "@/components/gestion/GestionContext";
import { MapaZonasInfluencia } from "@/components/gestion/MapaZonasInfluencia";

export const Route = createFileRoute("/gestion")({
  head: () => ({ meta: [{ title: "Inteligencia de Negocios · Enlace CRM" }] }),
  beforeLoad: () => {
    const isAuth = localStorage.getItem("auth") === "true";
    if (!isAuth) {
      throw redirect({ to: "/" });
    }
  },
  component: GestionPage,
});

function GestionPage() {
  return (
    <GestionProvider>
      <div className="space-y-6 animate-fade-in">
        <PageHeader
          title="Inteligencia de Negocios"
          subtitle="Analiza la distribución numérica y variables sociodemográficas en puntos de venta."
          actions={
            <>
              <GhostButton>
                <Download className="size-4" /> Exportar
              </GhostButton>
              <PrimaryButton>
                <Plus className="size-4" /> Nueva Campaña
              </PrimaryButton>
            </>
          }
        />

        {/* Componentes Modulares */}
        <div className="flex flex-col gap-6">
          <FiltrosAvanzados />
          <MapaZonasInfluencia />
          <PanelMetricas />
        </div>
      </div>
    </GestionProvider>
  );
}
