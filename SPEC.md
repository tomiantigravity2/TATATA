# SPEC.md — Moldemat SRL Landing Page

## 1. Concept & Vision

**Moldemat SRL** se posiciona como el líder tecnológico del sector de matricería argentina. La landing rompe con el diseño industrial genérico mediante una estética "Precision Engineering meets Digital Luxury" — evocando la exactitud de la ingeniería de precisión con la sofisticación visual de una marca premium B2B. El usuario debe sentir que está entrando a una empresa de clase mundial, no a un taller metalúrgico.

**Tono:** Profesional, Técnico, Confiable, Estratégico. No industrial sucio — precisión limpia y futurista.

---

## 2. Design Language

### Aesthetic Direction
**Referencia:** Apple Industrial + SpaceX Engineering + German Automotive
Inspiración en la precisión mecánica, líneas limpias, espacios breathed, tipografía bold.

### Color Palette
| Rol | Color | Uso |
|-----|-------|-----|
| Primary | `#0F2A40` | Fondos principales, headers, bloques de texto |
| Secondary | `#6D7B8D` | Texto secundario, iconos, bordes sutiles |
| Accent/Light | `#BFCCD9` | Acentos, gradientes, elementos destacados |
| Highlight | `#E8A838` | CTAs, números, elementos de énfasis (contraste) |
| Background | `#FAFBFC` | Fondo general, cards |
| White | `#FFFFFF` | Texto sobre fondos oscuros |

### Typography
- **Headlines:** "Space Grotesk" (Google Fonts) — Bold, geométrica, técnica
- **Body:** "Inter" (Google Fonts) — Legible, profesional, moderna
- **Accent Numbers:** "Bebas Neue" — Impacto visual en métricas

### Spatial System
- Base unit: 8px
- Sections: 120px padding vertical (desktop), 80px (mobile)
- Container max-width: 1280px
- Grid: 12 columnas, gap 32px

### Motion Philosophy
- **Scroll-triggered reveals:** Fade-up con stagger 100ms, ease-out 600ms
- **Hover states:** Scale 1.02 con transición 300ms
- **Hero animation:** Partículas flotantes de precisión (circles/lines representando ingeniería)
- **Counter animations:** Números que incrementan al entrar en viewport
- **Parallax sutil:** 0.1x speed en background elements

### Visual Assets
- **Icons:** Lucide React (línea fina, profesional)
- **Imagery:** Fotografías de alta precisión industrial (herramientas, CNC, detalle de moldes)
- **Decorative:** Líneas de ingeniería, grids de precisión, partículas flotantes

---

## 3. Layout & Structure

### Hero Section (Visual Hook) — 100vh
**Concepto:** Inmersión total con video/animación de fondo simulando maquinaria de precisión. El usuario entra en un "túnel de precisión".

**Layout:**
- Fondo: Gradiente animado #0F2A40 con partículas flotantes (líneas representando trayectorias CNC)
- Capa media: Grid overlay sutil con líneas de ingeniería
- Contenido centrado (60% viewport width max)
- H1 enormes (clamp 3.5rem-6rem), técnica de split text
- Subheadline con typing effect
- CTA principal con glow effect

### Problema (Pain Points) — Bento Grid Asimétrico
**Layout:** Grid de 3 columnas con cards de diferentes tamaños (2:1:1, 1:2:1, etc.)
- Card 1 (grande): "El problema del mercado" — icono animado
- Card 2: "Falta de precisión"
- Card 3: "Tiempos de entrega"
- Card 4: "Calidad inconsistente"

### Solución (Value Prop) — Split Layout
**Layout:** 50/50 horizontal — lado izquierdo con imagen/vídeo, derecho con contenido
- Headline en grande
- 3 features con iconos
- Badge de certificaciones

### Prueba Social (Trust) — Horizontal Scroll Interactive
**Layout:** Carousel horizontal con tarjetas de clientes/proyectos
- Logos de clientes
- Métricas de impacto
- Testimonios cifrados

### Estadísticas (Numbers) — Full Width Counter Section
**Layout:** 4 columnas con números enormes animados
- 15+ años experiencia
- 500+ proyectos
- 98% satisfacción
- 48h respuesta

### CTA Final — Bold & Directo
**Layout:** Full-width con fondo oscuro, gradiente, CTA prominente

---

## 4. Features & Interactions

### Core Features
1. **Hero con animación de partículas** — Simula trayectorias CNC
2. **Scroll suave entre secciones** — snap opcional
3. **Contadores animados** — Se disparan al entrar en viewport
4. **Bento grid interactivo** — Hover reveals más info
5. **Horizontal scroll carousel** — Para testimonios/métricas
6. **Formulario de contacto** — Modal o inline

### Interaction Details
- **Hover en cards:** Elevación + glow sutil
- **CTA hover:** Scale 1.05 + sombra más pronunciada
- **Scroll reveal:** Elementos aparecen con fade-up staggered
- **Números:** Incrementan de 0 al valor final en 2s

### States
- **Loading:** Skeleton con pulse animation en colores de marca
- **Hover:** Transiciones 300ms ease
- **Mobile:** Stack vertical, touch-friendly (min 48px tap targets)

---

## 5. Component Inventory

### Hero Badge
- Pill shape, borde sutil, icono
- Hover: Background más claro

### CTA Button Primary
- Background #E8A838, texto #0F2A40
- Hover: Brillo + scale
- Active: Slightly darker

### CTA Button Secondary
- Outline, borde blanco
- Hover: Fill white, texto oscuro

### Feature Card
- Background blanco, shadow sutil
- Icon top, headline, description
- Hover: Shadow más pronunciada, translateY -4px

### Stat Counter
- Número enormous (Bebas Neue)
- Label pequeño debajo
- Animación de incremento

### Testimonial Card
- Avatar, nombre, empresa
- Quote con icono
- Rating stars opcional

---

## 6. Technical Approach

- **Framework:** React + Vite + TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Space Grotesk, Inter, Bebas Neue)
- **Architecture:** Single page, component-based
- **Responsive:** Mobile-first, breakpoints: sm(640), md(768), lg(1024), xl(1280)

---

## 7. Copywriting Strategy

### H1 Hero
"Moldemat SRL: Ingeniería de Precisión para un Futuro Sólido"
**Sub:** "SolucionesAdvanced en fabricación de matrices y moldes. engineering de vanguardia con respuesta ágil."

### H2 Problema
"¿Por qué la industria sigue perdiendo dinero con matricería de segunda?"

### H2 Solución
"La diferencia está en la precisión"

### CTAs
- Hero: "Solicitar Consulta Técnica"
- Mid: "Ver Casos de Éxito"
- Final: "Comenzar Proyecto"

### Pain Points Copy
1. "Tiempos de entrega que destruyen tu producción"
2. "Calidad inconsistente que mancha tu reputación"
3. "Proveedores que no entienden tu urgencia"
