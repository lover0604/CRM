import { Card, SectionTitle } from "@/components/ui-primitives";
import { Filter, MapPin, Package } from "lucide-react";

export function FiltrosAvanzados() {
  return (
    <Card className="flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-border pb-4">
        <Filter className="size-5 text-primary" />
        <h2 className="text-lg font-semibold">Filtros de Análisis</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Árbol de Producto */}
        <div className="space-y-4">
          <SectionTitle 
            title="Árbol de Producto" 
            subtitle="Filtrar por jerarquía de catálogo" 
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Categoría</span>
              <select className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" defaultValue="Dulces">
                <option value="Todas">Todas</option>
                <option value="Dulces">Dulces</option>
                <option value="Bebidas">Bebidas</option>
                <option value="Snacks">Snacks</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Marca</span>
              <select className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" defaultValue="Jet">
                <option value="Todas">Todas</option>
                <option value="Jet">Jet</option>
                <option value="Jumbo">Jumbo</option>
                <option value="Burbuja">Burbuja</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">SKU</span>
              <select className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" defaultValue="Chocolatina Jet 50g">
                <option value="Todos">Todos</option>
                <option value="Chocolatina Jet 12g">Chocolatina Jet 12g</option>
                <option value="Chocolatina Jet 50g">Chocolatina Jet 50g</option>
                <option value="Burbuja Jet">Burbuja Jet</option>
              </select>
            </label>
          </div>
        </div>

        {/* Geografía y Demografía */}
        <div className="space-y-4">
          <SectionTitle 
            title="Geografía y Demografía" 
            subtitle="Segmentación de puntos de venta" 
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Ciudad</span>
              <select className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" defaultValue="Cali">
                <option value="Bogota">Bogotá</option>
                <option value="Medellin">Medellín</option>
                <option value="Cali">Cali</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Sector</span>
              <select className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" defaultValue="Sur">
                <option value="Todos">Todos</option>
                <option value="Norte">Norte</option>
                <option value="Sur">Sur</option>
                <option value="Oriente">Oriente</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Estrato</span>
              <select className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" defaultValue="3-4">
                <option value="Todos">Todos</option>
                <option value="1-2">1 - 2</option>
                <option value="3-4">3 - 4</option>
                <option value="5-6">5 - 6</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Tipo Tienda</span>
              <select className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" defaultValue="Minimercado">
                <option value="Todas">Todas</option>
                <option value="Tienda de barrio">Tienda de barrio</option>
                <option value="Minimercado">Minimercado</option>
                <option value="Supermercado">Supermercado</option>
              </select>
            </label>
          </div>
        </div>
      </div>
    </Card>
  );
}
