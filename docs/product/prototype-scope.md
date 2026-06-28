# Archlab.ai React Prototype Scope

This document defines the agreed scope for the first Archlab.ai prototype. The prototype is a high-fidelity React web experience focused on the learner journey, with simulated data and interactions.

## Product Thesis

Archlab.ai forms software professionals who use AI to think better, build faster, and deliver high-quality software without outsourcing their technical reasoning. The product is not a generic course catalog. It is a system for producing, defending, and reading evidence of software engineering competence.

## Public Area

The public area contains three pages: Início, Preços, and Sobre Nós.

### Início

The Início page introduces the product and routes users into the prototype experience. It includes the Archlab.ai logo, where Archlab uses warm white and .ai uses orange, the main copy, a short product preview, and the primary actions.

Main copy: "Torne-se o profissional que o mercado procura: alguém que usa IA para pensar melhor, construir mais rápido e entregar software de alta qualidade."

Subtitle: "Na Archlab.ai, você aprende a programar, arquitetar, testar e defender decisões técnicas usando IA como ferramenta de engenharia."

Primary action: Descobrir minha trilha.

Secondary action: Ver aluno em andamento.

The page also includes a short "Como funciona" section with Diagnóstico adaptativo, Ambiente de Engenharia com IA, Defesa Socrática, and Perfil de Evidências.

### Preços

The Preços page shows subscription and module purchase options, with simulated actions and no checkout.

Plans:

- Básico mensal: R$ 89/mês. Includes trilhas, assistente socrático, comunidade Discord, and newsletter semanal.
- Básico anual: R$ 690/ano. Equivalent to about R$ 57/mês, with a 36% discount over monthly.
- Avançado mensal: R$ 169/mês. Recommended plan. Includes the basic plan plus 4 reviews per month with a senior engineer.
- Avançado anual: R$ 1.390/ano. Equivalent to about R$ 116/mês, with a 31% discount, plus Portuguese transcriptions of Anthropic live sessions.
- Pagamento por módulo: R$ 49 to R$ 129 per module. Permanent access to a specific module without subscription.

Plan buttons:

- Básico mensal: Começar no básico.
- Básico anual: Economizar no anual.
- Avançado mensal: Escolher recomendado.
- Avançado anual: Assinar avançado anual.
- Pagamento por módulo: Ver módulos avulsos.

### Sobre Nós

The Sobre Nós page explains the Archlab.ai thesis, not a long institutional story. It includes a headline, product thesis, what the product defends, how it teaches, who it serves, and a call to action.

Headline: "Formamos profissionais que sabem dirigir IA para entregar software real."

Core thesis: AI already writes code, so the differentiator is knowing what to ask, how to validate delivery, how to explain trade-offs, and how to build quality systems.

## Learner App

The learner app is the first prototype focus. Mentor and recruiter areas are out of scope for the first cut.

The app menu contains Diagnóstico, Mapa de Domínio, Trilha, Módulo Atual, Biblioteca, Defesa, Evidências, and Comunidade.

The Diário de IA is a side drawer, not a separate page.

## Entry Flow

The entry screen has two paths: Descobrir minha trilha and Ver aluno em andamento.

Descobrir minha trilha starts onboarding.

Ver aluno em andamento opens persona selection.

Persona selection uses cards with name, profile, track, current state, Pontos de Domínio, and main open gap. Selecting a persona loads simulated learner data and opens Mapa de Domínio.

## Personas

The prototype uses partially shared data across personas. Only the profile, goal, track, module state, Gate state, points, gaps, and evidence differ.

- Amanda Costa: Dev em Atualização, Engenharia de Software Moderna, Gate em defesa, 640 Pontos de Domínio, gap around justifying a pre-commit hook.
- Lucas Almeida: Dev em Formação, Programação com IA desde o primeiro dia, Ambiente Guiado iniciado, 180 Pontos de Domínio.
- Marina Rocha: Dev em Atualização, Engenharia de Software Moderna, tests passing but Socratic defense found a gap in edge cases, 520 Pontos de Domínio.
- Rafael Nunes: Dev em Atualização, Arquitetura de Software Aplicada, studying DDD and modularity, 710 Pontos de Domínio.
- Bianca Torres: Dev em Formação, Programação com IA desde o primeiro dia, consumed resources but has no dominated Gate yet, 260 Pontos de Domínio.
- Eduardo Lima: Dev em Atualização, IA para Engenharia de Software, Gate dominated in the AI engineering environment module, 920 Pontos de Domínio.

## Diagnosis

The Diagnóstico flow has two steps: Diagnóstico de Perfil and Descubra como você aprende.

Diagnóstico de Perfil identifies whether the learner is a Dev em Formação, Dev em Atualização, or closer to an architecture-focused path.

Questions:

1. Qual frase descreve melhor seu momento?
2. Como você costuma aprender melhor?
3. Qual parte mais te preocupa hoje?
4. Qual é seu nível de confiança com testes?
5. Qual é seu objetivo principal?

Descubra como você aprende identifies the learner's initial study preference.

Profiles:

- Aprende por Exemplo.
- Aprende por Prática.
- Aprende por Conceito.
- Aprende por Explicação.

Questions:

1. Quando você encontra um conceito novo, o que mais ajuda primeiro?
2. Quando um código não funciona, o que você prefere fazer?
3. Depois de assistir uma explicação, quando você sente que aprendeu?
4. Como a IA deve te ajudar melhor?

The result is treated as an initial preference, not a fixed psychological label. The interface should communicate that the system recalibrates as the learner advances.

## Adaptive Study Plan

After diagnosis, the prototype shows Resultado do Diagnóstico and Plano de Estudo Adaptativo.

The plan shows detected profile, learning preference, recommended track, mandatory module, why the recommendation was made, initial steps, and next action.

The learner can change the recommended track with a simulated dropdown. Changing the track shows feedback that the plan was adjusted while the mandatory module remains.

## Tracks

The initial tracks are:

- Programação com IA desde o primeiro dia.
- Engenharia de Software Moderna.
- Arquitetura de Software Aplicada.
- IA para Engenharia de Software.

Every track starts with Criando seu Ambiente de Engenharia com IA as the mandatory module.

Programação com IA desde o primeiro dia modules:

1. Criando seu Ambiente de Engenharia com IA.
2. Primeiros programas com feedback de IA.
3. Entrada, saída e erros.
4. Funções, testes e casos de borda.
5. Pequenos projetos explicáveis.
6. Primeiro portfólio no GitHub.

Engenharia de Software Moderna modules:

1. Criando seu Ambiente de Engenharia com IA.
2. TDD com IA sem perder controle.
3. Refatoração segura com testes.
4. Design simples e decisões técnicas.
5. Revisão crítica de código gerado por IA.
6. Projeto de portfólio verificável.

Arquitetura de Software Aplicada modules:

1. Criando seu Ambiente de Engenharia com IA.
2. Modularidade e limites.
3. DDD aplicado sem exagero.
4. APIs, contratos e evolução.
5. Microsserviços e trade-offs.
6. ADRs e defesa arquitetural.

IA para Engenharia de Software modules:

1. Criando seu Ambiente de Engenharia com IA.
2. Prompts, contexto e tarefas verificáveis.
3. Agentes para TDD e revisão.
4. Plugins, permissões e automação.
5. Integração de IA em sistemas.
6. Projeto assistido por agentes.

## Mapa de Domínio

Mapa de Domínio is the learner's home inside the app.

It shows Pontos de Domínio, Domínios Demonstrados, Gates em defesa, Lacunas Abertas, and Conteúdo Consumido.

It highlights the current mandatory module, its Gate state, and the next action.

It also shows transversal capabilities:

- Programação.
- Testes e TDD.
- Uso crítico de IA.
- Arquitetura e design.
- Comunicação técnica.
- Segurança e responsabilidade.
- Portfólio e evidência.

Each capability uses levels: Introdução, Prática, Defesa, and Domínio.

Lacunas Abertas are actionable items with origin, affected capability, recommended resource, and next action. A gap closes only with new evidence, not merely by consuming content.

## Módulo Atual

The first current module is Criando seu Ambiente de Engenharia com IA.

The page includes module summary, Gate state, possible points, content progress, required evidence, checklist, module resources, Ambiente Guiado, Ambiente Avaliativo, Defesa Socrática, and Diário de IA access.

Checklist:

- Contexto para agentes.
- Hooks de qualidade.
- Skills do ambiente.
- Plugins e integrações.
- Prompts e Meus Prompts.
- Testes como guarda-corpo.
- Segurança do ambiente.
- Diário de IA.

The Gate for this module requires six evidence items:

1. Checklist do ambiente concluído.
2. Hook de qualidade escolhido e justificado.
3. Skill escolhida e explicada.
4. Plugin simulado conectado with permissions understood.
5. Diário de IA filled.
6. Defesa Socrática por Áudio approved.

## Biblioteca

Biblioteca is a support resource catalog, not the main progress mechanism.

Resource types include videos, tutorials, prompts, guides, examples, and mentoring recordings.

Topics include Codex, Claude Code, design system, Copilot, Cursor, Figma, GitHub, hooks, skills, plugins, security, TDD, and architecture.

Cards include a visual cover, type, duration, title, short description, progress, points, and related gap.

The prototype includes a simulated player with play/pause, progress, completion, and the message: "Este recurso ajuda, mas não conclui domínio sozinho."

Prompts de Partida are grouped as Explorar, Construir, and Defender. Learners can save prompts to Meus Prompts and use them in Diário de IA.

## Defesa Socrática

Defesa Socrática is a guided assessment, not a generic chat.

The page shows module context, Gate state, submitted evidence, open gaps, active learning profile, one Socratic question at a time, audio response controls, text fallback, transcription, AI analysis, and attempt history.

Audio is the main mode. The prototype simulates recording, waveform, transcription, and analysis.

Text is an accessibility fallback. Paste is blocked in this input. When paste is attempted, the message is: "Esta etapa avalia sua explicação. Escreva com suas palavras ou grave sua resposta."

The learner can retry a defense. Attempts are preserved, and improvement after feedback earns more points.

## Evidências

Evidências is the learner's living portfolio.

It shows learner summary, current profile, track, Pontos de Domínio, demonstrated domains, dominated Gates, open gaps, module evidence cards, timeline, artifacts, and trust signals.

Artifacts include tests, technical decisions, Diário de IA entries, defense transcriptions, saved prompts, and simulated repositories.

The timeline includes diagnosis, environment start, video completion, hook choice, Diário de IA, defense submission, gap discovery, retry, and Gate domination.

Actions are simulated: open repository, view Diário de IA, view defense transcript, and share profile.

## Comunidade

Comunidade reinforces learning through technical collaboration without becoming a social feed.

Sections:

- Discussões por módulo.
- Defesas em destaque.
- Grupos de estudo.
- Pedidos de feedback.
- Mentorias abertas.
- Grupos no Discord.

Grupos no Discord are project-based groups where learners collaborate, compare approaches, and help each other. Collaboration never replaces individual defense.

Example groups:

- SaaS de tarefas com IA.
- App de estudos com IA socrática.
- Marketplace com testes fortes.
- Observabilidade para agentes.
- Design system para produto AI-first.

## Diário de IA

Diário de IA is a side drawer available from the app top bar and relevant module flows.

Fields:

- O que pedi à IA.
- Por que pedi.
- O que aceitei.
- O que rejeitei ou corrigi.
- Como validei.
- O que aprendi.

Actions:

- Salvar rascunho.
- Marcar como pronto.
- Usar na defesa.

States:

- Incompleto.
- Pronto para defesa.
- Usado na defesa.
- Aceito como evidência.

Message: "O Diário de IA não avalia se você usou IA. Avalia se você manteve responsabilidade técnica."

## Points

The prototype uses simulated Pontos de Domínio:

- Conteúdo consumido: +10.
- Quiz concluído: +20.
- Testes passando: +40.
- Diário de IA: +40.
- Defesa socrática enviada: +80.
- Melhoria após feedback: +100.
- Gate dominado: +200.

## Essential Simulated Interactions

The prototype should support these simulated interactions:

1. Select persona.
2. Complete diagnosis.
3. Change recommended track in the adaptive plan.
4. Navigate through the sidebar.
5. Mark a resource as completed.
6. Save a Prompt de Partida to Meus Prompts.
7. Fill Diário de IA.
8. Validate the AI Engineering Environment checklist.
9. Start Defesa Socrática.
10. Simulate audio recording.
11. Submit defense.
12. Change Gate state to Dominado.
13. Increase Pontos de Domínio.
14. Update Perfil de Evidências.
15. Join a Discord group with simulated feedback.

## Out of Scope

The first prototype does not include backend, database, real authentication, real checkout, real GitHub integration, real Discord integration, real audio recording, real transcription, real AI assessment, real file upload, real video player, real plugin permissions, real hook creation, real skill creation, real repository creation, mentor area, or recruiter area.

## Done Criteria

The prototype is ready when a 5 to 8 minute demo can show public pages, diagnosis, adaptive plan, Mapa de Domínio, Módulo Atual, resource completion, Diário de IA, Socratic audio defense, points and Gate updates, Evidências, and Comunidade with Discord groups.

Technical done criteria: one command to run, no backend, no visible console errors during the main demo flow, coherent desktop layout, basic responsiveness, and design system applied.
