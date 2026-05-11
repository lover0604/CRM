import { createFileRoute } from "@tanstack/react-router";
import { Megaphone, Plus } from "lucide-react";
import { Card, PageHeader, PrimaryButton, EmptyState } from "@/components/ui-primitives";

export const Route = createFileRoute("/campanas")({
  head: () => ({ meta: [{ title: "Campañas · Enlace CRM" }] }),
  component: CampanasPage,
});

const TABS = ["Todas", "Activas", "Programadas", "Finalizadas"];

function CampanasPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Campañas"
        subtitle="Crea, programa y monitorea tus campañas multicanal."
        actions={
          <PrimaryButton>
            <Plus className="size-4" /> Nueva campaña
          </PrimaryButton>
        }
      />

      <div className="flex gap-2 flex-wrap">
        {TABS.map((t, i) => (
          <button
            key={t}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              i === 0
                ? "bg-primary/15 text-primary border border-primary/30"
                : "surface-2 text-muted-foreground hover:text-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <Card>
        <EmptyState
          icon={Megaphone}
          title="Aún no hay campañas"
          description="Lanza tu primera campaña para llegar a tus clientes por WhatsApp, email o app."
          action={
            <PrimaryButton>
              <Plus className="size-4" /> Crear campaña
            </PrimaryButton>
          }
        />
      </Card>
    </div>
  );
}
