# Enlace CRM - Frontend

Este es el repositorio del frontend para **Enlace CRM**, una plataforma SaaS para la gestión de clientes y campañas.

## Arquitectura y Tecnologías

El proyecto está estructurado de forma modular y optimizado para producción utilizando el siguiente stack tecnológico:

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Enrutamiento**: [TanStack Router](https://tanstack.com/router)
- **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Iconografía**: [Lucide React](https://lucide.dev/)
- **Componentes Base**: Arquitectura inspirada en [shadcn/ui](https://ui.shadcn.com/) y Radix Primitives.
- **Lenguaje**: TypeScript

## Decisiones de Diseño

El diseño de la aplicación ha sido refactorizado para adoptar una **estética SaaS oscura, moderna y minimalista**:

- **Modo Oscuro (Dark Theme)**: Se utiliza un esquema de colores basado en grises oscuros muy profundos (`#020617` o `slate-950`) para un aspecto sumamente elegante y que reduce la fatiga visual.
- **Colores Sólidos**: Se han eliminado por completo los degradados (bg-gradient, text-gradient) y efectos de brillo (glow) exagerados en favor de fondos sólidos y colores planos y nítidos.
- **Color de Acento Moderno**: Se utiliza el Verde Esmeralda (`#059669`) como color primario, aportando un toque de modernidad, vitalidad y claridad a la interfaz.
- **Sin Efectos "Glassmorphism"**: Los efectos de vidrio difuminado (`backdrop-blur`) y sombras pesadas han sido removidos. Las tarjetas usan un gris oscuro sutil (`#0f172a`) con bordes muy finos y limpios (`border-slate-800`).
- **Iconografía Consistente**: Se ha asegurado el uso exclusivo de la librería Lucide React, eliminando por completo el uso de emojis en los textos de la interfaz.

## Estructura de Directorios

```text
src/
├── components/      # Componentes UI reutilizables (Botones, Tarjetas, AppShell, Logo)
├── views/           # Módulos de vistas organizados por dominio (ej. configuracion/)
├── routes/          # Definición de rutas utilizando TanStack Router
├── lib/             # Funciones utilitarias y helpers
├── hooks/           # Hooks personalizados de React
└── styles.css       # Archivo de estilos global con variables de tema Tailwind
```

## Guía de Instalación y Ejecución

Sigue estos pasos para levantar el entorno de desarrollo local:

1. **Clonar el repositorio y acceder a la carpeta:**
   ```bash
   cd enlace-ai-fusion-main
   ```

2. **Instalar dependencias:**
   Puedes utilizar `npm`, `yarn`, `pnpm` o `bun`. El proyecto contiene un `bun.lockb` y un `package-lock.json`.
   ```bash
   npm install
   # o
   bun install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   # o
   bun run dev
   ```

4. **Acceder a la aplicación:**
   Abre tu navegador y navega a `http://localhost:5173` (o el puerto que indique Vite en la consola).

## Construcción para Producción

Para generar una versión optimizada para producción, ejecuta:

```bash
npm run build
```

Esto generará los archivos estáticos en el directorio `dist/`, los cuales están listos para ser desplegados en cualquier proveedor de hosting estático (Vercel, Netlify, Cloudflare Pages, etc.).
