import { createFileRoute, redirect } from "@tanstack/react-router";
import {
  TrendingUp,
  Users,
  ShoppingBag,
  Megaphone,
  ArrowUpRight,
  Plus,
} from "lucide-react";
import { Card, PageHeader, PrimaryButton, SectionTitle, EmptyState } from "@/components/ui-primitives";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · CRM" },
      { name: "description", content: "Resumen general de tu operación en CRM." },
    ],
  }),
  beforeLoad: () => {
    const isAuth = localStorage.getItem("auth") === "true";
    if (!isAuth) {
      throw redirect({ to: "/login" });
    }
  },
  component: DashboardPage,
});

const STATS = [
  { label: "Ventas hoy", value: "—", delta: "—", icon: ShoppingBag },
  { label: "Clientes activos", value: "—", delta: "—", icon: Users },
  { label: "Campañas vivas", value: "—", delta: "—", icon: Megaphone },
  { label: "Conversión", value: "—", delta: "—", icon: TrendingUp },
];

function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <PageHeader
        title="Dashboard"
        subtitle="Resumen general de tu operación. Conecta tus datos para ver métricas en vivo."
        actions={
          <PrimaryButton>
            <Plus className="size-4" /> Nueva acción
          </PrimaryButton>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <Card key={s.label}>
            <div className="flex items-start justify-between mb-3">
              <div className="size-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                <s.icon className="size-5" />
              </div>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <ArrowUpRight className="size-3" /> {s.delta}
              </span>
            </div>
            <div className="text-3xl font-bold tracking-tight">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 min-h-80">
          <SectionTitle title="Ventas semanales" subtitle="Conecta tu fuente de datos" />
          <div className="h-64 rounded-xl border border-dashed border-border flex items-center justify-center text-sm text-muted-foreground">
            Gráfico aquí
          </div>
        </Card>
        <Card className="min-h-80">
          <SectionTitle title="Canales top" subtitle="Últimas 24 horas" />
          <div className="h-64 rounded-xl border border-dashed border-border flex items-center justify-center text-sm text-muted-foreground">
            Gráfico aquí
          </div>
        </Card>
      </div>

      <EmptyState
        icon={Megaphone}
        title="Sin actividad reciente"
        description="Cuando tengas movimientos en tus campañas o clientes, aparecerán aquí."
      />
    </div>
  );
}
