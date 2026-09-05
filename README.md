# Economía Circular — Landing page

Landing page de conversión para un mercado B2B donde empresas de manufactura y
construcción venden o intercambian materiales sobrantes con otras empresas de su
zona.

**[Ver demo en vivo →](https://santiagocastro1506.github.io/Landing-Page-Test2/)**

> **Proyecto de demostración.** No existe la empresa, ni la red, ni las cifras.
> Las compañías y los testimonios son ficticios, y el formulario no envía ni
> almacena ningún dato. Es un ejercicio de diseño e implementación de interfaz.

## Stack

| Pieza | Elección |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, export estático) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS v4 (tokens en CSS variables) |
| Componentes | shadcn/ui — estilo `radix-nova`, sobre Radix UI |
| Iconos | Lucide |
| Tipografía | Geist (UI) · Instrument Serif (display) |
| Despliegue | GitHub Pages vía GitHub Actions |

## Arranque

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # export estático en ./out
npx eslint .       # lint
npx tsc --noEmit   # tipos
```

## Estructura

```
src/
├── app/
│   ├── globals.css          Tokens de diseño, capas y utilidades de motion
│   ├── icon.svg             Marca como favicon
│   ├── layout.tsx           Fuentes, metadata, Toaster
│   └── page.tsx             Composición de secciones
├── components/
│   ├── brand/               Marca y wordmarks de empresas
│   ├── layout/              Banner de demo, header y footer
│   ├── sections/            Hero, Beneficios, Prueba social, FAQ, CTA final
│   ├── shared/              Reveal, SectionHeading, EarlyAccessForm
│   └── ui/                  Componentes de shadcn/ui
└── lib/
    ├── content.ts           Todo el copy y los datos de la página
    └── utils.ts             Helper `cn`
```

El copy vive separado del layout en `lib/content.ts`, así que se puede revisar,
traducir o mover a un CMS sin tocar un componente.

## Decisiones de diseño

**Paleta.** Papel cálido, pino profundo y arcilla, definidos en `oklch` y
deliberadamente desaturados. Las sombras son multicapa y están tintadas en verde,
nunca negro puro: el negro sobre papel cálido se lee como suciedad.

**Estilo.** *Soft UI Evolution* en lugar de neumorfismo puro — este último no
alcanza contraste AA y no soporta modo oscuro.

**Modo oscuro.** Los tokens están completos bajo `.dark`, pero no hay selector en
la interfaz. Basta con añadir la clase `dark` al elemento `<html>` para activarlo.

## Motion

Un solo ritmo para todo el producto, definido en `globals.css`:

- `--ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1)` para entradas y presiones.
- **Nada anima por encima del pliegue.** El titular es el elemento LCP; animarlo
  retrasa su pintado sin beneficio para quien llega a leerlo.
- Los reveals al hacer scroll son solo de entrada y el observer se desconecta tras
  la primera intersección.
- Los estados `hover` con desplazamiento están detrás de
  `@media (hover: hover) and (pointer: fine)`: en táctil el `:hover` se dispara al
  tocar y dejaría las tarjetas levantadas.
- `prefers-reduced-motion` conserva las transiciones de opacidad y elimina las de
  desplazamiento.

## Accesibilidad

- Contraste verificado: el texto secundario se mantiene en `L 0.478` para superar
  4.5:1 sobre el fondo de papel.
- Áreas táctiles de 44px como mínimo en toda la navegación.
- Enlace de salto al contenido, `focus-visible` en todo elemento interactivo y
  jerarquía de encabezados secuencial.
- Los errores de formulario usan `role="alert"` y devuelven el foco al campo.

## Formulario

`components/shared/early-access-form.tsx` **no tiene backend**: la latencia se
simula con un `setTimeout` y el punto de integración está marcado en ese archivo.

La validación sí es real e incluye el rechazo de dominios personales (Gmail,
Hotmail y similares), un filtro habitual en captación B2B. Si pruebas la demo con
un correo personal verás ese estado de error en lugar del de éxito: es
intencional.

## Despliegue

`.github/workflows/deploy.yml` construye el export estático y lo publica en
GitHub Pages en cada push a `main`. Para activarlo la primera vez:
**Settings → Pages → Source: GitHub Actions**.

Next inyecta el prefijo de ruta en el bundle en tiempo de compilación, así que el
workflow pasa `NEXT_PUBLIC_BASE_PATH` y `NEXT_PUBLIC_SITE_URL` desde la propia
configuración de Pages. En local y en cualquier host de dominio raíz ambas quedan
vacías y el sitio funciona sin cambios.

## Licencia

MIT — ver [LICENSE](LICENSE).
