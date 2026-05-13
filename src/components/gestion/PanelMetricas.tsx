import { Card } from "@/components/ui-primitives";
import { TrendingUp, Target, Presentation, Package, Percent } from "lucide-react";

export function PanelMetricas() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      {/* Tarjeta de Volumen (Nueva) */}
      <Card className="flex flex-col justify-center gap-2 !p-4 border-primary/20 bg-primary/5">
        <div className="flex items-center gap-2 text-primary">
          <Package className="size-4" />
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider">Cantidad de Ventas (Sell-Out)</p>
        </div>
        <p className="text-2xl font-bold text-primary-foreground">28,450 <span className="text-sm font-normal text-muted-foreground">Unds</span></p>
      </Card>

      <Card className="flex items-center gap-4 !p-4">
        <div className="size-10 rounded-full surface-2 flex items-center justify-center text-primary">
          <Target className="size-5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Dist. Numérica</p>
          <p className="text-xl font-bold">68%</p>
        </div>
      </Card>

      <Card className="flex items-center gap-4 !p-4">
        <div className="size-10 rounded-full surface-2 flex items-center justify-center text-primary">
          <Presentation className="size-5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Impacto POP</p>
          <p className="text-xl font-bold">42%</p>
        </div>
      </Card>

      <Card className="flex items-center gap-4 !p-4">
        <div className="size-10 rounded-full surface-2 flex items-center justify-center text-primary">
          <Percent className="size-5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Promociones</p>
          <p className="text-xl font-bold">12</p>
        </div>
      </Card>

      <Card className="flex items-center gap-4 !p-4">
        <div className="size-10 rounded-full surface-2 flex items-center justify-center text-primary">
          <TrendingUp className="size-5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Atractores</p>
          <p className="text-xl font-bold">+15%</p>
        </div>
      </Card>
    </div>
  );
}
