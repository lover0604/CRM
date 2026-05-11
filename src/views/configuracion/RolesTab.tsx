import { useState } from "react";
import { Shield, Plus, Trash2, Check } from "lucide-react";
import {
  Card,
  PrimaryButton,
  GhostButton,
  Field,
  TextInput,
  SectionTitle,
} from "@/components/ui-primitives";

const ALL_PERMISSIONS = [
  { key: "dashboard.view", label: "Ver dashboard" },
  { key: "gestion.view", label: "Ver gestión" },
  { key: "gestion.edit", label: "Editar gestión" },
  { key: "campanas.view", label: "Ver campañas" },
  { key: "campanas.create", label: "Crear campañas" },
  { key: "analitica.view", label: "Ver analítica" },
  { key: "analitica.export", label: "Exportar reportes" },
  { key: "usuarios.manage", label: "Administrar usuarios" },
  { key: "roles.manage", label: "Administrar roles" },
  { key: "config.manage", label: "Configuración general" },
];

type Role = {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  members: string[];
};

const TEAM_MEMBERS = [
  "admin@enlace.co",
  "ana.lopez@enlace.co",
  "carlos.gomez@enlace.co",
  "maria.ruiz@enlace.co",
];

export function RolesTab() {
  const [roles, setRoles] = useState<Role[]>([
    {
      id: "r-admin",
      name: "Administrador",
      description: "Acceso total a la plataforma",
      permissions: ALL_PERMISSIONS.map((p) => p.key),
      members: ["admin@enlace.co"],
    },
    {
      id: "r-editor",
      name: "Editor de campañas",
      description: "Puede crear y editar campañas",
      permissions: ["dashboard.view", "campanas.view", "campanas.create", "analitica.view"],
      members: [],
    },
    {
      id: "r-viewer",
      name: "Solo lectura",
      description: "Visualiza información pero no edita",
      permissions: ["dashboard.view", "gestion.view", "campanas.view", "analitica.view"],
      members: [],
    },
  ]);
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const editing = roles.find((r) => r.id === editingId) ?? null;

  function handleCreate(data: Omit<Role, "id">) {
    setRoles((rs) => [...rs, { ...data, id: `r-${Date.now()}` }]);
    setCreating(false);
  }
  function handleUpdate(updated: Role) {
    setRoles((rs) => rs.map((r) => (r.id === updated.id ? updated : r)));
    setEditingId(null);
  }
  function handleDelete(id: string) {
    setRoles((rs) => rs.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-start justify-between mb-6 gap-4">
          <div>
            <SectionTitle
              title="Roles y permisos"
              subtitle="Crea roles personalizados y asigna miembros del equipo."
            />
          </div>
          <PrimaryButton onClick={() => setCreating(true)}>
            <Plus className="size-4" /> Nuevo rol
          </PrimaryButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {roles.map((role) => (
            <div
              key={role.id}
              className="surface-2 rounded-2xl p-5 flex flex-col gap-3 hover:border-primary/40 transition"
            >
              <div className="flex items-start justify-between">
                <div className="size-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                  <Shield className="size-5" />
                </div>
                <button
                  onClick={() => handleDelete(role.id)}
                  className="text-muted-foreground hover:text-destructive transition p-1"
                  aria-label="Eliminar"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div>
                <div className="font-semibold">{role.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {role.description}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {role.permissions.slice(0, 3).map((p) => (
                  <span
                    key={p}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20"
                  >
                    {ALL_PERMISSIONS.find((x) => x.key === p)?.label ?? p}
                  </span>
                ))}
                {role.permissions.length > 3 && (
                  <span className="text-[10px] px-2 py-0.5 rounded-md surface text-muted-foreground">
                    +{role.permissions.length - 3} más
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  {role.members.length} miembro{role.members.length === 1 ? "" : "s"}
                </span>
                <button
                  onClick={() => setEditingId(role.id)}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Editar
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {(creating || editing) && (
        <RoleEditor
          initial={editing ?? undefined}
          onCancel={() => {
            setCreating(false);
            setEditingId(null);
          }}
          onSubmit={(data) => {
            if (editing) handleUpdate({ ...editing, ...data });
            else handleCreate(data);
          }}
        />
      )}
    </div>
  );
}

function RoleEditor({
  initial,
  onCancel,
  onSubmit,
}: {
  initial?: Role;
  onCancel: () => void;
  onSubmit: (data: Omit<Role, "id">) => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [permissions, setPermissions] = useState<string[]>(initial?.permissions ?? []);
  const [members, setMembers] = useState<string[]>(initial?.members ?? []);

  function togglePerm(key: string) {
    setPermissions((p) => (p.includes(key) ? p.filter((x) => x !== key) : [...p, key]));
  }
  function toggleMember(email: string) {
    setMembers((m) => (m.includes(email) ? m.filter((x) => x !== email) : [...m, email]));
  }

  return (
    <Card>
      <SectionTitle
        title={initial ? "Editar rol" : "Crear nuevo rol"}
        subtitle="Define el nombre, los permisos y asigna miembros."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Nombre del rol">
          <TextInput
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Coordinador regional"
          />
        </Field>
        <Field label="Descripción">
          <TextInput
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Breve descripción"
          />
        </Field>
      </div>

      <div className="mt-6">
        <div className="text-sm font-semibold mb-3">Permisos</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {ALL_PERMISSIONS.map((p) => {
            const on = permissions.includes(p.key);
            return (
              <button
                key={p.key}
                onClick={() => togglePerm(p.key)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition border ${
                  on
                    ? "bg-primary/10 border-primary/40 text-foreground"
                    : "surface-2 border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <span
                  className={`size-5 rounded-md flex items-center justify-center transition ${
                    on ? "bg-primary text-primary-foreground" : "surface border border-border"
                  }`}
                >
                  {on && <Check className="size-3.5" strokeWidth={3} />}
                </span>
                <span className="font-medium">{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm font-semibold mb-3">Asignar miembros</div>
        <div className="flex flex-wrap gap-2">
          {TEAM_MEMBERS.map((email) => {
            const on = members.includes(email);
            return (
              <button
                key={email}
                onClick={() => toggleMember(email)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition border ${
                  on
                    ? "bg-primary/15 border-primary/40 text-primary"
                    : "surface-2 border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {email}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-8">
        <GhostButton onClick={onCancel}>Cancelar</GhostButton>
        <PrimaryButton
          onClick={() => onSubmit({ name, description, permissions, members })}
        >
          {initial ? "Guardar cambios" : "Crear rol"}
        </PrimaryButton>
      </div>
    </Card>
  );
}
