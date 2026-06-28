# Archlab.ai Design System

This document records the visual direction for the first Archlab.ai React prototype. The interface should feel premium, calm, warm, technical, minimal, editorial, and slightly futuristic.

## Product Direction

The product should feel like a mix of a premium AI product, a modern fintech dashboard, a clean editorial technology platform, and a minimal SaaS interface with strong hierarchy.

Avoid generic online course aesthetics, neon cyberpunk, gamer UI, excessive glassmorphism, random decorative effects, and too many accent colors.

The design should be high fidelity, not a wireframe. It should look like a real product with final colors, final typography direction, visual resource cards, meaningful states, subtle animation, and realistic fake data.

## Brand Mark

The textual logo is Archlab.ai.

Archlab uses warm white.

.ai uses the orange accent.

This treatment should be consistent across the public area and learner app.

## Color System

The palette is based on black, charcoal, warm gray, off-white, and orange. Warm neutrals should be used instead of cold blue-ish grays.

Orange communicates intelligence, warmth, focus, action, and creativity. It should be used for primary actions, active states, progress, and important highlights only.

## Dark Theme

Escuro is the default theme.

| Token            | Value                       | Usage                                 |
| ---------------- | --------------------------- | ------------------------------------- |
| `bg`             | `#0E0D0B`                   | Main app background                   |
| `bg-soft`        | `#151310`                   | Secondary background                  |
| `bg-elevated`    | `#1C1915`                   | Elevated page areas                   |
| `surface`        | `#211E19`                   | Default card background               |
| `surface-soft`   | `#2A251F`                   | Secondary cards and controls          |
| `surface-raised` | `#332D25`                   | Active cards, popovers, sheets        |
| `surface-inset`  | `#171512`                   | Inputs and recessed controls          |
| `stroke`         | `rgba(255, 244, 230, 0.08)` | Subtle borders                        |
| `stroke-strong`  | `rgba(255, 244, 230, 0.16)` | Focused borders                       |
| `text`           | `#F6F1E8`                   | Primary text                          |
| `text-soft`      | `#D8D0C2`                   | Secondary text                        |
| `text-muted`     | `#A79D8E`                   | Labels and metadata                   |
| `text-faint`     | `#746C60`                   | Disabled text and timestamps          |
| `accent`         | `#D97732`                   | Primary orange                        |
| `accent-hover`   | `#E58A46`                   | Hover state                           |
| `accent-strong`  | `#F59E5C`                   | Strong highlight                      |
| `accent-soft`    | `rgba(217, 119, 50, 0.14)`  | Badge and subtle highlight background |
| `white`          | `#FFF8ED`                   | Warm white                            |
| `black`          | `#080706`                   | Deep black                            |

## Light Theme

Claro is the alternate theme. It should feel warm and paper-like, not cold white.

| Token            | Value                      |
| ---------------- | -------------------------- |
| `bg`             | `#F6F1E8`                  |
| `bg-soft`        | `#EEE5D8`                  |
| `bg-elevated`    | `#FFF8ED`                  |
| `surface`        | `#FFFFFF`                  |
| `surface-soft`   | `#F3EADD`                  |
| `surface-raised` | `#E8DCCB`                  |
| `surface-inset`  | `#EFE4D4`                  |
| `stroke`         | `rgba(43, 36, 28, 0.10)`   |
| `stroke-strong`  | `rgba(43, 36, 28, 0.20)`   |
| `text`           | `#17130F`                  |
| `text-soft`      | `#3C3329`                  |
| `text-muted`     | `#6E6255`                  |
| `text-faint`     | `#9A8C7C`                  |
| `accent`         | `#C86528`                  |
| `accent-hover`   | `#B85B23`                  |
| `accent-strong`  | `#9F4E1E`                  |
| `accent-soft`    | `rgba(200, 101, 40, 0.13)` |

## Semantic Colors

Use semantic colors sparingly so the identity remains orange, charcoal, warm gray, and warm white.

| Token     | Value     | Usage                             |
| --------- | --------- | --------------------------------- |
| `success` | `#7FB069` | Positive state and completed task |
| `warning` | `#E0A458` | Warning and attention             |
| `danger`  | `#D65A4A` | Error and destructive action      |
| `info`    | `#8E9AAF` | Neutral information               |

## Typography

Use a modern, clean, slightly rounded sans-serif. The preferred stack is `"Google Sans", "Inter", "Geist", "Satoshi", system-ui, sans-serif`.

Google Sans may be used when available in the local browser environment. For production, use a licensed and available font such as Geist, Inter, or Nunito Sans if a more rounded feel is desired.

Use tabular numbers for metrics, prices, points, percentages, timestamps, and dashboard values.

## Navigation

The prototype is web-first, with desktop and notebook as the priority.

The public area has a compact top navigation with Início, Preços, Sobre Nós, Descobrir minha trilha, Ver aluno em andamento, and a theme toggle.

The learner app uses a compact left sidebar with Diagnóstico, Mapa de Domínio, Trilha, Módulo Atual, Biblioteca, Defesa, Evidências, and Comunidade.

The app top bar shows the current page title, learning profile badge, current Gate badge, theme toggle, and a Diário de IA button.

No dedicated mobile bottom navigation is required. Responsiveness should keep the app usable on narrower screens with a simple collapsed sidebar or menu.

## Component Set

Use these components as the base visual vocabulary:

- Metric Card: Pontos de Domínio, Domínios Demonstrados, Gates em Defesa, and Conteúdo Consumido.
- Gate Status Badge: Em preparação, Em defesa, Dominado.
- Resource Card: visual cards for videos, tutorials, prompts, guides, examples, and mentoring recordings.
- Persona Card: fake learner journey selection.
- Domain Capability Row: transversal capability with Introdução, Prática, Defesa, and Domínio.
- AI Diary Drawer: side drawer for Diário de IA.
- Socratic Defense Panel: question, simulated audio, transcription, analysis, and attempt history.
- Timeline Event: Perfil de Evidências timeline item.
- Theme Toggle: Escuro and Claro.
- Toast: short feedback for simulated actions.

## Resource Cards

Resource cards should include abstract visual covers consistent with the Archlab.ai identity. They may mention well-known tools such as Codex, Claude Code, GitHub Copilot, Cursor, Figma, GitHub, and design systems, but should not depend on official logos or external assets.

Cards should show type, title, theme or tool, duration, progress, Pontos de Domínio, and relation to a gap or module.

## Motion

Use subtle motion only. Good uses include hover states, screen transitions, progress bars, opening Diário de IA, simulated audio waveform, and lightweight toasts.

Avoid loud animation, decorative motion, or anything that makes the product feel like a game.

## Implementation Stack

The approved prototype stack is Vite, React, TypeScript, Tailwind CSS, shadcn/ui, Radix Primitives, Lucide React, Motion, and CSS variables for Escuro and Claro themes.

The stack should be used to support the Archlab.ai identity, not to import a generic SaaS template.
