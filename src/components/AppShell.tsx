import { Link, Outlet, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Store,
  Megaphone,
  BarChart3,
  LifeBuoy,
  Settings,
  Bell,
  Search,
} from "lucide-react";
import { Logo } from "./Logo";
import { useAuth } from "@/hooks/useAuth";
import { LogOut } from "lucide-react";

const NAV_PLATFORM = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, badge: null },
  { to: "/gestion", label: "Gestión", icon: Store, badge: null },
  { to: "/campanas", label: "Campañas", icon: Megaphone, badge: 4 },
  { to: "/analitica", label: "Analítica", icon: BarChart3, badge: null },
] as const;

const NAV_SYSTEM = [
  { to: "/soporte", label: "Soporte", icon: LifeBuoy },
  { to: "/configuracion", label: "Configuración", icon: Settings },
] as const;

export function AppShell() {
  return (
    <div className="min-h-screen flex text-foreground">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="p-6 lg:p-10 animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

function Sidebar() {
  const location = useLocation();
  return (
    <aside className="hidden md:flex w-64 flex-col surface border-r p-4 gap-1">
      <div className="px-2 py-5">
        <Logo />
      </div>

      <SidebarSection label="Plataforma">
        {NAV_PLATFORM.map((item) => (
          <NavItem
            key={item.to}
            to={item.to}
            label={item.label}
            icon={item.icon}
            badge={item.badge}
            active={location.pathname === item.to}
          />
        ))}
      </SidebarSection>

      <SidebarSection label="Sistema" className="mt-auto">
        {NAV_SYSTEM.map((item) => (
          <NavItem
            key={item.to}
            to={item.to}
            label={item.label}
            icon={item.icon}
            active={location.pathname === item.to}
          />
        ))}
      </SidebarSection>
    </aside>
  );
}

function SidebarSection({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <div className="px-3 pt-4 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
      {children}
    </div>
  );
}

function NavItem({
  to,
  label,
  icon: Icon,
  badge,
  active,
}: {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number | null;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
        active
          ? "bg-surface-2 text-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-surface-2/60"
      }`}
    >
      {active && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-full bg-primary" />
      )}
      <Icon className={`size-4 ${active ? "text-primary" : ""}`} />
      <span className="font-medium flex-1">{label}</span>
      {badge != null && (
        <span className="text-xs text-primary font-semibold">{badge}</span>
      )}
    </Link>
  );
}

function TopBar() {
  const { logout } = useAuth();

  return (
    <header className="surface border-b px-6 py-3 flex items-center gap-4 z-10">
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <input
          placeholder="Buscar…"
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-input border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
        />
      </div>
      <button className="relative surface-2 rounded-xl p-2 hover:border-primary/50 transition">
        <Bell className="size-4" />
        <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-primary" />
      </button>
      <div className="hidden sm:flex items-center gap-3 surface-2 rounded-xl px-3 py-1.5">
        <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
          A
        </div>
        <div className="text-xs">
          <div className="font-semibold">Administrador</div>
          <div className="text-muted-foreground">admin@enlace.co</div>
        </div>
      </div>
      <button 
        onClick={logout}
        className="relative surface-2 text-destructive hover:bg-destructive/10 rounded-xl p-2 transition flex items-center gap-2"
        title="Cerrar sesión"
      >
        <LogOut className="size-4" />
      </button>
    </header>
  );
}
