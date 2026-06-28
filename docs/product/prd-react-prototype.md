# PRD: Archlab.ai React Prototype

## Problem Statement

Archlab.ai needs a high-fidelity web prototype that communicates its product thesis clearly: AI already helps write code, but the valuable professional is the one who knows what to ask, how to direct execution, how to validate the result, and how to defend technical decisions. The current need is not a production learning platform with backend, authentication, payments, and real AI integrations. The current need is a realistic React prototype that can be shown to users, partners, mentors, and stakeholders to demonstrate the learner experience end to end.

The prototype must avoid looking like a generic online course catalog. It must show that Archlab.ai is a system for demonstrated mastery: diagnosing the learner, adapting the study path, guiding practice, requiring evidence, using Socratic defense, recording AI usage, and building a living evidence profile.

## Solution

Build a high-fidelity React web prototype focused on the learner experience, with public pages and a simulated learner app. The prototype will use realistic fake data, a premium warm dark visual system, a light theme option, and simulated interactions for diagnosis, resources, AI diary, Socratic defense, points, gates, evidence, and community.

The public area will include Início, Preços, and Sobre Nós. The learner app will include Diagnóstico, Mapa de Domínio, Trilha, Módulo Atual, Biblioteca, Defesa, Evidências, and Comunidade. Diário de IA will be a side drawer available from the app top bar and relevant flows.

The implementation will not include backend services, real authentication, real checkout, real AI evaluation, real audio recording, real transcription, real repository creation, or real external integrations. Those capabilities will be represented as clear simulations because the goal is to demonstrate the product experience and validate the product narrative.

## User Stories

1. As a visitor, I want to understand the Archlab.ai promise on the Início page, so that I can quickly see why the product is different from a generic course platform.
2. As a visitor, I want to see the Archlab.ai logo with .ai highlighted, so that the brand connects software engineering and AI clearly.
3. As a visitor, I want to see a product preview on the Início page, so that I can understand the learner workspace before entering the app.
4. As a visitor, I want to click Descobrir minha trilha, so that I can start the diagnosis flow.
5. As a visitor, I want to click Ver aluno em andamento, so that I can explore a simulated learner journey quickly.
6. As a visitor, I want to open Preços, so that I can understand the planned business model.
7. As a visitor, I want to compare Básico mensal, Básico anual, Avançado mensal, Avançado anual, and Módulo avulso, so that I can understand subscription and module purchase options.
8. As a visitor, I want Avançado mensal to be visually recommended, so that I can identify the preferred plan.
9. As a visitor, I want pricing buttons to provide simulated feedback, so that the prototype feels interactive without requiring checkout.
10. As a visitor, I want to open Sobre Nós, so that I can understand the thesis behind Archlab.ai.
11. As a visitor, I want Sobre Nós to explain AI as an engineering tool, so that I understand the product is not teaching blind AI usage.
12. As a user, I want to switch between Escuro and Claro themes, so that I can see the product in both visual modes.
13. As a user, I want Escuro to be the default theme, so that the first impression matches the premium warm dark direction.
14. As a presenter, I want the prototype to support a 5 to 8 minute demo route, so that I can tell the product story without improvising.
15. As a presenter, I want all major actions to be simulated with visible feedback, so that the prototype feels like a real product during presentation.
16. As a presenter, I want fake data to look realistic, so that stakeholders can understand concrete product behavior.
17. As a user exploring an existing journey, I want to select a Persona, so that I can see different learner states.
18. As a user exploring an existing journey, I want Persona cards to show name, profile, track, state, points, and main gap, so that I can choose a meaningful demo path.
19. As a user exploring Amanda Costa, I want to see a Dev em Atualização in Engenharia de Software Moderna, so that I can demonstrate the main learner story.
20. As a user exploring Lucas Almeida, I want to see a Dev em Formação, so that I can demonstrate the beginner path.
21. As a user exploring Marina Rocha, I want to see a learner with a Socratic gap in edge cases, so that I can demonstrate feedback and retry.
22. As a user exploring Rafael Nunes, I want to see an architecture-focused learner, so that I can demonstrate the architecture track.
23. As a user exploring Bianca Torres, I want to see a learner who consumed content but lacks evidence, so that I can explain why content progress is not mastery.
24. As a user exploring Eduardo Lima, I want to see a learner with a dominated Gate, so that I can demonstrate a stronger evidence profile.
25. As a new learner, I want to answer Diagnóstico de Perfil questions, so that the platform can identify whether I am a Dev em Formação or Dev em Atualização.
26. As a new learner, I want diagnosis questions to appear one step at a time, so that onboarding feels focused instead of like a long form.
27. As a new learner, I want to answer what best describes my current moment, so that the platform can infer my starting profile.
28. As a new learner, I want to answer what worries me most, so that the platform can surface initial gaps.
29. As a new learner, I want to answer my confidence with tests, so that the platform can tune recommendations around TDD and validation.
30. As a new learner, I want to answer my main goal, so that the recommended track matches my intention.
31. As a new learner, I want to complete Descubra como você aprende, so that the platform can adapt resources and Socratic questions.
32. As a new learner, I want the learning profile test to use concrete situations, so that it feels practical instead of abstract.
33. As a new learner, I want to receive Aprende por Exemplo, Aprende por Prática, Aprende por Conceito, or Aprende por Explicação, so that I understand my initial study preference.
34. As a new learner, I want the interface to say this profile can be recalibrated, so that I do not feel permanently labeled.
35. As a new learner, I want to see Resultado do Diagnóstico, so that I understand what the platform inferred.
36. As a new learner, I want to see Plano de Estudo Adaptativo, so that I know what to do next.
37. As a new learner, I want to see Criando seu Ambiente de Engenharia com IA as mandatory, so that I understand the shared foundation.
38. As a new learner, I want to see my recommended track, so that I know the main path.
39. As a new learner, I want to change the recommended track in simulation, so that I can see the platform respects learner agency.
40. As a new learner, I want the app to explain that the mandatory module remains after changing track, so that the product rule is clear.
41. As a learner, I want a stable app shell with sidebar navigation, so that I can move across the learner experience.
42. As a learner, I want the sidebar to include Diagnóstico, Mapa de Domínio, Trilha, Módulo Atual, Biblioteca, Defesa, Evidências, and Comunidade, so that the product surface is clear.
43. As a learner, I want the top bar to show the active learning profile and Gate state, so that I can understand my current context.
44. As a learner, I want a Diário de IA button in the app shell, so that I can record AI usage from relevant flows.
45. As a learner, I want Mapa de Domínio to be my home screen, so that I see mastery instead of a generic course list.
46. As a learner, I want Mapa de Domínio to show Pontos de Domínio, Domínios Demonstrados, Gates em defesa, Lacunas Abertas, and Conteúdo Consumido, so that I can distinguish activity from mastery.
47. As a learner, I want to see the current mandatory module in Mapa de Domínio, so that I know the next evidence-producing action.
48. As a learner, I want to see transversal capabilities, so that I understand progress across programming, tests, AI, architecture, communication, security, and evidence.
49. As a learner, I want each capability to show Introdução, Prática, Defesa, and Domínio, so that I can see the maturity ladder.
50. As a learner, I want Lacunas Abertas to be actionable, so that I know how to improve.
51. As a learner, I want each Lacuna Aberta to show origin, capability, recommended resource, and next action, so that feedback is concrete.
52. As a learner, I want gaps to close only with evidence, so that watching content does not falsely count as mastery.
53. As a learner, I want Trilha to show the recommended track, so that I can understand the broader journey.
54. As a learner, I want Trilha to show the mandatory module highlighted, so that I see what all tracks share.
55. As a learner, I want Trilha to show modules, state, progress, evidence type, and points, so that I understand what each module demands.
56. As a learner, I want Trilha to show other tracks as a horizon, so that I can see future learning paths.
57. As a learner, I want Trilha to show visual resource cards, so that videos and tutorials feel real and useful.
58. As a learner, I want Módulo Atual to focus on Criando seu Ambiente de Engenharia com IA, so that I learn the platform's shared engineering workflow.
59. As a learner, I want Módulo Atual to show Gate state, possible points, content progress, and required evidence, so that I know what is missing.
60. As a learner, I want Módulo Atual to show a checklist of context, hooks, skills, plugins, prompts, tests, security, and Diário de IA, so that I can understand the AI engineering environment.
61. As a learner, I want to complete checklist items in simulation, so that I can see progress toward evidence.
62. As a learner, I want to see Hooks de Qualidade, so that I understand automated checks as workflow safety.
63. As a learner, I want to see Skills do Ambiente, so that I understand reusable agent procedures.
64. As a learner, I want to see Plugins and permissions, so that I understand external capability and responsibility.
65. As a learner, I want to see Segurança do Ambiente, so that I learn not to expose secrets or accept unsafe automation.
66. As a learner, I want Módulo Atual to include Ambiente Guiado, so that I can practice with support.
67. As a learner, I want Módulo Atual to include Ambiente Avaliativo, so that I can produce evidence.
68. As a learner, I want the Gate to require the six approved evidence items, so that mastery is not vague.
69. As a learner, I want Biblioteca to show resources beyond videos, so that I can access tutorials, prompts, guides, examples, and mentoring recordings.
70. As a learner, I want Biblioteca filters by type, track, module, theme, and status, so that I can find relevant support.
71. As a learner, I want Resource Cards with visual covers, duration, progress, points, and related gap, so that resources feel concrete.
72. As a learner, I want a simulated video player, so that the prototype demonstrates video learning without real media.
73. As a learner, I want completing a resource to award a small number of Pontos de Domínio, so that content progress is recognized but not overvalued.
74. As a learner, I want the resource player to say content does not conclude mastery alone, so that the learning contract remains clear.
75. As a learner, I want Prompts de Partida grouped by Explorar, Construir, and Defender, so that I learn to use AI in stages.
76. As a learner, I want to save a Prompt de Partida to Meus Prompts, so that I can adapt and reuse it.
77. As a learner, I want to send a prompt to Diário de IA, so that AI usage becomes auditable.
78. As a learner, I want Diário de IA as a side drawer, so that I can record AI usage without leaving my workflow.
79. As a learner, I want Diário de IA fields for what I asked, why I asked, what I accepted, what I rejected, how I validated, and what I learned, so that the record captures judgment rather than raw chat logs.
80. As a learner, I want to save Diário de IA as draft, so that I can complete it later.
81. As a learner, I want to mark Diário de IA as ready for defense, so that the system can unlock the assessment flow.
82. As a learner, I want Ambiente Avaliativo to require Diário de IA, so that AI usage accountability is part of evidence.
83. As a learner, I want Defesa Socrática to be a guided assessment, so that I can prove understanding instead of chatting freely.
84. As a learner, I want Defesa Socrática to show module context, Gate state, evidence, gaps, and learning profile, so that I understand what is being assessed.
85. As a learner, I want Socratic questions to appear one at a time, so that I focus on defending a specific decision.
86. As a learner, I want Socratic questions adapted to my learning profile, so that the defense matches my study preference.
87. As a learner, I want audio to be the main defense mode, so that I can explain decisions like in a real technical conversation.
88. As a learner, I want audio recording to be simulated with timer and waveform, so that the prototype demonstrates the intended experience.
89. As a learner, I want visible generated transcription, so that my spoken defense becomes auditable.
90. As a learner, I want a separate correction field, so that transcription errors can be corrected without rewriting the original defense.
91. As a learner, I want text fallback for accessibility, so that I can use the defense without audio.
92. As a learner, I want paste blocked in the defense text field, so that the product discourages copied answers.
93. As a learner, I want a clear message when paste is blocked, so that the rule feels pedagogical instead of punitive.
94. As a learner, I want AI analysis after submitting defense, so that I see strengths, gaps, and next action.
95. As a learner, I want to retry a defense, so that learning includes improvement after feedback.
96. As a learner, I want retries to remain in history, so that my evolution is visible.
97. As a learner, I want points for submitted defense, improvement, and dominated Gate, so that deep Socratic demonstration is rewarded.
98. As a learner, I want successful defense to update the Gate to Dominado, so that mastery has visible consequence.
99. As a learner, I want successful defense to update Evidências, so that my portfolio grows from the work I did.
100. As a learner, I want Evidências to be a living portfolio, so that I can show how I think and work.
101. As a learner, I want Evidências to show profile summary, points, Gates, gaps, and modules, so that I can see my progress by evidence.
102. As a learner, I want Evidências to show module evidence cards, so that each module has concrete proof.
103. As a learner, I want Evidências to show timeline events, so that evolution is visible.
104. As a learner, I want Evidências to show artifacts such as tests, decisions, Diário de IA, transcripts, prompts, and repositories, so that the portfolio is concrete.
105. As a learner, I want repository links to be simulated, so that the prototype shows intent without real GitHub integration.
106. As a learner, I want share profile to be simulated, so that the recruiter-facing value is suggested without building the recruiter area.
107. As a learner, I want Comunidade to focus on technical learning, so that it does not become a social feed.
108. As a learner, I want Comunidade to show discussions by module, so that I can ask contextual questions.
109. As a learner, I want Comunidade to show highlighted defenses, so that I can learn from good explanations.
110. As a learner, I want Comunidade to show feedback requests, so that I can ask peers for review.
111. As a learner, I want Comunidade to show mentoring sessions, so that live learning feels part of the product.
112. As a learner, I want Comunidade to show Grupos no Discord, so that I can join project-based collaboration.
113. As a learner, I want Discord group cards to show project, theme, level, track, members, goal, and approaches, so that I can choose a group aligned with my goals.
114. As a learner, I want joining Discord to be simulated, so that the prototype demonstrates the flow without external integration.
115. As a learner, I want the product to state collaboration does not replace individual defense, so that expectations are clear.
116. As a stakeholder, I want all interactions to be obviously simulated where they are not real, so that the prototype does not imply production capabilities.
117. As a stakeholder, I want the interface to look premium and modern, so that the product feels credible.
118. As a stakeholder, I want the product to avoid generic course UI, so that the differentiation is visible.
119. As a stakeholder, I want the prototype to use the approved warm dark design system, so that visual direction is consistent.
120. As a developer, I want centralized fake data, so that implementation can build screens without inventing copy.
121. As a developer, I want a small set of reusable visual components, so that the prototype can be implemented quickly.
122. As a developer, I want state to remain in memory, so that the first prototype avoids backend complexity.
123. As a developer, I want a single command to run the prototype, so that demos and development are simple.

## Implementation Decisions

- Build a React web prototype with Vite, TypeScript, Tailwind CSS, shadcn/ui, Radix Primitives, Lucide React, Motion, and CSS variables.
- Use Escuro as the default theme and Claro as an alternate theme.
- Keep the prototype web-first for desktop and notebook, with basic responsiveness for narrower screens.
- Use a public shell for Início, Preços, and Sobre Nós.
- Use a learner app shell with sidebar navigation and a contextual top bar.
- Use in-memory state only.
- Use fake data for personas, tracks, modules, resources, prompts, gaps, Socratic questions, timeline events, Discord groups, pricing, and simulated states.
- Use a route-like internal screen state rather than requiring a heavy routing solution for the first prototype.
- Keep Mentor and recruiter areas out of the first implementation.
- Treat Diário de IA as a side drawer rather than a full navigation page.
- Use Resource Cards with abstract visual covers rather than external logos or remote image assets.
- Make the first mandatory module Criando seu Ambiente de Engenharia com IA.
- Represent hooks, skills, plugins, tests, prompts, and security as simulated checklist and evidence items.
- Require six simulated evidence items for the first module Gate.
- Use Pontos de Domínio as the main score, with content progress as secondary.
- Award simulated points according to the agreed model: +10 content, +20 quiz, +40 tests, +40 Diário de IA, +80 defense, +100 improvement, +200 Gate dominated.
- Block paste in the Defesa Socrática text fallback and show the approved pedagogical message.
- Simulate audio recording, waveform, transcription, correction, analysis, retry, point updates, and Gate updates.
- Show clear feedback for simulated external actions such as checkout, repository opening, sharing, and Discord joining.
- Follow the approved brand copy, pricing, public page structure, and learner app menu names.

## Testing Decisions

- Tests should validate external behavior of the prototype, not implementation details.
- The highest useful seam is the rendered app flow: public pages, learner shell, diagnosis, module interactions, defense, evidence update, and community actions.
- State transitions should be tested through visible UI outcomes such as points changing, Gate changing, toast appearing, diary state changing, and evidence timeline updating.
- Styling does not need exhaustive unit tests, but theme switching should be covered by checking visible theme state and token application through user-facing controls.
- Diagnosis should be tested by selecting answers and verifying the resulting profile, learning preference, recommended track, mandatory module, and adaptive plan.
- Persona selection should be tested by selecting each representative path and verifying that the app opens with the expected name, profile, points, track, Gate, and gap.
- Mapa de Domínio should be tested by verifying metric cards, current module, capabilities, and Lacunas Abertas.
- Módulo Atual should be tested by completing a resource, validating checklist items, opening Diário de IA, and preparing defense.
- Biblioteca should be tested by filtering resources, opening a simulated player, completing a resource, saving a Prompt de Partida, and sending a prompt to Diário de IA.
- Diário de IA should be tested by saving a draft, marking ready for defense, and verifying that the defense flow recognizes readiness.
- Defesa Socrática should be tested by trying to paste into the text fallback, simulating recording, submitting a defense, retrying, and verifying point and Gate updates.
- Evidências should be tested by verifying that defense completion updates module evidence and timeline events.
- Comunidade should be tested by opening a discussion, requesting feedback, and joining a Discord group with simulated feedback.
- Public pages should be tested by navigating Início, Preços, and Sobre Nós and triggering their simulated actions.
- A demo-level end-to-end check should cover the approved 5 to 8 minute route from public entry to evidence update.

## Out of Scope

- Backend services.
- Database persistence.
- Real authentication.
- Real checkout or subscription management.
- Real GitHub integration.
- Real Discord integration.
- Real audio recording.
- Real transcription.
- Real AI model evaluation.
- Real file upload.
- Real video playback.
- Real plugin permissions.
- Real hook creation.
- Real skill creation.
- Real repository creation.
- Mentor area.
- Recruiter area.
- Production analytics.
- Production accessibility audit beyond basic semantic structure, keyboard reachability, focus visibility, and contrast-conscious design.
- Production mobile app experience.

## Further Notes

The prototype should feel like a real premium product, not a wireframe. It should use the approved warm dark design direction, orange as a restrained accent, modern rounded sans typography, visual resource cards, subtle animation, and clear state changes.

Every screen, component, state, and interaction must follow the approved design system. New UI decisions should extend the design system through tokens and reusable components instead of adding one-off styles.

The product language should remain in PT-BR for user-facing copy. Internal identifiers in code may use English. The UI should preserve technical terms that are natural in the Brazilian software market, such as commit, pull request, GitHub, hook, skill, plugin, prompt, and design system.

The main demo route should remain the implementation anchor: public entry, diagnosis, adaptive plan, Mapa de Domínio, Módulo Atual, Diário de IA, Defesa Socrática, Evidências, and Comunidade.
