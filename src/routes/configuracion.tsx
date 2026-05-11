import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shield, User, Building2, Bell } from "lucide-react";
import { Card, PageHeader } from "@/components/ui-primitives";

import { PerfilTab } from "@/views/configuracion/PerfilTab";
import { EmpresaTab } from "@/views/configuracion/EmpresaTab";
import { RolesTab } from "@/views/configuracion/RolesTab";
import { NotificacionesTab } from "@/views/configuracion/NotificacionesTab";

export const Route = createFileRoute("/configuracion")({
  head: () => ({ meta: [{ title: "Configuración · Enlace CRM" }] }),
  component: ConfiguracionPage,
});

const TABS = [
  { key: "perfil", label: "Perfil", icon: User },
  { key: "empresa", label: "Empresa", icon: Building2 },
  { key: "roles", label: "Roles y permisos", icon: Shield },
  { key: "notificaciones", label: "Notificaciones", icon: Bell },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function ConfiguracionPage() {
  const [tab, setTab] = useState<TabKey>("roles");
  return (
    <div className="space-y-6">
      <PageHeader
        title="Configuración"
        subtitle="Administra tu cuenta, tu empresa y los permisos del equipo."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <Card className="!p-3 h-fit">
          <nav className="flex flex-col gap-1">
            {TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition text-left ${
                    active
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                  }`}
                >
                  <t.icon className="size-4" />
                  <span className="font-medium">{t.label}</span>
                </button>
              );
            })}
          </nav>
        </Card>

        <div>
          {tab === "perfil" && <PerfilTab />}
          {tab === "empresa" && <EmpresaTab />}
          {tab === "roles" && <RolesTab />}
          {tab === "notificaciones" && <NotificacionesTab />}
        </div>
      </div>
    </div>
  );
}
