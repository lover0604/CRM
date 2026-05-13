import { createContext, useContext, useState, ReactNode } from "react";

interface GestionContextType {
  marca: string;
  setMarca: (val: string) => void;
  uom: string;
  setUom: (val: string) => void;
  sku: string;
  setSku: (val: string) => void;
  departamento: string;
  setDepartamento: (val: string) => void;
  ciudad: string;
  setCiudad: (val: string) => void;
  sector: string;
  setSector: (val: string) => void;
  estrato: string;
  setEstrato: (val: string) => void;
  tipoTienda: string;
  setTipoTienda: (val: string) => void;
}

const GestionContext = createContext<GestionContextType | undefined>(undefined);

export function GestionProvider({ children }: { children: ReactNode }) {
  const [marca, setMarca] = useState("Todas");
  const [uom, setUom] = useState("Todas");
  const [sku, setSku] = useState("Todos");
  const [departamento, setDepartamento] = useState("Todos");
  const [ciudad, setCiudad] = useState("Cali"); // Default as in FiltrosAvanzados
  const [sector, setSector] = useState("Sur"); // Default as in FiltrosAvanzados
  const [estrato, setEstrato] = useState("3-4"); // Default as in FiltrosAvanzados
  const [tipoTienda, setTipoTienda] = useState("Minimercado"); // Default as in FiltrosAvanzados

  return (
    <GestionContext.Provider
      value={{
        marca,
        setMarca,
        uom,
        setUom,
        sku,
        setSku,
        departamento,
        setDepartamento,
        ciudad,
        setCiudad,
        sector,
        setSector,
        estrato,
        setEstrato,
        tipoTienda,
        setTipoTienda,
      }}
    >
      {children}
    </GestionContext.Provider>
  );
}

export function useGestionContext() {
  const context = useContext(GestionContext);
  if (context === undefined) {
    throw new Error("useGestionContext must be used within a GestionProvider");
  }
  return context;
}
