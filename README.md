# Pratham — Portfolio

Next.js (App Router, TypeScript) rebuild of the scroll-driven Rubik's cube portfolio prototype.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

```
app/
  layout.tsx          Root layout — loads fonts via next/font, sets CSS vars
  globals.css         Design system: blueprint grid bg, type scale, all component styles
  page.tsx            Composes the page: cube experience + header + sections + footer

components/
  cube/
    CubeExperience.tsx   The client component owning the Three.js scene, the loader
                         state machine, the scroll-driven render loop, the leader-line
                         annotation, and the HUD. Mounted once in app/page.tsx.
  layout/
    Header.tsx, Footer.tsx
  sections/
    Hero.tsx, Tools.tsx, Experience.tsx, Projects.tsx, Cta.tsx, SolvedState.tsx
    — one component per page section. Edit copy/content here.
  ui/
    SocialIcons.tsx      Small inline SVG icons used in the hero

lib/
  cube/
    engine.ts       Pure cube logic: moves, scramble generation, the real solve
                    (literal inverse of the scramble), precomputed state snapshots.
                    No DOM/Three.js rendering concerns — just data.
    geometry.ts     Sticker textures/materials + the validated rounded-box geometry
                    builder (smooth corners/edges, carved inward so cubies can
                    never visually overlap regardless of gap size).
    journey.ts      SECTION_SPECS (the cube's position/scale/rotation per section)
                    and the keyframe builder that measures real section positions
                    on the page to sync the cube's movement to actual scroll
                    boundaries, not guessed percentages.
```

## Editing content

- **Section copy**: edit the relevant file in `components/sections/`.
- **Experience rows**: edit the `EXPERIENCE` array in `components/sections/Experience.tsx`.
- **Cube choreography**: edit `SECTION_SPECS` in `lib/cube/journey.ts` — each entry is
  `{ id, pos: [x,y,z], scale, rot: [startAngle, endAngle], emphasis }`. Equal start/end
  angles = the cube holds still; different angles = a slow showcase rotation through
  that section's hold.
- **Cube look**: sticker colors and the rounded-box radius/segment count are in
  `lib/cube/geometry.ts` (see `buildRoundedBoxGeometry(size, radius, segments)`).

## Notes

- The rounded-box geometry was validated headlessly (vertex counts, no degenerate
  triangles, correct winding) before being wired in — see the reasoning in the
  comment above `buildRoundedBoxGeometry`.
- `next/font` fetches Google Fonts at build time, so the first `npm run build` needs
  normal internet access (this is standard for any Next.js project using next/font).
