# Archlab.ai

Archlab.ai is a prototype for an educational platform that forms software professionals who use AI as an engineering tool while proving understanding through evidence, Socratic defense, and real project artifacts.

The first implementation target is a high-fidelity React web prototype focused on the learner experience.

## Current Scope

The prototype is not a production platform yet. It is designed to demonstrate the product experience with simulated data and interactions.

Included:

- Public pages: Início, Preços, and Sobre Nós.
- Learner app: Diagnóstico, Mapa de Domínio, Trilha, Módulo Atual, Biblioteca, Defesa, Evidências, and Comunidade.
- Diário de IA as a side drawer.
- Simulated personas, tracks, points, domain gates, resources, Socratic defense, and evidence profile.
- Escuro and Claro themes.

Out of scope for the first prototype:

- Backend.
- Database.
- Real authentication.
- Real checkout.
- Real GitHub or Discord integration.
- Real audio recording or transcription.
- Real AI assessment.
- Mentor and recruiter areas.

## Documentation

- [Domain glossary](./CONTEXT.md)
- [Prototype scope](./docs/product/prototype-scope.md)
- [Demo script](./docs/product/demo-script.md)
- [Fake data](./docs/product/fake-data.md)
- [Design system](./docs/design/design-system.md)
- [Architecture decisions](./docs/adr/)

## Planned Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Radix Primitives
- Lucide React
- Motion

All implementation work must follow the approved [design system](./docs/design/design-system.md). New UI should reuse its tokens, themes, components, motion rules, and visual direction instead of introducing one-off styling.

## Run

Install dependencies once:

```bash
npm install
```

Run the prototype locally:

```bash
npm run dev
```

If port `5173` is already in use, Vite will pick another free port, such as `5174`.

Build the project for a production check:

```bash
npm run build
```
