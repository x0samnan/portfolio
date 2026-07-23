# Plan — CV phone patch + Portfolio motion redesign

## Stage 1 (parallel, wave 1)
- **CV_Editor_02** (coder): patch `[your-phone]` → `+977 9840273029` in `Samnan_Siddique_CV.md` + `create_cv.js`, regenerate `.docx`.
- **MotionShell_Builder** (coder): global motion system — preloader, custom cursor upgrade, grain overlay, smooth scroll, liquid-glass navbar behavior, marquee/section-heading utilities. Owns: `App.tsx`, `index.css`, `src/motion/*`, new shared components. Only agent allowed to add npm deps.
- **Hero3D_Builder** (coder): Hero + react-three-fiber scene with scroll-driven 3D elements, parallax typography. Owns: `Hero.tsx`, `HeroScene.tsx`, `Atmosphere.tsx`, `AmbientGlow.tsx`, `FloatingOrbs.tsx`, `ShaderBackground.tsx`.
- **Sections_Builder** (coder): About/Experience/Education/Resume/Contact/Footer — scroll reveals, sticky stacking cards, magnetic buttons, interactive cards. Owns those component files only.

Contract: no builder touches another's files; component export names/props stay backward-compatible; no new deps except MotionShell_Builder; respect `useReducedMotion`/`usePointerCoarse`.

## Stage 2 (gate)
- **Integrator_Validator** (coder): `npm run build`, fix TS/lint errors, smoke-test dev server, stop server. Must pass clean before delivery.

## Design language (MotionSites-inspired)
Dark warm cinematic canvas, amber/copper accent, grain, huge display type, preloader, custom cursor, magnetic buttons, blurFadeUp scroll reveals, sticky stacking cards, marquees, 3D scroll-driven hero scene, liquid-glass nav.
