# Archlab.ai Fake Data

This document centralizes the simulated content used by the first React prototype.

## Personas

| Name          | Profile            | Goal                                        | Track                                   | State                    | Points | Main gap                                     |
| ------------- | ------------------ | ------------------------------------------- | --------------------------------------- | ------------------------ | ------ | -------------------------------------------- |
| Amanda Costa  | Dev em Atualização | Modernizar sua prática de engenharia com IA | Engenharia de Software Moderna          | Gate em defesa           | 640    | Justificar hook antes do commit              |
| Lucas Almeida | Dev em Formação    | Aprender programação com IA desde o começo  | Programação com IA desde o primeiro dia | Ambiente Guiado iniciado | 180    | Explicar entrada, saída e erro               |
| Marina Rocha  | Dev em Atualização | Melhorar TDD, refatoração e revisão crítica | Engenharia de Software Moderna          | Lacuna em casos de borda | 520    | Explicar caso de entrada vazia               |
| Rafael Nunes  | Dev em Atualização | Melhorar decisões arquiteturais             | Arquitetura de Software Aplicada        | Estudando modularidade   | 710    | Diferenciar módulo, domínio e serviço        |
| Bianca Torres | Dev em Formação    | Construir primeiro portfólio verificável    | Programação com IA desde o primeiro dia | Recursos consumidos      | 260    | Produzir primeira evidência de domínio       |
| Eduardo Lima  | Dev em Atualização | Montar ambiente com hooks, skills e plugins | IA para Engenharia de Software          | Gate dominado            | 920    | Nenhuma lacuna crítica no módulo obrigatório |

## Learning Profiles

| Profile                | Description                                                 | Socratic adaptation                               |
| ---------------------- | ----------------------------------------------------------- | ------------------------------------------------- |
| Aprende por Exemplo    | Prefers seeing a similar solution before trying             | Compare the learner's answer with an example      |
| Aprende por Prática    | Prefers trying, failing quickly, and receiving feedback     | Ask for small changes and observations            |
| Aprende por Conceito   | Prefers understanding the rule behind the code              | Ask for the general model behind the decision     |
| Aprende por Explicação | Learns by teaching, defending, and verbalizing the decision | Ask the learner to explain as if mentoring a peer |

## Tracks and Modules

### Programação com IA desde o primeiro dia

1. Criando seu Ambiente de Engenharia com IA
2. Primeiros programas com feedback de IA
3. Entrada, saída e erros
4. Funções, testes e casos de borda
5. Pequenos projetos explicáveis
6. Primeiro portfólio no GitHub

### Engenharia de Software Moderna

1. Criando seu Ambiente de Engenharia com IA
2. TDD com IA sem perder controle
3. Refatoração segura com testes
4. Design simples e decisões técnicas
5. Revisão crítica de código gerado por IA
6. Projeto de portfólio verificável

### Arquitetura de Software Aplicada

1. Criando seu Ambiente de Engenharia com IA
2. Modularidade e limites
3. DDD aplicado sem exagero
4. APIs, contratos e evolução
5. Microsserviços e trade-offs
6. ADRs e defesa arquitetural

### IA para Engenharia de Software

1. Criando seu Ambiente de Engenharia com IA
2. Prompts, contexto e tarefas verificáveis
3. Agentes para TDD e revisão
4. Plugins, permissões e automação
5. Integração de IA em sistemas
6. Projeto assistido por agentes

## Resources

| Title                                      | Type     | Theme         | Tool or focus  | Duration | Points | Related gap                          |
| ------------------------------------------ | -------- | ------------- | -------------- | -------- | ------ | ------------------------------------ |
| Como montar contexto para agentes          | Vídeo    | IA            | Contexto       | 12 min   | 10     | Pedir ajuda sem contexto suficiente  |
| Hooks como guarda-corpo de qualidade       | Vídeo    | Hooks         | Testes         | 10 min   | 10     | Justificar hook antes do commit      |
| Skills: procedimentos reutilizáveis        | Tutorial | Skills        | Agentes        | 18 min   | 10     | Saber quando usar uma skill          |
| Plugins e integrações com segurança        | Tutorial | Plugins       | Permissões     | 16 min   | 10     | Entender risco de permissões         |
| Codex na prática                           | Tutorial | IA            | Codex          | 20 min   | 10     | Delegar tarefa pequena e verificável |
| Claude Code para refatoração               | Tutorial | Refatoração   | Claude Code    | 22 min   | 10     | Revisar diffs e preservar intenção   |
| Design System com IA                       | Tutorial | Design system | Componentes    | 24 min   | 10     | Manter consistência visual           |
| GitHub Copilot com testes                  | Vídeo    | TDD           | GitHub Copilot | 15 min   | 10     | Não aceitar sugestão cegamente       |
| Cursor e contexto de projeto               | Tutorial | IA            | Cursor         | 17 min   | 10     | Preparar contexto antes de pedir     |
| Figma para protótipos com IA               | Tutorial | Design        | Figma          | 14 min   | 10     | Explorar visual sem perder direção   |
| Registro de uso de IA sem burocracia       | Guia     | Diário de IA  | Evidência      | 8 min    | 10     | Explicar o que aceitou e rejeitou    |
| Defesa socrática: explicando suas decisões | Vídeo    | Defesa        | Comunicação    | 11 min   | 10     | Defender raciocínio técnico          |

## Starter Prompts

### Explorar

- Liste casos de borda para esta função, mas não implemente ainda.
- Quais riscos técnicos eu deveria considerar antes de escolher esta abordagem?
- Que perguntas eu deveria responder antes de escrever código?

### Construir

- Me ajude a escrever testes para este comportamento, sem implementar a solução.
- Sugira um plano de refatoração em passos pequenos, sem alterar a API pública.
- Revise este teste e diga que comportamento ele não cobre.

### Defender

- Me faça perguntas difíceis sobre esta decisão técnica.
- Compare duas alternativas para este hook e aponte trade-offs.
- Aponte o que eu precisaria explicar para defender esta solução em uma revisão.

## AI Diary Example

O que pedi à IA: Pedi exemplos de hooks de pré-commit para um projeto React com testes.

Por que pedi: Eu queria entender quais verificações reduzem risco antes de registrar mudanças no histórico.

O que aceitei: Aceitei rodar testes rápidos antes do commit.

O que rejeitei ou corrigi: Rejeitei rodar todos os testes lentos localmente porque isso atrapalharia commits pequenos.

Como validei: Comparei o hook com o risco real do módulo e mantive uma verificação rápida.

O que aprendi: Um hook útil precisa bloquear erro frequente sem tornar o fluxo pesado demais.

## Socratic Questions

### AI Engineering Environment

- Você escolheu um hook antes do commit. Que risco esse hook reduz?
- Por que esse hook deve rodar antes do commit, e não só no CI?
- O que você rejeitou da sugestão da IA, e por quê?
- Se o projeto crescesse e os testes ficassem lentos, como você ajustaria esse hook?
- Que permissão do plugin GitHub exige mais cuidado?
- Como você validou que a resposta da IA não quebrou o contrato da tarefa?

### TDD

- Por que esse teste cobre esse caso de borda?
- O que acontece se a entrada for nula?
- Qual teste falharia se a regra de desconto mudasse?
- Que comportamento ainda não está coberto?

### Architecture

- Qual limite de módulo você está defendendo?
- Que alternativa arquitetural você descartou?
- O que mudaria se o requisito exigisse mais escala?
- Qual decisão deveria virar ADR?

## Open Gaps

| Gap                                                      | Origin | Capability                   | Recommended resource                  | Next action                         |
| -------------------------------------------------------- | ------ | ---------------------------- | ------------------------------------- | ----------------------------------- |
| Você explicou o hook, mas não conectou ao risco reduzido | Defesa | Segurança e responsabilidade | Hooks como guarda-corpo de qualidade  | Refazer defesa com exemplo concreto |
| Seu Diário de IA não mostra como a sugestão foi validada | Diário | Uso crítico de IA            | Registro de uso de IA sem burocracia  | Completar campo Como validei        |
| Você passou nos testes, mas não explicou entrada vazia   | Teste  | Testes e TDD                 | Defesa socrática: explicando decisões | Adicionar explicação na defesa      |
| Você consumiu recursos, mas ainda não produziu evidência | Módulo | Portfólio e evidência        | Como montar contexto para agentes     | Iniciar Ambiente Avaliativo         |
| Você confundiu domínio com serviço de aplicação          | Quiz   | Arquitetura e design         | DDD aplicado sem exagero              | Comparar duas modelagens            |

## Evidence Timeline Events

- Diagnóstico concluído.
- Perfil de aprendizagem identificado.
- Plano adaptativo criado.
- Ambiente de Engenharia com IA iniciado.
- Vídeo concluído.
- Hook de qualidade escolhido.
- Skill do ambiente selecionada.
- Plugin GitHub conectado em simulação.
- Diário de IA marcado como pronto.
- Defesa por áudio enviada.
- Lacuna aberta identificada.
- Nova tentativa enviada.
- Gate de Domínio dominado.
- Perfil de Evidências atualizado.

## Discord Groups

| Group                               | Theme                | Level         | Related track                    | Students | Objective                                               | Approaches                                  |
| ----------------------------------- | -------------------- | ------------- | -------------------------------- | -------- | ------------------------------------------------------- | ------------------------------------------- |
| SaaS de tarefas com IA              | Produto web          | Intermediário | Engenharia de Software Moderna   | 42       | Criar um SaaS pequeno com agentes de produtividade      | Monólito modular vs microsserviços pequenos |
| App de estudos com IA socrática     | Educação e IA        | Intermediário | IA para Engenharia de Software   | 36       | Explorar defesa guiada e avaliação por explicação       | Chat livre vs defesa guiada                 |
| Marketplace com testes fortes       | TDD e domínio        | Avançado      | Engenharia de Software Moderna   | 28       | Construir regras de domínio com testes fortes           | Camada de domínio rica vs serviços simples  |
| Observabilidade para agentes        | Logs e avaliação     | Avançado      | IA para Engenharia de Software   | 21       | Medir e auditar respostas de agentes                    | Eventos estruturados vs logs textuais       |
| Design system para produto AI-first | Design e componentes | Intermediário | Arquitetura de Software Aplicada | 31       | Criar componentes consistentes para produto educacional | Tokens globais vs componentes locais        |

## Pricing

| Plan            | Price        | Notes                                                          |
| --------------- | ------------ | -------------------------------------------------------------- |
| Básico mensal   | R$ 89/mês    | Trilhas, assistente socrático, Discord, newsletter semanal     |
| Básico anual    | R$ 690/ano   | About R$ 57/mês, 36% discount                                  |
| Avançado mensal | R$ 169/mês   | Recommended, includes 4 reviews per month with senior engineer |
| Avançado anual  | R$ 1.390/ano | About R$ 116/mês, 31% discount, Anthropic live transcriptions  |
| Módulo avulso   | R$ 49-129    | Permanent access to one module                                 |

## Simulated States

Gate states:

- Em preparação.
- Em defesa.
- Dominado.

Resource states:

- Não iniciado.
- Em andamento.
- Concluído.
- Recomendado.

Diário de IA states:

- Incompleto.
- Pronto para defesa.
- Usado na defesa.
- Aceito como evidência.

Plugin states:

- Conectado.
- Disponível.
- Pendente.
- Ativo.
- Não configurado.
