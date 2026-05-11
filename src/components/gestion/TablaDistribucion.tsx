import { Card, EmptyState } from "@/components/ui-primitives";
import { Store, MapPin, Search } from "lucide-react";
import { TextInput } from "@/components/ui-primitives";

export function TablaDistribucion() {
  const mockData = [
    { id: "101", nombre: "Minimercado La 14", ciudad: "Cali", sector: "Sur", exhibicion: "Sí", ventas: "Altas" },
    { id: "102", nombre: "Tienda El Porvenir", ciudad: "Cali", sector: "Oriente", exhibicion: "No", ventas: "Medias" },
    { id: "103", nombre: "Supermercado Superior", ciudad: "Cali", sector: "Norte", exhibicion: "Sí", ventas: "Altas" },
  ];

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
        <h2 className="text-lg font-semibold">Detalle de Puntos de Venta</h2>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <TextInput placeholder="Buscar por nombre o ID…" className="pl-10 !py-2" />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border mt-2">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-muted-foreground text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">ID</th>
              <th className="text-left px-4 py-3 font-semibold">Nombre del PDV</th>
              <th className="text-left px-4 py-3 font-semibold">Ubicación</th>
              <th className="text-center px-4 py-3 font-semibold">Exhibición POP</th>
              <th className="text-right px-4 py-3 font-semibold">Volumen Estimado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockData.map((row) => (
              <tr key={row.id} className="hover:bg-surface-2/50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">#{row.id}</td>
                <td className="px-4 py-3 font-medium flex items-center gap-2">
                  <Store className="size-4 text-primary" /> {row.nombre}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="size-3" /> {row.ciudad}, {row.sector}
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${row.exhibicion === 'Sí' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                    {row.exhibicion === 'Sí' ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-medium">{row.ventas}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
