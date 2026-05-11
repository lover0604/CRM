import { Card } from "@/components/ui-primitives";
import { TrendingUp, Target, Presentation, Percent } from "lucide-react";

export function PanelMetricas() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="flex items-center gap-4 !p-5">
        <div className="size-12 rounded-full surface-2 flex items-center justify-center text-primary">
          <Target className="size-6" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground font-medium">Dist. Numérica</p>
          <p className="text-2xl font-bold">68%</p>
        </div>
      </Card>

      <Card className="flex items-center gap-4 !p-5">
        <div className="size-12 rounded-full surface-2 flex items-center justify-center text-primary">
          <Presentation className="size-6" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground font-medium">Impacto POP</p>
          <p className="text-2xl font-bold">42%</p>
        </div>
      </Card>

      <Card className="flex items-center gap-4 !p-5">
        <div className="size-12 rounded-full surface-2 flex items-center justify-center text-primary">
          <Percent className="size-6" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground font-medium">Promociones Activas</p>
          <p className="text-2xl font-bold">12</p>
        </div>
      </Card>

      <Card className="flex items-center gap-4 !p-5">
        <div className="size-12 rounded-full surface-2 flex items-center justify-center text-primary">
          <TrendingUp className="size-6" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground font-medium">Atractores Venta</p>
          <p className="text-2xl font-bold">+15%</p>
        </div>
      </Card>
    </div>
  );
}
