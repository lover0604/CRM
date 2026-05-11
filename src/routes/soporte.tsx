import { createFileRoute } from "@tanstack/react-router";
import { LifeBuoy, Mail, MessageCircle, FileText } from "lucide-react";
import { Card, PageHeader, PrimaryButton, Field, TextInput } from "@/components/ui-primitives";

export const Route = createFileRoute("/soporte")({
  head: () => ({ meta: [{ title: "Soporte · Enlace CRM" }] }),
  component: SoportePage,
});

const CHANNELS = [
  { icon: MessageCircle, title: "Chat en vivo", desc: "Lun–Vie · 8am a 6pm" },
  { icon: Mail, title: "Correo", desc: "soporte@enlace.co" },
  { icon: FileText, title: "Centro de ayuda", desc: "Guías y documentación" },
];

function SoportePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Soporte"
        subtitle="Estamos aquí para ayudarte. Elige un canal o envíanos tu consulta."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CHANNELS.map((c) => (
          <Card key={c.title}>
            <div className="size-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-3">
              <c.icon className="size-5" />
            </div>
            <div className="font-semibold">{c.title}</div>
            <div className="text-xs text-muted-foreground mt-1">{c.desc}</div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="size-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
            <LifeBuoy className="size-5" />
          </div>
          <div>
            <h3 className="font-semibold">Crear ticket</h3>
            <p className="text-xs text-muted-foreground">
              Tiempo de respuesta promedio: 2 horas
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Asunto">
            <TextInput placeholder="Resumen breve" />
          </Field>
          <Field label="Categoría">
            <TextInput placeholder="Facturación, técnico, otro…" />
          </Field>
          <div className="md:col-span-2">
            <Field label="Descripción">
              <textarea
                rows={5}
                placeholder="Cuéntanos qué está pasando…"
                className="w-full px-4 py-3 rounded-xl bg-input border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
              />
            </Field>
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <PrimaryButton>Enviar ticket</PrimaryButton>
        </div>
      </Card>
    </div>
  );
}
