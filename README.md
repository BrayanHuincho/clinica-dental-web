# Clínica dental · sitio web

Sitio web multipágina para una clínica dental (marca ficticia **Alba**), hecho como proyecto de práctica de animación web con **Astro**, **TypeScript**, **GSAP** y **Lenis**.

**Demo:** https://clinica-dental-web-mu.vercel.app/

> Los datos de la clínica (RUC, razón social, teléfonos, reseñas) son inventados. Las fotos son de [Unsplash](https://unsplash.com).

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Inicio: resumen con enlaces a cada sección |
| `/tratamientos` | Los 6 tratamientos con duración, sesiones, precio y qué incluye |
| `/tratamientos/[slug]` | Una página por tratamiento (generada automáticamente) |
| `/nosotros` | Historia, valores, especialistas, galería y datos de la empresa |
| `/contacto` | Canales, horario, formulario de reserva por pasos y mapa |
| `/precios` | Planes, tabla de precios, seguros y formas de pago |
| `/libro-de-reclamaciones`, `/privacidad` | Páginas legales |

## Lo que se practica

- **Preloader** con telón que se levanta y entrada del hero sincronizada.
- **SplitText**: títulos que se revelan línea por línea al hacer scroll.
- **ScrollTrigger**: secciones fijadas, scroll horizontal con línea SVG que se dibuja, contadores y parallax.
- **Draggable**: comparador antes/después.
- **Flip**: filtros animados en la galería.
- **Lenis**: scroll suave sincronizado con GSAP.
- **Menú con submenús**, modo claro/oscuro con View Transitions y formulario de reserva por pasos con validación.
- Respeta `prefers-reduced-motion`.

## Tecnologías

- [Astro](https://astro.build) (componentes `.astro`, imágenes optimizadas con `astro:assets`, rutas dinámicas)
- TypeScript en modo estricto
- [GSAP](https://gsap.com) + plugins (gratuitos desde la versión 3.13)
- [Lenis](https://lenis.darkroom.engineering)
- CSS propio con tokens (sin frameworks)

## Estructura

```
src/
├── assets/images/     fotos (clinic, team, patients)
├── components/
│   ├── layout/        Nav, Footer, Preloader
│   ├── sections/      secciones del inicio y de las páginas
│   └── ui/            piezas reutilizables (tarjetas, encabezados, logo)
├── data/              todo el contenido: textos, tratamientos, equipo, empresa
├── layouts/           BaseLayout
├── lib/animations/    un módulo TypeScript por animación
├── pages/             una página por archivo
├── styles/            tokens y estilos base
└── types/
```

Para cambiar textos, precios o agregar un tratamiento, edita `src/data/content.ts` y `src/data/site.ts`; las páginas se generan solas.

## Cómo ejecutarlo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la versión final en dist/
```
