import { useState } from "react";
import { Card, SectionTitle } from "@/components/ui-primitives";

export function NotificacionesTab() {
  const items = [
    { label: "Resumen diario por correo", desc: "Recibe un resumen cada mañana" },
    { label: "Alertas de campañas", desc: "Cuando una campaña inicia o termina" },
    { label: "Nuevos miembros del equipo", desc: "Cuando se une alguien nuevo" },
    { label: "Reportes semanales", desc: "Cada lunes a las 9am" },
  ];
  return (
    <Card>
      <SectionTitle
        title="Notificaciones"
        subtitle="Elige qué quieres recibir y por qué canal."
      />
      <div className="divide-y divide-border">
        {items.map((it) => (
          <label
            key={it.label}
            className="flex items-center justify-between py-4 cursor-pointer"
          >
            <div>
              <div className="font-medium text-sm">{it.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{it.desc}</div>
            </div>
            <Toggle />
          </label>
        ))}
      </div>
    </Card>
  );
}

function Toggle() {
  const [on, setOn] = useState(true);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      className={`relative w-11 h-6 rounded-full transition ${
        on ? "bg-primary" : "bg-input"
      }`}
    >
      <span
        className={`absolute top-0.5 size-5 rounded-full bg-background transition ${
          on ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );
}
