import { Card, SectionTitle, Field, TextInput, PrimaryButton } from "@/components/ui-primitives";

export function PerfilTab() {
  return (
    <Card>
      <SectionTitle title="Perfil" subtitle="Información personal del usuario" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Nombre completo">
          <TextInput placeholder="Tu nombre" />
        </Field>
        <Field label="Correo">
          <TextInput type="email" placeholder="tu@correo.co" />
        </Field>
        <Field label="Cargo">
          <TextInput placeholder="Brand Manager" />
        </Field>
        <Field label="Teléfono">
          <TextInput placeholder="+57 300 000 0000" />
        </Field>
      </div>
      <div className="flex justify-end mt-6">
        <PrimaryButton>Guardar cambios</PrimaryButton>
      </div>
    </Card>
  );
}
