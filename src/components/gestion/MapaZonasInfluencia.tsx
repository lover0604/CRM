import { useMemo } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { Card, SectionTitle } from "@/components/ui-primitives";
import { useGestionContext } from "./GestionContext";
import "leaflet/dist/leaflet.css";

// Definición de tipos de entorno
type Entorno = "Zona Deportiva" | "Zona Escolar" | "Zona Residencial";

interface PuntoVenta {
  id: number;
  nombre: string;
  lat: number;
  lng: number;
  entorno: Entorno;
  ciudad: string;
}

// Datos dummy realistas en Colombia
const puntosDeVenta: PuntoVenta[] = [
  // BOGOTÁ
  { id: 1, nombre: "Estadio El Campín", lat: 4.6458, lng: -74.0775, entorno: "Zona Deportiva", ciudad: "Bogotá" },
  { id: 2, nombre: "Colegio San Bartolomé", lat: 4.5960, lng: -74.0750, entorno: "Zona Escolar", ciudad: "Bogotá" },
  { id: 3, nombre: "Supermercado Cedritos", lat: 4.7300, lng: -74.0300, entorno: "Zona Residencial", ciudad: "Bogotá" },
  { id: 4, nombre: "Canchas Salitre", lat: 4.6530, lng: -74.0850, entorno: "Zona Deportiva", ciudad: "Bogotá" },
  { id: 5, nombre: "Liceo Francés", lat: 4.6650, lng: -74.0530, entorno: "Zona Escolar", ciudad: "Bogotá" },
  { id: 6, nombre: "Barrio Chapinero Alto", lat: 4.6460, lng: -74.0600, entorno: "Zona Residencial", ciudad: "Bogotá" },

  // MEDELLÍN
  { id: 7, nombre: "Estadio Atanasio Girardot", lat: 6.2560, lng: -75.5900, entorno: "Zona Deportiva", ciudad: "Medellín" },
  { id: 8, nombre: "Colegio San Ignacio", lat: 6.2480, lng: -75.5720, entorno: "Zona Escolar", ciudad: "Medellín" },
  { id: 9, nombre: "Barrio El Poblado", lat: 6.2080, lng: -75.5670, entorno: "Zona Residencial", ciudad: "Medellín" },
  { id: 10, nombre: "Unidad Deportiva Belén", lat: 6.2300, lng: -75.5980, entorno: "Zona Deportiva", ciudad: "Medellín" },
  { id: 11, nombre: "Instituto San Carlos", lat: 6.2400, lng: -75.6050, entorno: "Zona Escolar", ciudad: "Medellín" },

  // CALI
  { id: 12, nombre: "Estadio Pascual Guerrero", lat: 3.4290, lng: -76.5400, entorno: "Zona Deportiva", ciudad: "Cali" },
  { id: 13, nombre: "Colegio Berchmans", lat: 3.3600, lng: -76.5300, entorno: "Zona Escolar", ciudad: "Cali" },
  { id: 14, nombre: "Barrio Ciudad Jardín", lat: 3.3700, lng: -76.5300, entorno: "Zona Residencial", ciudad: "Cali" },
  { id: 15, nombre: "Canchas Panamericanas", lat: 3.4250, lng: -76.5350, entorno: "Zona Deportiva", ciudad: "Cali" },
  { id: 16, nombre: "Colegio Santa Librada", lat: 3.4400, lng: -76.5350, entorno: "Zona Escolar", ciudad: "Cali" },
];

export function MapaZonasInfluencia() {
  const { marca, uom, setMarca, setUom, ciudad, setCiudad } = useGestionContext();

  // Filtrar por ciudad si no es "Todas"
  const puntosFiltrados = useMemo(() => {
    return puntosDeVenta.filter(p => ciudad === "Todas" || p.ciudad === ciudad);
  }, [ciudad]);

  // Coordenadas centrales de Colombia o la ciudad seleccionada
  const centerPosition: [number, number] = useMemo(() => {
    if (ciudad === "Bogotá") return [4.6458, -74.0775];
    if (ciudad === "Medellín") return [6.2518, -75.5636];
    if (ciudad === "Cali") return [3.4516, -76.5320];
    return [4.5709, -74.2973]; // Centro Colombia
  }, [ciudad]);

  const zoomLevel = ciudad === "Todas" ? 6 : 12;

  // Determinar colores base para los entornos
  const getEntornoColor = (entorno: Entorno) => {
    switch (entorno) {
      case "Zona Deportiva": return "#ef4444"; // Red
      case "Zona Escolar": return "#eab308"; // Yellow
      case "Zona Residencial": return "#3b82f6"; // Blue
      default: return "#22c55e"; // Green
    }
  };

  // Lógica de Calor/Hotspots
  // Si filtro por "Jet" (Chocolatinas) o UOM "Paquete", brilla "Zona Escolar"
  // Si filtro por "Cerveza", brilla "Zona Deportiva"
  // Si filtro por "Canasta Básica", brilla "Zona Residencial"
  const getPointStyle = (entorno: Entorno) => {
    const isChocolatinas = marca === "Jet" || marca === "Burbuja" || uom === "Paquete";
    const isBebidas = marca === "Cerveza Aguila";
    const isCanastaBasica = marca === "Canasta Básica";

    let isHotspot = false;
    let isDimmed = false;

    if (isChocolatinas || isBebidas || isCanastaBasica) {
      if (isChocolatinas && entorno === "Zona Escolar") isHotspot = true;
      else if (isBebidas && entorno === "Zona Deportiva") isHotspot = true;
      else if (isCanastaBasica && entorno === "Zona Residencial") isHotspot = true;
      else isDimmed = true;
    }

    return {
      radius: isHotspot ? 18 : isDimmed ? 5 : 8,
      fillColor: getEntornoColor(entorno),
      color: isHotspot ? "#ffffff" : getEntornoColor(entorno),
      weight: isHotspot ? 2 : 1,
      fillOpacity: isHotspot ? 0.9 : isDimmed ? 0.3 : 0.7,
    };
  };

  const handlePointClick = (entorno: Entorno, puntoCiudad: string) => {
    setCiudad(puntoCiudad);
    
    // Sincronización Automática: Actualizar filtros basado en la zona
    if (entorno === "Zona Escolar") {
      setMarca("Jet"); // Chocolatinas
      setUom("Paquete");
    } else if (entorno === "Zona Deportiva") {
      setMarca("Cerveza Aguila");
      setUom("Todas");
    } else if (entorno === "Zona Residencial") {
      setMarca("Canasta Básica");
      setUom("Bolsa");
    }
  };

  return (
    <Card className="flex flex-col gap-4 overflow-hidden">
      <div className="p-6 pb-0">
        <SectionTitle 
          title="Mapa de Zonas de Influencia" 
          subtitle="Clústeres por entorno y hotspots dinámicos" 
        />
        <div className="flex gap-4 mt-4 text-xs font-medium text-muted-foreground">
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span> Zona Deportiva (Bebidas)</div>
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span> Zona Escolar (Confitería)</div>
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500 inline-block"></span> Zona Residencial (Canasta Básica)</div>
        </div>
      </div>
      
      <div className="w-full h-[500px] z-0">
        {/* Usamos key en MapContainer para forzar el re-render cuando cambia el centro o zoom */}
        <MapContainer 
          key={`${ciudad}-${centerPosition[0]}`}
          center={centerPosition} 
          zoom={zoomLevel} 
          scrollWheelZoom={false}
          className="w-full h-full"
        >
          {/* Dark Mode CartoDB Map */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
          {puntosFiltrados.map(punto => {
            const style = getPointStyle(punto.entorno);
            return (
              <CircleMarker
                key={punto.id}
                center={[punto.lat, punto.lng]}
                radius={style.radius}
                fillColor={style.fillColor}
                color={style.color}
                weight={style.weight}
                fillOpacity={style.fillOpacity}
                eventHandlers={{
                  click: () => handlePointClick(punto.entorno, punto.ciudad)
                }}
              >
                <Popup className="text-sm">
                  <div className="font-bold text-gray-900">{punto.nombre}</div>
                  <div className="text-gray-600">{punto.entorno}</div>
                  <div className="text-gray-500 text-xs mt-1">
                    Click para sincronizar filtros
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
    </Card>
  );
}
