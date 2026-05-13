import { Card, SectionTitle } from "@/components/ui-primitives";
import { Filter } from "lucide-react";
import { useGestionContext } from "./GestionContext";

export function FiltrosAvanzados() {
  const {
    marca, setMarca,
    uom, setUom,
    sku, setSku,
    departamento, setDepartamento,
    ciudad, setCiudad,
    sector, setSector,
    estrato, setEstrato,
    tipoTienda, setTipoTienda
  } = useGestionContext();

  const skus = [
    { value: "101050", label: "101050", uom: "Paquete" },
    { value: "202010", label: "202010", uom: "Display" },
    { value: "303020", label: "303020", uom: "Taco" },
    { value: "404030", label: "404030", uom: "Bolsa" },
    { value: "505040", label: "505040", uom: "Paquete" },
  ];

  const filteredSkus = uom === "Todas" ? skus : skus.filter(s => s.uom === uom);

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
              <span className="text-muted-foreground mb-1 block">Marca</span>
              <select 
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" 
                value={marca}
                onChange={(e) => setMarca(e.target.value)}
              >
                <option value="Todas">Todas</option>
                <option value="Jet">Jet</option>
                <option value="Jumbo">Jumbo</option>
                <option value="Festival">Festival</option>
                <option value="Burbuja">Burbuja</option>
                <option value="Cerveza Aguila">Cerveza Aguila</option>
                <option value="Canasta Básica">Canasta Básica</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">UOM</span>
              <select 
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" 
                value={uom}
                onChange={(e) => {
                  setUom(e.target.value);
                  setSku("Todos"); // Reset SKU when UOM changes
                }}
              >
                <option value="Todas">Todas</option>
                <option value="Bolsa">Bolsa</option>
                <option value="Caja">Caja</option>
                <option value="Display">Display</option>
                <option value="Paquete">Paquete</option>
                <option value="Taco">Taco</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">SKU</span>
              <select 
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
              >
                <option value="Todos">Todos</option>
                {filteredSkus.map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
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
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Departamento</span>
              <select 
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" 
                value={departamento}
                onChange={(e) => setDepartamento(e.target.value)}
              >
                <option value="Todos">Todos</option>
                <option value="Antioquia">Antioquia</option>
                <option value="Valle del Cauca">Valle del Cauca</option>
                <option value="Cundinamarca">Cundinamarca</option>
                <option value="Atlántico">Atlántico</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Ciudad</span>
              <select 
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" 
                value={ciudad}
                onChange={(e) => setCiudad(e.target.value)}
              >
                <option value="Todas">Todas</option>
                <option value="Bogotá">Bogotá</option>
                <option value="Medellín">Medellín</option>
                <option value="Cali">Cali</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Sector</span>
              <select 
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" 
                value={sector}
                onChange={(e) => setSector(e.target.value)}
              >
                <option value="Todos">Todos</option>
                <option value="Norte">Norte</option>
                <option value="Sur">Sur</option>
                <option value="Oriente">Oriente</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Estrato</span>
              <select 
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" 
                value={estrato}
                onChange={(e) => setEstrato(e.target.value)}
              >
                <option value="Todos">Todos</option>
                <option value="1-2">1 - 2</option>
                <option value="3-4">3 - 4</option>
                <option value="5-6">5 - 6</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground mb-1 block">Tipo Tienda</span>
              <select 
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" 
                value={tipoTienda}
                onChange={(e) => setTipoTienda(e.target.value)}
              >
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
