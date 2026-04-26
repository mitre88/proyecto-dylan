# Proyecto Dylan

Webapp educativa para enseñar programación + IA a niños, estilo Minecraft. Hecha con cariño para Dylan, hijo de Dr. Alex Mitre.

## Qué es

10 mundos interactivos (uno por bioma de Minecraft) que cubren desde la historia de las computadoras hasta agentes de IA y arquitectura de apps. Cada mundo tiene lecciones cortas + desafíos interactivos (quiz, drag-and-drop, completar código, predecir output). Al terminar un mundo ganas una gema; al terminar todos, has conquistado el End.

## Stack

- Next.js 16 (App Router) + TypeScript estricto
- Tailwind CSS v4
- Framer Motion (animaciones)
- @dnd-kit (drag-and-drop con soporte touch)
- Sin backend — todo el progreso vive en `localStorage`
- Sin analytics, sin cookies, sin login

## Mundos

1. Mundo Origen — Historia: ábaco → tarjetas perforadas → PC → IA
2. Mundo Lenguajes — Compilado vs interpretado, primer "Hello, Dylan"
3. Mundo Prompt — Cómo hablarle bien a una IA
4. Mundo Python — Variables, if, for, mini-juego "adivina el número"
5. Mundo Node — JavaScript en el servidor, npm, primer servidor HTTP
6. Mundo IDE — Editores, terminal, atajos de teclado
7. Mundo Claude Code — Slash commands, subagentes, skills
8. Mundo Codex — GPT/Codex, diferencias con Claude, APIs
9. Mundo Agentes — Tool use, MCP, IAs que actúan
10. Mundo Arquitectura — Frontend, backend, DB, APIs, deploy

## Cómo correr local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para construir la versión de producción:

```bash
npm run build
npm run start
```

## Estructura

```
src/
├─ app/
│  ├─ page.tsx                 → home con mapa de mundos
│  ├─ layout.tsx               → fonts + skybox
│  ├─ perfil/page.tsx          → avatar editable, gemas, reset
│  └─ mundo/[slug]/
│     ├─ page.tsx              → lista de lecciones + desafíos del mundo
│     ├─ leccion/[id]/page.tsx → lección individual
│     └─ desafio/[id]/page.tsx → desafío interactivo
├─ components/
│  ├─ Block.tsx                → bloques 3D Minecraft (CSS)
│  ├─ DylanAvatar.tsx          → avatar voxel del niño
│  ├─ Skybox.tsx               → cielo + nubes pixel
│  ├─ XPBar.tsx                → barra XP segmentada
│  ├─ GemReward.tsx            → gemas con sprite SVG
│  ├─ PixelButton.tsx          → botones NES con cursor espada
│  ├─ Sparkle.tsx              → confetti pixel al ganar XP
│  ├─ CodeTerminal.tsx         → terminal pixelado
│  ├─ WorldCard.tsx, LessonView.tsx, ChallengeView.tsx
│  └─ challenges/              → 4 tipos de desafío
├─ data/worlds.ts              → contenido completo de los 10 mundos
├─ hooks/useProgress.ts        → estado XP / completados / gemas (localStorage)
└─ types/index.ts              → tipos compartidos
```

## Persistencia

Todo el progreso se guarda en `localStorage` bajo la clave `proyecto-dylan-progress-v1`:

```ts
{
  xp: number,
  completedLessons: string[],
  completedChallenges: string[],
  earnedGems: string[],
  avatar: { color: string, name: string },
  lastVisited: { worldSlug, type, id }
}
```

No se manda nada a ningún servidor. Si reseteas progreso desde `/perfil`, se borra todo.

## Estética

- Tipografía display: **Press Start 2P** (Google Fonts) para títulos
- Tipografía body: **VT323** para texto largo legible
- Paleta Minecraft: grass `#5DBB46`, dirt `#8B5A2B`, stone `#7C7C7C`, water `#3B86FF`, gold `#F8C300`, sky `#74D7FF`, redstone `#D6243A`, diamond `#4DD0E1`
- Bordes pixelados (`box-shadow` escalonado tipo NES)
- Cursor "espada" en botones (SVG inline)
- Animaciones Framer Motion: bounce, sparkle al ganar XP, shake en respuesta incorrecta

## Capturas (texto)

```
┌─────────────────────────────┐
│  PROYECTO DYLAN             │
│  [avatar] XP: 450/2070      │
│  ┌─────────┐ ┌─────────┐    │
│  │ Mundo 1 │ │ Mundo 2 │    │
│  │ Origen  │ │ Lenguajes│   │
│  └─────────┘ └─────────┘    │
│  ...                         │
└─────────────────────────────┘
```

## Créditos

- Diseño y contenido: Dr. Alex Mitre (papá), con Claude Code (Opus 4.7 1M).
- Para: Dylan.
- Inspirado en Minecraft (Mojang) — sin assets oficiales, todo dibujado en CSS/SVG.
