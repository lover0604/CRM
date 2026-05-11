import { useState, useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem("auth") === "true";
  });
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("auth", String(isAuthenticated));
  }, [isAuthenticated]);

  const login = (usuario: string, pass: string) => {
    if (usuario === "admin" && pass === "admin") {
      setIsAuthenticated(true);
      localStorage.setItem("auth", "true");
      toast.success("Inicio de sesión exitoso");
      navigate({ to: "/" });
    } else {
      toast.error("Credenciales incorrectas");
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.setItem("auth", "false");
    navigate({ to: "/" });
  };

  return { isAuthenticated, login, logout };
}
