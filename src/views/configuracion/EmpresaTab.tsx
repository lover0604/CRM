import { Card, SectionTitle, Field, TextInput, PrimaryButton } from "@/components/ui-primitives";

export function EmpresaTab() {
  return (
    <Card>
      <SectionTitle title="Empresa" subtitle="Datos de tu organización" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Razón social">
          <TextInput placeholder="Mi Empresa S.A.S." />
        </Field>
        <Field label="NIT">
          <TextInput placeholder="900.000.000-0" />
        </Field>
        <Field label="Industria">
          <TextInput placeholder="Consumo masivo" />
        </Field>
        <Field label="País">
          <TextInput placeholder="Colombia" />
        </Field>
      </div>
      <div className="flex justify-end mt-6">
        <PrimaryButton>Guardar cambios</PrimaryButton>
      </div>
    </Card>
  );
}
