import { Card } from "@/components/ui-primitives";
import { Package, Search } from "lucide-react";
import { TextInput } from "@/components/ui-primitives";

export function TablaDistribucion() {
  const mockData = [
    { sku: "101050", uom: "Paquete", producto: "Chocolatina Jet Leche", cantidad: "1,250" },
    { sku: "202010", uom: "Display", producto: "Jet Burbuja", cantidad: "840" },
    { sku: "303020", uom: "Taco", producto: "Galletas Festival Fresa", cantidad: "3,100" },
    { sku: "404030", uom: "Bolsa", producto: "Bombones BumBum", cantidad: "2,400" },
    { sku: "505040", uom: "Paquete", producto: "Wafers Jet Vainilla", cantidad: "450" },
  ];

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
        <h2 className="text-lg font-semibold">Detalle de Sell-Out por Producto</h2>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <TextInput placeholder="Buscar por producto o SKU…" className="pl-10 !py-2" />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border mt-2">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-muted-foreground text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Código SKU</th>
              <th className="text-left px-4 py-3 font-semibold">UOM</th>
              <th className="text-left px-4 py-3 font-semibold">Descripción del Producto</th>
              <th className="text-right px-4 py-3 font-semibold">Cantidad Sell-Out</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockData.map((row) => (
              <tr key={row.sku} className="hover:bg-surface-2/50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">[{row.sku}]</td>
                <td className="px-4 py-3">
                  <span className="inline-flex px-2 py-1 rounded-md text-[11px] font-medium bg-surface-2 text-muted-foreground border border-border">
                    {row.uom}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium flex items-center gap-2">
                  <Package className="size-4 text-primary" /> {row.producto}
                </td>
                <td className="px-4 py-3 text-right font-bold text-primary">{row.cantidad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
