import { createFileRoute, redirect } from "@tanstack/react-router";
import { ArrowRight, Lock, User } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Field, TextInput, PrimaryButton } from "@/components/ui-primitives";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Iniciar sesión · Enlace CRM" }] }),
  beforeLoad: () => {
    const isAuth = localStorage.getItem("auth") === "true";
    if (isAuth) {
      throw redirect({ to: "/" });
    }
  },
  component: LoginPage,
});

export function LoginPage() {
  const { login } = useAuth();
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(usuario, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-background">
      <div className="w-full max-w-md surface border border-border rounded-2xl p-8 lg:p-10 animate-slide-up shadow-2xl shadow-black/50">
        <div className="flex justify-center mb-8">
          <Logo size="lg" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-center text-foreground">
          Acceso al Sistema
        </h1>
        <p className="text-muted-foreground text-sm mt-2 text-center">
          Ingresa tus credenciales de administrador.
        </p>

        <form
          className="mt-8 space-y-6"
          onSubmit={handleSubmit}
        >
          <Field label="Usuario">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <TextInput 
                type="text" 
                placeholder="Ej: admin" 
                className="pl-10" 
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
              />
            </div>
          </Field>

          <Field label="Contraseña">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <TextInput 
                type="password" 
                placeholder="••••••••" 
                className="pl-10" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </Field>

          <PrimaryButton type="submit" className="w-full !py-3.5 !text-base mt-2">
            Iniciar sesión <ArrowRight className="size-4" />
          </PrimaryButton>
        </form>

        <div className="text-xs text-muted-foreground text-center mt-8 pt-6 border-t border-border">
          Enlace CRM © {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
}
