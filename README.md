# Archlab.ai

![Four steps of the learning path: diagnosis, practice, Socratic defense and evidence profile.](docs/imagens/capa.png)

Archlab.ai is a React prototype of a learning platform for software engineers who work with AI. Learners move forward when they build real artifacts and explain their technical decisions.

The interface is in Brazilian Portuguese. All people, courses, prices and numbers in it are fictional.

![Home page with the product overview and the sign-up button.](docs/imagens/home.png)

![Learning tracks, with the progress of each one.](docs/imagens/tracks.png)

## Scope

The prototype shows the learner experience with simulated data and interactions.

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

## Stack

React 18, TypeScript, Vite, Tailwind CSS, Radix Primitives, Motion and Lucide icons.

## Run

You need Node.js 18 or newer.

```bash
git clone https://github.com/amandadiasdev/Archlab.ai.git
cd Archlab.ai
npm install
npm run dev
```

Open the address shown in the terminal, usually `http://localhost:5173`. Run `npm run build` to check the types and create the production build.
