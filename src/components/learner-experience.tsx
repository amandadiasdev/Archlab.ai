import { type ChangeEvent, type ClipboardEvent, type ComponentType, type RefObject, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  BookMarked,
  CheckCircle2,
  CircleDot,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Activity,
  GitBranch,
  Mic,
  LayoutDashboard,
  NotebookTabs,
  Search,
  Link2,
  RefreshCw,
  Bell,
  Flame,
  UserCircle2,
  MessageSquareText,
  Send,
  Timer,
  Shield,
  Trophy,
  Accessibility,
  Share2,
  Play,
  UsersRound,
  Users,
  FileText,
  PlusCircle,
} from "lucide-react";
import { motion } from "motion/react";

import videoThumbnail1 from "@/assets/1.png";
import videoThumbnail2 from "@/assets/2.png";
import videoThumbnail3 from "@/assets/3.png";
import videoThumbnail4 from "@/assets/4.png";
import profileWoman from "@/assets/perfil_mulher.png";
import profileMan from "@/assets/perfil_homem.png";
import type { DiaryState } from "@/components/ai-diary-drawer";
import { BrandLogo } from "@/components/brand-logo";
import { GateStatusBadge } from "@/components/gate-status-badge";
import { MetricCard } from "@/components/metric-card";
import { PersonaCard } from "@/components/persona-card";
import { ResourceCard } from "@/components/resource-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Toast } from "@/components/toast";
import { TimelineEvent } from "@/components/timeline-event";
import { cn } from "@/lib/utils";

type Theme = "dark" | "light";
type LearnerPage = "mapa" | "diagnostico" | "trilha" | "modulo" | "projetos" | "biblioteca" | "defesa" | "evidencias" | "portfolio" | "comunidade" | "blog" | "diary";
type LearnerMode = "selection" | "shell";
type GateState = "Em preparação" | "Em defesa" | "Dominado";
type LearningProfile = "Aprende por Exemplo" | "Aprende por Prática" | "Aprende por Conceito" | "Aprende por Explicação";
type Track =
  | "Programação com IA desde o primeiro dia"
  | "Engenharia de Software Moderna"
  | "Arquitetura de Software Aplicada"
  | "IA para Engenharia de Software";
type DiagnosisStage = "profile" | "learning" | "result";

type LearnerExperienceProps = {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onBackToPublic: () => void;
  initialEntry?: "selection" | "diagnostico";
  initialPersona?: "Marina Rocha" | "Lucas Almeida";
};

type Persona = {
  name: "Marina Rocha" | "Lucas Almeida";
  profile: string;
  goal: string;
  track: Track;
  state: GateState;
  points: number;
  gap: string;
  learningProfile: string;
};

type DiagnosisQuestion = {
  id: string;
  stage: Exclude<DiagnosisStage, "result">;
  prompt: string;
  options: { label: string; value: string }[];
};

type DiagnosisAnswerMap = Record<string, string>;
type TrackModule = {
  title: string;
  objective: string;
  evidenceType: string;
  state: "Não iniciado" | "Em andamento" | "Recomendado" | "Concluído" | "Dominado";
  progress: string;
  points: string;
  highlighted?: boolean;
};
type TrackPreview = {
  name: Track;
  summary: string;
  focus: string;
};
type TrackDetails = {
  description: string;
  contentProgress: string;
  demonstratedDomains: string;
  points: string;
  modules: TrackModule[];
  horizons: TrackPreview[];
};
type ChecklistItem = {
  key: string;
  label: string;
  description: string;
};
type LibraryResource = {
  id: string;
  type: "Vídeo" | "Tutorial" | "Prompt" | "Guia" | "Exemplo" | "Mentoria" | "Projeto" | "Defesa";
  track: Track;
  module: string;
  theme: string;
  status: "Não iniciado" | "Em andamento" | "Concluído" | "Recomendado";
  title: string;
  description: string;
  progress: number;
  points: number;
  relatedGap: string;
  duration: string;
  canOpenPlayer: boolean;
};
type StarterPromptGroup = {
  title: "Explorar" | "Construir" | "Defender";
  prompts: string[];
};
type TimelineEntry = {
  title: string;
  description: string;
  time: string;
};

type DiaryHistoryEntry = {
  id: string;
  time: string;
  title: string;
  details: string;
  status: DiaryState;
  transcription: string;
};

type CommunityPost = {
  id: string;
  title: string;
  summary: string;
  author: string;
  track: Track;
  tags: string[];
  category: "Dica" | "Aprendizado" | "Projeto";
  href: string;
  publishedAt: string;
};

type ForumReply = {
  id: string;
  author: string;
  message: string;
  type: "texto" | "audio" | "imagem";
  attachmentName?: string;
  postedAt: string;
};

type ReplyDraftState = {
  text: string;
  attachment: {
    kind: "audio" | "imagem" | null;
    name: string | null;
  };
};

type DiscordGroup = {
  project: string;
  theme: string;
  level: string;
  track: Track;
  members: number;
  objective: string;
  approaches: string;
  category: "Projeto" | "Aprendizado";
  discordUrl: string;
};

type EvidenceProject = {
  track: Track;
  projectName: string;
  githubUrl: string;
  description: string;
  projectType: string;
  toolsUsed: string;
  language: string;
  implementedFeatures: string[];
  challenges: string[];
  solutions: string[];
  results: string;
  learnings: string;
  status: "Concluído" | "Em andamento" | "Recomendado";
};

type DefenseSnapshot = {
  verdict: string;
  gap: string;
  nextAction: string;
};

type DashboardLaunchCard = {
  id: string;
  type: "Curso" | "Projeto";
  title: string;
  author: string;
  duration: string;
  isNew: boolean;
  imageSrc: string;
};

type ContinueCard = {
  id: string;
  title: string;
  imageSrc: string;
};

const dashboardLaunches: DashboardLaunchCard[] = [
  {
    id: "launch-01",
    type: "Curso",
    title: "Arquitetura de Prompts e Contexto",
    author: "Marina Rocha",
    duration: "18:12",
    isNew: true,
    imageSrc: videoThumbnail1,
  },
  {
    id: "launch-02",
    type: "Projeto",
    title: "Projeto de Refatoração com TDD",
    author: "Lucas Almeida",
    duration: "26:05",
    isNew: false,
    imageSrc: videoThumbnail2,
  },
  {
    id: "launch-03",
    type: "Curso",
    title: "Defesa Socrática de Decisões",
    author: "Equipe Archlab",
    duration: "14:33",
    isNew: true,
    imageSrc: videoThumbnail3,
  },
  {
    id: "launch-04",
    type: "Projeto",
    title: "Pipeline de Qualidade em Produção",
    author: "Marina Rocha",
    duration: "09:45",
    isNew: false,
    imageSrc: videoThumbnail4,
  },
];

const continueWatchingCards: ContinueCard[] = [
  {
    id: "continue-01",
    title: "Hooks de segurança em 6 passos",
    imageSrc: videoThumbnail2,
  },
  {
    id: "continue-02",
    title: "Como defender uma decisão de arquitetura",
    imageSrc: videoThumbnail3,
  },
  {
    id: "continue-03",
    title: "Criando tarefas verificáveis para IA",
    imageSrc: videoThumbnail4,
  },
  {
    id: "continue-04",
    title: "Testes para não perder o controle",
    imageSrc: videoThumbnail1,
  },
];

const personas: Persona[] = [
  {
    name: "Lucas Almeida",
    profile: "Dev em Formação",
    goal: "Aprender programação com IA desde o começo",
    track: "Programação com IA desde o primeiro dia",
    state: "Em preparação",
    points: 180,
    gap: "Explicar entrada, saída e erro",
    learningProfile: "Aprende por Exemplo",
  },
  {
    name: "Marina Rocha",
    profile: "Dev em Atualização",
    goal: "Melhorar TDD, refatoração e revisão crítica",
    track: "Engenharia de Software Moderna",
    state: "Em defesa",
    points: 520,
    gap: "Explicar caso de entrada vazia",
    learningProfile: "Aprende por Conceito",
  },
];

const learnerPages: { key: LearnerPage; label: string }[] = [
  { key: "diagnostico", label: "Diagnóstico" },
  { key: "mapa", label: "Mapa de Domínio" },
  { key: "trilha", label: "Trilha" },
  { key: "modulo", label: "Últimos estudos" },
  { key: "projetos", label: "Projetos" },
  { key: "biblioteca", label: "Biblioteca" },
  { key: "defesa", label: "Defesa" },
  { key: "evidencias", label: "Evidências" },
  { key: "portfolio", label: "Portfólio público" },
  { key: "comunidade", label: "Comunidade" },
  { key: "blog", label: "Tutoriais e blog" },
  { key: "diary", label: "Diário de IA" },
];

const learnerSidebarSections: Array<{
  heading?: string;
  items: Array<{ key: LearnerPage; label: string; icon: ComponentType<{ className?: string }> }>;
}> = [
  {
    heading: undefined,
    items: [
      { icon: LayoutDashboard, key: "mapa", label: "Meu Progresso" },
      { icon: BookMarked, key: "trilha", label: "Formações e Trilhas" },
    ],
  },
  {
      heading: "Outros conteúdos",
      items: [
        { icon: NotebookTabs, key: "biblioteca", label: "Biblioteca" },
        { icon: GitBranch, key: "modulo", label: "Últimos estudos" },
        { icon: UsersRound, key: "projetos", label: "Projetos" },
        { icon: Link2, key: "portfolio", label: "Portfólio público" },
        { icon: Activity, key: "comunidade", label: "Comunidade" },
        { icon: FileText, key: "blog", label: "Tutoriais e blog" },
      ],
  },
];

const mapMetrics = [
  {
    icon: Shield,
    label: "Domínios Demonstrados",
    value: "2",
    detail: "Artefatos aceitos como prova de entendimento.",
  },
  {
    icon: Users,
    label: "Gates em defesa",
    value: "1",
    detail: "O módulo obrigatório está em defesa.",
  },
  {
    icon: BookOpen,
    label: "Lacunas Abertas",
    value: "5",
    detail: "Cada lacuna mostra o próximo passo acionável.",
  },
  {
    icon: LayoutDashboard,
    label: "Conteúdo Consumido",
    value: "12",
    detail: "Conteúdo ajuda, mas não fecha domínio sozinho.",
  },
];

const personaAvatars: Record<Persona["name"], string> = {
  "Marina Rocha": profileWoman,
  "Lucas Almeida": profileMan,
};

const domainCapabilities = [
  { label: "Programação", active: "Prática", note: "Consegue produzir código com apoio e pequenas correções." },
  { label: "Testes e TDD", active: "Prática", note: "Já usa testes como guarda-corpo para mudanças simples." },
  { label: "Uso crítico de IA", active: "Defesa", note: "Sabe explicar o que aceitou e o que rejeitou da IA." },
  { label: "Arquitetura e design", active: "Introdução", note: "Ainda está consolidando limites e modularidade." },
  { label: "Comunicação técnica", active: "Defesa", note: "Consegue defender decisões com raciocínio legível." },
  { label: "Segurança e responsabilidade", active: "Prática", note: "Reconhece risco de permissão, segredo e automação cega." },
  { label: "Portfólio e evidência", active: "Introdução", note: "Precisa transformar mais trabalho em evidência visível." },
] as const;

const openGaps = [
  {
    origin: "Defesa",
    capability: "Segurança e responsabilidade",
    resource: "Hooks como guarda-corpo de qualidade",
    nextAction: "Refazer a defesa com um exemplo concreto do risco reduzido.",
  },
  {
    origin: "Diário de IA",
    capability: "Uso crítico de IA",
    resource: "Registro de uso de IA sem burocracia",
    nextAction: "Completar o campo 'Como validei' antes de seguir.",
  },
  {
    origin: "Teste",
    capability: "Testes e TDD",
    resource: "Defesa socrática: explicando suas decisões",
    nextAction: "Explicar o caso de entrada vazia na próxima tentativa.",
  },
  {
    origin: "Módulo",
    capability: "Portfólio e evidência",
    resource: "Como montar contexto para agentes",
    nextAction: "Abrir o ambiente avaliativo e produzir a primeira evidência.",
  },
  {
    origin: "Quiz",
    capability: "Arquitetura e design",
    resource: "DDD aplicado sem exagero",
    nextAction: "Comparar módulo, domínio e serviço em uma resposta curta.",
  },
] as const;

const moduleChecklist: ChecklistItem[] = [
  {
    key: "context",
    label: "Contexto para agentes",
    description: "Definir um contexto útil antes de pedir qualquer execução.",
  },
  {
    key: "hooks",
    label: "Hooks de qualidade",
    description: "Escolher um guarda-corpo simples antes do commit.",
  },
  {
    key: "skills",
    label: "Skills do ambiente",
    description: "Explicar uma skill reutilizável com objetivo claro.",
  },
  {
    key: "plugins",
    label: "Plugins e integrações",
    description: "Conectar uma integração simulada e entender a permissão.",
  },
  {
    key: "prompts",
    label: "Prompts e Meus Prompts",
    description: "Guardar um prompt útil e explicar por que ele funciona.",
  },
  {
    key: "tests",
    label: "Testes como guarda-corpo",
    description: "Usar teste para proteger uma decisão importante.",
  },
  {
    key: "security",
    label: "Segurança do ambiente",
    description: "Evitar segredo exposto e automação cega.",
  },
  {
    key: "diary",
    label: "Diário de IA",
    description: "Registrar o que a IA sugeriu e como você validou.",
  },
];

const moduleResources = [
  {
    type: "Vídeo",
    title: "Como montar contexto para agentes",
    duration: "12 min",
    points: 10,
    relatedGap: "Entender por que contexto reduz retrabalho.",
  },
  {
    type: "Tutorial",
    title: "Hooks como guarda-corpo de qualidade",
    duration: "10 min",
    points: 10,
    relatedGap: "Escolher um hook antes do commit.",
  },
  {
    type: "Guia",
    title: "Registro de uso de IA sem burocracia",
    duration: "8 min",
    points: 10,
    relatedGap: "Completar o Diário de IA com responsabilidade.",
  },
  {
    type: "Exemplo",
    title: "Defesa socrática com caso de borda",
    duration: "9 min",
    points: 10,
    relatedGap: "Defender uma decisão usando evidência.",
  },
] as const;

const libraryResources: LibraryResource[] = [
  {
    id: "contexto-agentes",
    type: "Vídeo",
    track: "IA para Engenharia de Software",
    module: "Prompts, contexto e tarefas verificáveis",
    theme: "Contexto",
    status: "Recomendado",
    title: "Como montar contexto para agentes",
    description: "Mostra como pedir apoio sem transformar a IA em um atalho cego.",
    progress: 42,
    points: 10,
    relatedGap: "Pedir ajuda sem contexto suficiente",
    duration: "12 min",
    canOpenPlayer: true,
  },
  {
    id: "hooks-qualidade",
    type: "Tutorial",
    track: "Engenharia de Software Moderna",
    module: "Criando seu Ambiente de Engenharia com IA",
    theme: "Hooks",
    status: "Não iniciado",
    title: "Hooks como guarda-corpo de qualidade",
    description: "Explica como um hook pequeno reduz risco sem pesar o fluxo.",
    progress: 0,
    points: 10,
    relatedGap: "Justificar hook antes do commit",
    duration: "10 min",
    canOpenPlayer: false,
  },
  {
    id: "prompt-riscos",
    type: "Prompt",
    track: "IA para Engenharia de Software",
    module: "Prompts, contexto e tarefas verificáveis",
    theme: "Prompts",
    status: "Recomendado",
    title: "Liste riscos técnicos antes de implementar",
    description: "Um prompt curto para começar uma conversa com foco em risco e validação.",
    progress: 0,
    points: 10,
    relatedGap: "Abrir conversa antes de codar",
    duration: "6 min",
    canOpenPlayer: false,
  },
  {
    id: "diario-ia",
    type: "Guia",
    track: "Engenharia de Software Moderna",
    module: "Criando seu Ambiente de Engenharia com IA",
    theme: "Diário de IA",
    status: "Em andamento",
    title: "Registro de uso de IA sem burocracia",
    description: "Ajuda a registrar o que você aceitou, rejeitou e validou.",
    progress: 64,
    points: 10,
    relatedGap: "Explicar como validou a resposta da IA",
    duration: "8 min",
    canOpenPlayer: false,
  },
  {
    id: "adr-curto",
    type: "Exemplo",
    track: "Arquitetura de Software Aplicada",
    module: "ADRs e defesa arquitetural",
    theme: "Arquitetura",
    status: "Não iniciado",
    title: "Exemplo de ADR curto",
    description: "Mostra como defender uma decisão arquitetural sem exagero.",
    progress: 0,
    points: 10,
    relatedGap: "Comparar domínio, módulo e serviço",
    duration: "9 min",
    canOpenPlayer: false,
  },
  {
    id: "mentoria-tdd",
    type: "Mentoria",
    track: "Engenharia de Software Moderna",
    module: "TDD com IA sem perder controle",
    theme: "TDD",
    status: "Recomendado",
    title: "Mentoria: defesa de casos de borda",
    description: "Gravação simulada de uma revisão sobre testes e bordas importantes.",
    progress: 18,
    points: 10,
    relatedGap: "Explicar caso de entrada vazia",
    duration: "14 min",
    canOpenPlayer: true,
  },
  {
    id: "plugins-seguros",
    type: "Tutorial",
    track: "IA para Engenharia de Software",
    module: "Plugins, permissões e automação",
    theme: "Plugins",
    status: "Não iniciado",
    title: "Plugins e integrações com segurança",
    description: "Mostra como pensar permissão antes de ativar automação.",
    progress: 0,
    points: 10,
    relatedGap: "Entender risco de permissões",
    duration: "16 min",
    canOpenPlayer: false,
  },
  {
    id: "design-system",
    type: "Vídeo",
    track: "Arquitetura de Software Aplicada",
    module: "Modularidade e limites",
    theme: "Design system",
    status: "Em andamento",
    title: "Design System com IA",
    description: "Explica como manter consistência visual sem perder direção técnica.",
    progress: 51,
    points: 10,
    relatedGap: "Manter consistência visual",
    duration: "24 min",
    canOpenPlayer: true,
  },
  {
    id: "projeto-ambiente-ia",
    type: "Projeto",
    track: "Engenharia de Software Moderna",
    module: "Criando seu Ambiente de Engenharia com IA",
    theme: "Projeto de portfólio",
    status: "Recomendado",
    title: "Projeto: ambiente de engenharia com IA",
    description: "Entregue um repositório com configuração, checklist, registro de decisão e evidência de validação.",
    progress: 0,
    points: 0,
    relatedGap: "Transformar configuração em portfólio verificável",
    duration: "45 min",
    canOpenPlayer: false,
  },
  {
    id: "projeto-tdd-ia",
    type: "Projeto",
    track: "Engenharia de Software Moderna",
    module: "TDD com IA sem perder controle",
    theme: "Projeto de portfólio",
    status: "Não iniciado",
    title: "Projeto: feature pequena com TDD e IA",
    description: "Entregue uma mudança com teste inicial, uso registrado de IA e justificativa dos casos de borda.",
    progress: 0,
    points: 0,
    relatedGap: "Converter prática de teste em evidência",
    duration: "60 min",
    canOpenPlayer: false,
  },
  {
    id: "projeto-prompts-contexto",
    type: "Projeto",
    track: "IA para Engenharia de Software",
    module: "Prompts, contexto e tarefas verificáveis",
    theme: "Projeto de portfólio",
    status: "Recomendado",
    title: "Projeto: prompt auditável para tarefa técnica",
    description: "Entregue um prompt, a resposta obtida, as correções feitas e a validação aplicada antes de aceitar a saída.",
    progress: 0,
    points: 0,
    relatedGap: "Mostrar que a IA foi dirigida e verificada",
    duration: "45 min",
    canOpenPlayer: false,
  },
  {
    id: "projeto-plugins-permissoes",
    type: "Projeto",
    track: "IA para Engenharia de Software",
    module: "Plugins, permissões e automação",
    theme: "Projeto de portfólio",
    status: "Não iniciado",
    title: "Projeto: matriz de permissões para automação",
    description: "Entregue uma matriz simples com permissão, risco, mitigação e critério para ativar a automação.",
    progress: 0,
    points: 0,
    relatedGap: "Explicar automação segura",
    duration: "45 min",
    canOpenPlayer: false,
  },
  {
    id: "projeto-adr",
    type: "Projeto",
    track: "Arquitetura de Software Aplicada",
    module: "ADRs e defesa arquitetural",
    theme: "Projeto de portfólio",
    status: "Não iniciado",
    title: "Projeto: ADR defendível",
    description: "Entregue um ADR curto com contexto, decisão, alternativas rejeitadas e evidência que sustenta a escolha.",
    progress: 0,
    points: 0,
    relatedGap: "Converter decisão arquitetural em evidência",
    duration: "50 min",
    canOpenPlayer: false,
  },
  {
    id: "projeto-modularidade",
    type: "Projeto",
    track: "Arquitetura de Software Aplicada",
    module: "Modularidade e limites",
    theme: "Projeto de portfólio",
    status: "Não iniciado",
    title: "Projeto: mapa de limites do sistema",
    description: "Entregue um diagrama de módulos com responsabilidades, contratos e motivo dos limites escolhidos.",
    progress: 0,
    points: 0,
    relatedGap: "Explicar limites e contratos",
    duration: "55 min",
    canOpenPlayer: false,
  },
  {
    id: "defesa-ambiente-ia",
    type: "Defesa",
    track: "Engenharia de Software Moderna",
    module: "Criando seu Ambiente de Engenharia com IA",
    theme: "Defesa socrática",
    status: "Recomendado",
    title: "Defesa socrática do ambiente de engenharia",
    description: "Perguntas finais para demonstrar que você sabe explicar o ambiente, as validações e os riscos controlados.",
    progress: 0,
    points: 0,
    relatedGap: "Demonstrar domínio do módulo",
    duration: "10 min",
    canOpenPlayer: false,
  },
  {
    id: "defesa-tdd-ia",
    type: "Defesa",
    track: "Engenharia de Software Moderna",
    module: "TDD com IA sem perder controle",
    theme: "Defesa socrática",
    status: "Não iniciado",
    title: "Defesa socrática de TDD com IA",
    description: "Perguntas finais para demonstrar que você sabe testar, justificar casos de borda e validar sugestões da IA.",
    progress: 0,
    points: 0,
    relatedGap: "Defender casos de borda",
    duration: "10 min",
    canOpenPlayer: false,
  },
  {
    id: "defesa-prompts-contexto",
    type: "Defesa",
    track: "IA para Engenharia de Software",
    module: "Prompts, contexto e tarefas verificáveis",
    theme: "Defesa socrática",
    status: "Recomendado",
    title: "Defesa socrática de prompts e contexto",
    description: "Perguntas finais para demonstrar que você sabe pedir, limitar e verificar uma entrega feita com apoio de IA.",
    progress: 0,
    points: 0,
    relatedGap: "Explicar contexto e validação",
    duration: "10 min",
    canOpenPlayer: false,
  },
  {
    id: "defesa-plugins-permissoes",
    type: "Defesa",
    track: "IA para Engenharia de Software",
    module: "Plugins, permissões e automação",
    theme: "Defesa socrática",
    status: "Não iniciado",
    title: "Defesa socrática de plugins e permissões",
    description: "Perguntas finais para demonstrar que você sabe avaliar permissão, automação e risco operacional.",
    progress: 0,
    points: 0,
    relatedGap: "Explicar risco de permissões",
    duration: "10 min",
    canOpenPlayer: false,
  },
  {
    id: "defesa-adr",
    type: "Defesa",
    track: "Arquitetura de Software Aplicada",
    module: "ADRs e defesa arquitetural",
    theme: "Defesa socrática",
    status: "Não iniciado",
    title: "Defesa socrática de ADR",
    description: "Perguntas finais para demonstrar que você sabe defender uma decisão arquitetural com contexto, alternativas e evidência.",
    progress: 0,
    points: 0,
    relatedGap: "Defender decisão arquitetural",
    duration: "10 min",
    canOpenPlayer: false,
  },
  {
    id: "defesa-modularidade",
    type: "Defesa",
    track: "Arquitetura de Software Aplicada",
    module: "Modularidade e limites",
    theme: "Defesa socrática",
    status: "Não iniciado",
    title: "Defesa socrática de modularidade",
    description: "Perguntas finais para demonstrar que você sabe explicar limites, contratos e manutenção do sistema.",
    progress: 0,
    points: 0,
    relatedGap: "Explicar limites do sistema",
    duration: "10 min",
    canOpenPlayer: false,
  },
];

const diaryFields = [
  "O que pedi à IA",
  "Por que pedi",
  "O que aceitei",
  "O que rejeitei ou corrigi",
  "Como validei",
  "O que aprendi",
];

const starterPromptGroups: StarterPromptGroup[] = [
  {
    title: "Explorar",
    prompts: [
      "Liste riscos técnicos antes de implementar esta ideia.",
      "Quais casos de borda eu deveria considerar primeiro?",
    ],
  },
  {
    title: "Construir",
    prompts: [
      "Me ajude a escrever testes para este comportamento, sem implementar a solução.",
      "Sugira um plano de refatoração em passos pequenos.",
    ],
  },
  {
    title: "Defender",
    prompts: [
      "Me faça perguntas difíceis sobre esta decisão técnica.",
      "Aponte o que eu precisaria explicar para defender esta solução.",
    ],
  },
];

const communityPosts: CommunityPost[] = [
  {
    id: "post-1",
    title: "Como preparar o contexto certo para IA em revisão de código",
    summary: "Template que reduz alucinação e melhora a rastreabilidade da resposta em projetos com TDD.",
    author: "Marina Rocha",
    track: "Engenharia de Software Moderna",
    tags: ["contexto", "tdd", "revisão", "boas práticas"],
    category: "Dica",
    href: "https://platform.openai.com/docs/guides/prompt-engineering",
    publishedAt: "Hoje",
  },
  {
    id: "post-2",
    title: "Checklist de defesa socrática para decisões técnicas",
    summary: "Passo a passo para transformar argumento técnico em decisão defendível com evidência.",
    author: "Lucas Almeida",
    track: "Arquitetura de Software Aplicada",
    tags: ["defesa", "arquitetura", "ADR", "decisão"],
    category: "Aprendizado",
    href: "https://github.com/amandadiasdev/adr-evidencias",
    publishedAt: "Ontem",
  },
  {
    id: "post-3",
    title: "Projeto: registrar sinais de risco antes de commitar",
    summary: "Guia de exemplo aplicado para documentação rápida de risco, impacto e decisão no repositório.",
    author: "Equipe Archlab",
    track: "Programação com IA desde o primeiro dia",
    tags: ["risco", "projeto", "commits", "evidência"],
    category: "Projeto",
    href: "https://github.com/amandadiasdev/primeiro-porto",
    publishedAt: "Quinta",
  },
  {
    id: "post-4",
    title: "Dicas de prompts para validar requisitos antes da implementação",
    summary: "Conjunto de perguntas úteis para não delegar decisão de produto à IA.",
    author: "Marina Rocha",
    track: "IA para Engenharia de Software",
    tags: ["prompts", "requisitos", "validação", "produto"],
    category: "Dica",
    href: "https://developers.google.com/machine-learning/guides/text-generation",
    publishedAt: "Quarta",
  },
];

const discordGroups: DiscordGroup[] = [
  {
    project: "SaaS de tarefas com IA",
    theme: "Produto web",
    level: "Intermediário",
    track: "Engenharia de Software Moderna",
    members: 42,
    objective: "Construir um SaaS pequeno com agentes de produtividade.",
    approaches: "Monólito modular vs microsserviços pequenos",
    category: "Projeto",
    discordUrl: "https://discord.com/channels/discord-placeholder/projetos-saas",
  },
  {
    project: "App de estudos com IA socrática",
    theme: "Educação e IA",
    level: "Intermediário",
    track: "IA para Engenharia de Software",
    members: 36,
    objective: "Explorar defesa guiada e avaliação por explicação.",
    approaches: "Chat livre vs defesa guiada",
    category: "Projeto",
    discordUrl: "https://discord.com/channels/discord-placeholder/projetos-estudos",
  },
  {
    project: "CLI de revisão de prompts",
    theme: "Aprendizado prático",
    level: "Intermediário",
    track: "Programação com IA desde o primeiro dia",
    members: 28,
    objective: "Compartilhar padrões de prompts e decisões em nível iniciante.",
    approaches: "Entrada do problema, validação e revisão coletiva",
    category: "Aprendizado",
    discordUrl: "https://discord.com/channels/discord-placeholder/aprendizado-prompts",
  },
  {
    project: "Métricas de confiabilidade em IA",
    theme: "Aprendizado orientado a evidência",
    level: "Intermediário",
    track: "Arquitetura de Software Aplicada",
    members: 33,
    objective: "Discutir como validar decisões técnicas com base em evidências.",
    approaches: "Critérios de risco, evidências e revisão de defesa",
    category: "Aprendizado",
    discordUrl: "https://discord.com/channels/discord-placeholder/aprendizado-confiabilidade",
  },
  {
    project: "Design system para produto AI-first",
    theme: "Design e componentes",
    level: "Intermediário",
    track: "Arquitetura de Software Aplicada",
    members: 31,
    objective: "Criar componentes consistentes para produto educacional.",
    approaches: "Tokens globais vs componentes locais",
    category: "Projeto",
    discordUrl: "https://discord.com/channels/discord-placeholder/projetos-design-system",
  },
];

const evidenceProjectsByTrack: EvidenceProject[] = [
  {
    track: "Engenharia de Software Moderna",
    projectName: "checklist-gate-controller",
    githubUrl: "https://github.com/amandadiasdev/checklist-gate-controller",
    description: "Sistema que bloqueia avanço de trabalho sem evidências mínimas e mantém trilha de aprovação por etapa.",
    projectType: "Criação de sistema",
    toolsUsed: "TypeScript, React, React Router, LocalStorage",
    language: "TypeScript",
    implementedFeatures: [
      "Estados de entrada por gate",
      "Validação automática por trilha antes de mudar de etapa",
      "Relatório de evidências por ciclo de desenvolvimento",
    ],
    challenges: [
      "Evitar fricção no fluxo sem reduzir governança",
      "Dar explicação objetiva quando uma etapa fica bloqueada",
    ],
    solutions: [
      "Critérios de aceite explícitos por etapa",
      "Painel de bloqueios com causas, próxima ação e responsável",
    ],
    results: "Reduziu tentativas de avanço sem prova e manteve velocidade do time com mais confiança.",
    learnings: "Governança simples funciona melhor que revisão burocrática quando critérios são observáveis.",
    status: "Concluído",
  },
  {
    track: "Engenharia de Software Moderna",
    projectName: "sistema-painel-de-entregas",
    githubUrl: "https://github.com/amandadiasdev/sistema-painel-de-entregas",
    description: "Sistema de acompanhamento de módulos com status técnico, dono, evidências e prazo por sprint.",
    projectType: "Criação de sistema",
    toolsUsed: "TypeScript, React, Tailwind, Firebase",
    language: "TypeScript",
    implementedFeatures: [
      "Quadro de tarefas por trilha e prioridade",
      "Checklists de conclusão atrelados a evidência",
      "Visão de risco e prazo para próximos passos",
    ],
    challenges: [
      "Manter uma visão única sem virar ferramenta de status inflado",
      "Evitar perda de contexto entre atualizações técnicas",
    ],
    solutions: [
      "Campos únicos por entrega com evidência obrigatória",
      "Histórico de decisão com dono e revisão",
    ],
    results: "Criou uma rotina de revisão mais objetiva e reduziu pontos de retorno na coordenação.",
    learnings: "Transparência de decisão gera avanço mais sustentável do que controle de tarefas.",
    status: "Concluído",
  },
  {
    track: "Engenharia de Software Moderna",
    projectName: "agente-resumo-de-pr",
    githubUrl: "https://github.com/amandadiasdev/agente-resumo-de-pr",
    description: "Agente que resume mudanças de PR, destaca riscos e aponta perguntas obrigatórias para revisão.",
    projectType: "Criação de agente",
    toolsUsed: "Python, FastAPI, LLM API, JSON Schema",
    language: "Python",
    implementedFeatures: [
      "Leitura estruturada de arquivos alterados",
      "Rascunho de resumo por mudança crítica",
      "Checklist de perguntas de revisão antes de aprovação",
    ],
    challenges: [
      "Evitar resumo genérico sem utilidade prática",
      "Manter saída curta e acionável para revisão humana",
    ],
    solutions: [
      "Templates de saída com limite de extensão",
      "Roteiros de decisão com severidade por item alterado",
    ],
    results: "A revisão técnica ficou mais rápida e orientada por evidência, com menos retorno.",
    learnings: "Agente útil é aquele que reduz ruído, não apenas gera texto.",
    status: "Em andamento",
  },
  {
    track: "Engenharia de Software Moderna",
    projectName: "chatbot-atendimento-ia",
    githubUrl: "https://github.com/amandadiasdev/chatbot-atendimento-ia",
    description: "Assistente de atendimento orientado por scripts com validações de contexto para evitar respostas fora do escopo.",
    projectType: "Criação de agente",
    toolsUsed: "TypeScript, Node.js, API de IA, Vitest",
    language: "TypeScript",
    implementedFeatures: [
      "Base de políticas de resposta",
      "Canal de rejeição para perguntas não confiáveis",
      "Histórico consultável de decisões do agente",
    ],
    challenges: [
      "Controlar alucinação sem travar a experiência",
      "Definir quando a resposta deve exigir validação humana",
    ],
    solutions: [
      "Roteiros de decisão com níveis de confiança",
      "Fallback para revisão humana em cenários críticos",
    ],
    results: "Atendeu cenários padronizados com menos intervenção manual e maior rastreabilidade.",
    learnings: "Agente só é confiável quando a política de responsabilidade vem antes da habilidade de resposta.",
    status: "Em andamento",
  },
  {
    track: "IA para Engenharia de Software",
    projectName: "prompt-auditoria",
    githubUrl: "https://github.com/amandadiasdev/prompt-auditoria",
    description: "Exercícios de auditoria de prompts e rastreabilidade de respostas.",
    projectType: "Ferramenta de auditoria",
    toolsUsed: "Python, Flask, JSON logging",
    language: "Python, Flask",
    implementedFeatures: [
      "Rastreamento de prompts e respostas",
      "Ficha de risco para uso de IA em produção",
      "Exportação de evidência para revisão",
    ],
    challenges: ["Controlar alucinação em prompts de contexto aberto", "Padronizar critérios de revisão"],
    solutions: ["Templates de pergunta-guia antes de submeter", "Log estruturado de contexto e resposta"],
    results: "Criou um fluxo repetível para revisão de prompts com menor ruído de decisão.",
    learnings: "Rastreabilidade é parte da confiança em decisões de IA.",
    status: "Recomendado",
  },
  {
    track: "IA para Engenharia de Software",
    projectName: "agente-revisor-codigo",
    githubUrl: "https://github.com/amandadiasdev/agente-revisor-codigo",
    description: "Agente para sugerir revisão de PR com checklist técnico e justificativas curtas.",
    projectType: "Criação de agente",
    toolsUsed: "Python, FastAPI, LLM API, JSON schema",
    language: "Python",
    implementedFeatures: [
      "Leitura estruturada de diff por categoria",
      "Score de risco por alteração",
      "Sugestões com referência à trilha de evidência",
    ],
    challenges: ["Classificar severidade sem gerar ruído", "Integrar com contexto de projeto de forma leve"],
    solutions: [
      "Regras explícitas por padrão de risco",
      "Saída com evidências exigidas para cada recomendação",
    ],
    results: "A revisão ficou mais objetiva e reduziu revisões cíclicas por falta de justificativa.",
    learnings: "Revisão técnica escala quando as regras da decisão são consistentes e auditáveis.",
    status: "Em andamento",
  },
  {
    track: "IA para Engenharia de Software",
    projectName: "sistema-assistente-de-defesa",
    githubUrl: "https://github.com/amandadiasdev/sistema-assistente-de-defesa",
    description: "Ferramenta para organizar defesa técnica por trilha com evidência por etapa e checklist de argumentação.",
    projectType: "Criação de sistema",
    toolsUsed: "TypeScript, React, LocalStorage, IndexedDB",
    language: "TypeScript",
    implementedFeatures: [
      "Rascunho de narrativa de decisão por módulo",
      "Registro de perguntas críticas de defesa",
      "Conexão entre evidência, módulo e conclusão",
    ],
    challenges: [
      "Transformar preparação de defesa em artefato reaproveitável",
      "Evitar informações repetidas entre ambiente e evidência final",
    ],
    solutions: [
      "Modelo de resposta com blocos fixos de justificativa",
      "Ligação de cada argumento com evidência vinculada",
    ],
    results: "Padronizou defesa técnica sem perder autonomia de posicionamento.",
    learnings: "Defesa mais forte vem da trilha de evidência, não de texto decorado.",
    status: "Concluído",
  },
  {
    track: "IA para Engenharia de Software",
    projectName: "defesa-explicativa",
    githubUrl: "https://github.com/amandadiasdev/defesa-explicativa",
    description: "Conjunto de exercícios de argumentação com base em registros de decisão e revisão técnica.",
    projectType: "Ambiente de defesa",
    toolsUsed: "TypeScript, React, Hooks de simulação",
    language: "TypeScript, React",
    implementedFeatures: [
      "Cards de decisão técnica por módulo",
      "Timeline de submissões e feedback",
      "Ações rápidas de revisão orientadas por evidência",
    ],
    challenges: ["Transformar explicação oral em artefato auditável", "Manter consistência entre defesa e código"],
    solutions: ["Estrutura fixa de argumentação", "Ancoragem da defesa em commits e evidências"],
    results: "Conseguiu fechar decisões complexas sem depender de revisão informal.",
    learnings: "Uma boa defesa depende de entradas de evidência, não de autoridade.",
    status: "Concluído",
  },
  {
    track: "Arquitetura de Software Aplicada",
    projectName: "adr-evidencias",
    githubUrl: "https://github.com/amandadiasdev/adr-evidencias",
    description: "Modelos de ADRs, critérios de risco e decisões arquiteturais.",
    projectType: "Template técnico",
    toolsUsed: "TypeScript, Markdown, Regras de revisão",
    language: "TypeScript, Markdown",
    implementedFeatures: [
      "Template de ADR com campos obrigatórios",
      "Checklist de risco e impacto por alteração",
      "Mapeamento de decisão para trilha e evidência",
    ],
    challenges: ["Padronizar ADRs sem travar velocidade", "Conectar decisão a evidência de execução"],
    solutions: ["Campos mínimos e revisão por pares simulada", "Rastreio por trilha e estado de aprovação"],
    results: "Reduziu inconsistência entre decisão declarada e resultado da implementação.",
    learnings: "Registro arquitetural melhora coordenação e reduz retrabalho futuro.",
    status: "Em andamento",
  },
  {
    track: "Arquitetura de Software Aplicada",
    projectName: "agente-validador-contrato-api",
    githubUrl: "https://github.com/amandadiasdev/agente-validador-contrato-api",
    description: "Agente que valida contratos de API antes da integração, detectando quebra de schema e mudança de semântica.",
    projectType: "Criação de agente",
    toolsUsed: "Node.js, TypeScript, Zod, OpenAPI",
    language: "TypeScript",
    implementedFeatures: [
      "Leitor de contratos em arquivos OpenAPI",
      "Detecção de breaking changes",
      "Relatório com severidade e recomendação",
    ],
    challenges: [
      "Diferenciar quebra real de mudança aceitável",
      "Manter alertas úteis sem excesso de falsos positivos",
    ],
    solutions: [
      "Regras semânticas por tipo de contrato",
      "Níveis de severidade com orientação de correção",
    ],
    results: "Reduziu erros de integração e acelerou decisões antes do deploy.",
    learnings: "Contratos evoluem melhor com validação automatizada e responsabilidade definida.",
    status: "Em andamento",
  },
  {
    track: "Arquitetura de Software Aplicada",
    projectName: "sistema-roteamento-multicanal",
    githubUrl: "https://github.com/amandadiasdev/sistema-roteamento-multicanal",
    description: "Sistema real de roteamento de eventos com módulos separáveis e contratos explícitos.",
    projectType: "Criação de sistema",
    toolsUsed: "TypeScript, React, Node.js, PostgreSQL",
    language: "TypeScript",
    implementedFeatures: [
      "Modelagem de domínio com contratos entre módulos",
      "Roteamento de eventos por regra com fallback",
      "Painel de observabilidade para rastrear fluxo",
    ],
    challenges: [
      "Manter baixo acoplamento entre canais",
      "Evitar perda de rastreabilidade em eventos paralelos",
    ],
    solutions: [
      "Contrato de mensagens com versão explícita",
      "Monitoramento mínimo no caminho crítico",
    ],
    results: "A arquitetura suporta novos canais sem reescrever lógica de domínio.",
    learnings: "Contrato bem definido reduz custo de mudança mais que otimização prematura.",
    status: "Recomendado",
  },
  {
    track: "Programação com IA desde o primeiro dia",
    projectName: "primeiro-porto",
    githubUrl: "https://github.com/amandadiasdev/primeiro-porto",
    description: "Projeto inicial de onboarding com exercícios guiados.",
    projectType: "Projeto de início",
    toolsUsed: "React, TypeScript, LocalStorage",
    language: "TypeScript, React",
    implementedFeatures: [
      "Fluxo inicial de onboarding",
      "Atividades guiadas com feedback",
      "Registro de progresso e evidência inicial",
    ],
    challenges: ["Evitar fricção no primeiro acesso", "Definir sinal claro de conclusão útil"],
    solutions: ["Sequência curta com checkpoints visuais", "Mapa de evidência inicial para continuidade"],
    results: "A pessoa reduz tempo de adaptação e chega mais rápido ao primeiro artefato.",
    learnings: "Onboarding técnico precisa terminar em um artefato, não só em leitura.",
    status: "Concluído",
  },
  {
    track: "Programação com IA desde o primeiro dia",
    projectName: "agente-estudos-roteiro",
    githubUrl: "https://github.com/amandadiasdev/agente-estudos-roteiro",
    description: "Agente de estudo que transforma um tema em roteiro prático com tarefas, revisão e prazo.",
    projectType: "Criação de agente",
    toolsUsed: "TypeScript, React, Node.js",
    language: "TypeScript",
    implementedFeatures: [
      "Geração de sequência de estudo personalizada",
      "Checklist de validação por sessão",
      "Exportação de plano em formato markdown",
    ],
    challenges: [
      "Evitar sugestão de tarefas sem dificuldade real",
      "Manter histórico de progresso e contexto por pessoa",
    ],
    solutions: [
      "Níveis de tarefa por domínio e progresso prévio",
      "Registro de decisão e feedback na próxima geração",
    ],
    results: "Padronizou estudo guiado e aumentou consistência nas entregas iniciais.",
    learnings: "Autonomia cresce com estrutura e não com excesso de conteúdo solto.",
    status: "Em andamento",
  },
  {
    track: "Programação com IA desde o primeiro dia",
    projectName: "sistema-criador-de-apis",
    githubUrl: "https://github.com/amandadiasdev/sistema-criador-de-apis",
    description: "Sistema que gera esqueleto de APIs e testes iniciais com contrato explícito para primeira entrega.",
    projectType: "Criação de sistema",
    toolsUsed: "TypeScript, Express, SQLite, Vitest",
    language: "TypeScript",
    implementedFeatures: [
      "Templates de API por padrão de recurso",
      "Testes gerados junto ao contrato inicial",
      "Painel com status de implementação por endpoint",
    ],
    challenges: [
      "Evitar boilerplate excessivo sem preservar clareza",
      "Conectar endpoints com testes úteis logo no início",
    ],
    solutions: [
      "Geradores com opções mínimas e validação automática",
      "Esqueleto com checklist obrigatório por endpoint",
    ],
    results: "Acelera início de projeto e mantém padrão de qualidade desde a primeira versão.",
    learnings: "Projetos iniciais funcionam melhor quando já trazem proteção e teste.",
    status: "Recomendado",
  },
  {
    track: "Programação com IA desde o primeiro dia",
    projectName: "sistema-planner-agentes",
    githubUrl: "https://github.com/amandadiasdev/sistema-planner-agentes",
    description: "Construção de um sistema de agentes simples para quebrar tarefas, priorizar ações e registrar entregas.",
    projectType: "Criação de agente + sistema",
    toolsUsed: "React, TypeScript, Node.js, SQLite",
    language: "TypeScript",
    implementedFeatures: [
      "Planejamento em etapas com checkpoints",
      "Escalonamento de tarefas por prioridade",
      "Registro de decisões de agente com justificativa",
    ],
    challenges: [
      "Equilibrar autonomia dos agentes com validação humana",
      "Evitar que o fluxo vire uma lista sem ação técnica",
    ],
    solutions: [
      "Definição de limites e aprovação por estado",
      "Painel de auditoria com origem, contexto e saída de cada execução",
    ],
    results: "Padronizou como equipe cria tarefas com menos re-trabalho e mais rastreabilidade.",
    learnings: "Mesmo sistemas com IA precisam de checkpoints explícitos para não perder controle.",
    status: "Em andamento",
  },
];

const tutorialAndBlogResources = [
  {
    title: "Curso prático de prompts úteis",
    source: "OpenAI",
    type: "Artigo",
    url: "https://platform.openai.com/docs/guides/prompt-engineering",
    summary: "Guia oficial de engenharia de prompts para reduzir ambiguidade e ganhar previsibilidade.",
  },
  {
    title: "Modelos e arquitetura de IA para produto",
    source: "Google",
    type: "Artigo",
    url: "https://developers.google.com/machine-learning/guides/text-generation",
    summary: "Fundamentos para usar IA de forma responsável em fluxo técnico e produto.",
  },
  {
    title: "Anthropic - Introdução aos agentes de software",
    source: "Anthropic",
    type: "Transcrição de live",
    url: "https://www.anthropic.com/index/transcript/introducao-agentes",
    summary: "Transcrição de live com foco em prática de agentes, limites e revisão técnica.",
  },
  {
    title: "OpenAI - Safe deployment de sistemas com IA",
    source: "OpenAI",
    type: "Transcrição de live",
    url: "https://openai.com/research/transcripts/safe-deployment-ia",
    summary: "Discussão oficial sobre segurança operacional e controle de decisões assistidas por IA.",
  },
  {
    title: "Google Cloud - Observabilidade em produtos com IA",
    source: "Google",
    type: "Transcrição de live",
    url: "https://cloud.google.com/blog/transcript/ia-e-observabilidade",
    summary: "Transcrição de conversa técnica sobre rastreabilidade e avaliação contínua de modelos.",
  },
];

const initialTimelineEntries: TimelineEntry[] = [
  {
    title: "Diagnóstico concluído",
    description: "O aluno respondeu às perguntas de perfil e aprendizagem.",
    time: "Hoje, 09:10",
  },
  {
    title: "Plano adaptativo criado",
    description: "A trilha recomendada foi alinhada com a resposta do aluno.",
    time: "Hoje, 09:14",
  },
  {
    title: "Ambiente de Engenharia iniciado",
    description: "O módulo obrigatório entrou como base comum da jornada.",
    time: "Hoje, 09:20",
  },
  {
    title: "Recurso consumido",
    description: "Um recurso visual foi concluído e virou evidência parcial.",
    time: "Hoje, 09:32",
  },
];

const DIARY_HISTORY_STORAGE_KEY = "archlab-ia-diary-history";
const MAX_DIARY_HISTORY_ENTRIES = 30;

function formatDiaryHistoryTime(value: Date): string {
  return value.toLocaleString("pt-BR", {
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    month: "2-digit",
    second: "2-digit",
    year: "numeric",
  });
}

function loadDiaryHistory(): DiaryHistoryEntry[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(DIARY_HISTORY_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item) => typeof item === "object" && item !== null).slice(0, MAX_DIARY_HISTORY_ENTRIES) as DiaryHistoryEntry[];
  } catch {
    return [];
  }
}

function persistDiaryHistory(entries: DiaryHistoryEntry[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(DIARY_HISTORY_STORAGE_KEY, JSON.stringify(entries));
}

const recommendedResources = [
  {
    type: "Vídeo",
    title: "Como montar contexto para agentes",
    duration: "12 min",
    points: 10,
    relatedGap: "Preparar o ambiente com contexto útil.",
  },
  {
    type: "Tutorial",
    title: "Hooks como guarda-corpo de qualidade",
    duration: "10 min",
    points: 10,
    relatedGap: "Justificar uma proteção antes do commit.",
  },
  {
    type: "Prompt",
    title: "Liste riscos técnicos antes de implementar",
    duration: "6 min",
    points: 10,
    relatedGap: "Abrir uma conversa com a IA sem terceirizar decisão.",
  },
  {
    type: "Guia",
    title: "Registro de uso de IA sem burocracia",
    duration: "8 min",
    points: 10,
    relatedGap: "Completar o Diário de IA com responsabilidade.",
  },
  {
    type: "Exemplo",
    title: "Defesa curta com caso de borda",
    duration: "9 min",
    points: 10,
    relatedGap: "Explicar a diferença entre funcionar e estar provado.",
  },
] as const;

const diagnosisQuestions: DiagnosisQuestion[] = [
  {
    id: "moment",
    stage: "profile",
    prompt: "Qual frase descreve melhor seu momento?",
    options: [
      { label: "Estou aprendendo a programar, sou dev e busco atualização", value: "update" },
      { label: "Já programo e quero trabalhar melhor com IA", value: "update" },
      { label: "Estou começando do zero", value: "start" },
      { label: "Quero pensar mais em arquitetura", value: "architecture" },
    ],
  },
  {
    id: "learning",
    stage: "profile",
    prompt: "Como você costuma aprender melhor?",
    options: [
      { label: "Vendo um exemplo parecido primeiro", value: "example" },
      { label: "Testando e ajustando na prática", value: "practice" },
      { label: "Entendendo o modelo por trás", value: "concept" },
    ],
  },
  {
    id: "concern",
    stage: "profile",
    prompt: "Qual parte mais te preocupa hoje?",
    options: [
      { label: "Usar IA sem perder controle", value: "control" },
      { label: "Lidar com casos de borda", value: "edge" },
      { label: "Organizar código e limites", value: "structure" },
    ],
  },
  {
    id: "confidence",
    stage: "profile",
    prompt: "Qual é seu nível de confiança com testes?",
    options: [
      { label: "Baixa", value: "low" },
      { label: "Média", value: "medium" },
      { label: "Alta", value: "high" },
    ],
  },
  {
    id: "goal",
    stage: "profile",
    prompt: "Qual é seu objetivo principal?",
    options: [
      { label: "Evoluir como dev com IA", value: "modernize" },
      { label: "Aprender programação do começo", value: "start" },
      { label: "Ganhar clareza arquitetural", value: "architecture" },
    ],
  },
  {
    id: "learn_situ1",
    stage: "learning",
    prompt: "Quando você encontra um conceito novo, o que mais ajuda primeiro?",
    options: [
      { label: "Ver um exemplo simples", value: "example" },
      { label: "Experimentar um caso pequeno", value: "practice" },
      { label: "Ouvir a regra geral", value: "concept" },
    ],
  },
  {
    id: "learn_situ2",
    stage: "learning",
    prompt: "Quando um código não funciona, o que você prefere fazer?",
    options: [
      { label: "Comparar com uma solução parecida", value: "example" },
      { label: "Mudar uma coisa por vez", value: "practice" },
      { label: "Revisar a hipótese mental", value: "concept" },
    ],
  },
  {
    id: "learn_situ3",
    stage: "learning",
    prompt: "Depois de assistir a uma explicação, quando você sente que aprendeu?",
    options: [
      { label: "Quando vi funcionar em um exemplo", value: "example" },
      { label: "Quando consegui reproduzir sozinho", value: "practice" },
      { label: "Quando consigo explicar para outra pessoa", value: "explanation" },
    ],
  },
  {
    id: "learn_situ4",
    stage: "learning",
    prompt: "Como a IA deve te ajudar melhor?",
    options: [
      { label: "Mostrando um caminho inicial", value: "example" },
      { label: "Me desafiando com pequenos passos", value: "practice" },
      { label: "Me explicando a lógica de cada decisão", value: "concept" },
    ],
  },
];

const trackLabels: Track[] = [
  "Programação com IA desde o primeiro dia",
  "Engenharia de Software Moderna",
  "Arquitetura de Software Aplicada",
  "IA para Engenharia de Software",
];

export function LearnerExperience({
  theme,
  onThemeChange,
  onBackToPublic,
  initialEntry = "selection",
  initialPersona,
}: LearnerExperienceProps): JSX.Element {
  const [isInitialDiagnosisOnly, setIsInitialDiagnosisOnly] = useState(initialEntry === "diagnostico" && !initialPersona);
  const [mode, setMode] = useState<LearnerMode>(initialPersona ? "shell" : initialEntry === "diagnostico" ? "shell" : "selection");
  const [persona, setPersona] = useState<Persona | null>(
    initialPersona ? personas.find((item) => item.name === initialPersona) ?? null : null,
  );
  const [page, setPage] = useState<LearnerPage>(initialPersona ? "mapa" : initialEntry === "diagnostico" ? "diagnostico" : "mapa");
  const [diagnosisStage, setDiagnosisStage] = useState<DiagnosisStage>("profile");
  const [diagnosisStep, setDiagnosisStep] = useState(0);
  const [diagnosisAnswers, setDiagnosisAnswers] = useState<DiagnosisAnswerMap>({});
  const [selectedTrack, setSelectedTrack] = useState<Track>("Engenharia de Software Moderna");
  const [completedChecklist, setCompletedChecklist] = useState<Record<string, boolean>>({});
  const [libraryItems, setLibraryItems] = useState<LibraryResource[]>(libraryResources);
  const [libraryFilters, setLibraryFilters] = useState({
    search: "",
    type: "all",
    track: "all",
    module: "all",
    theme: "all",
    status: "all",
  });
  const [selectedLibraryId, setSelectedLibraryId] = useState<string>(libraryResources[0].id);
  const [savedPrompts, setSavedPrompts] = useState<string[]>([]);
  const [playerPlaying, setPlayerPlaying] = useState(false);
  const [diaryState, setDiaryState] = useState<DiaryState>("Incompleto");
  const [diaryHistory, setDiaryHistory] = useState<DiaryHistoryEntry[]>(() => loadDiaryHistory());
  const [timelineEntries, setTimelineEntries] = useState<TimelineEntry[]>(initialTimelineEntries);
  const [defenseSnapshot, setDefenseSnapshot] = useState<DefenseSnapshot | null>(null);
  const [toast, setToast] = useState("");
  const diagnosisResult = deriveDiagnosisResult(diagnosisAnswers);
  const visibleDiagnosisResult = isInitialDiagnosisOnly ? { ...diagnosisResult, profile: "Dev em Formação" as const } : diagnosisResult;
  const diagnosisProgress = Math.round((Object.keys(diagnosisAnswers).length / diagnosisQuestions.length) * 100);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function selectPersona(selectedPersona: Persona): void {
    setPersona(selectedPersona);
    setMode("shell");
    setPage("mapa");
    setDiagnosisStage("profile");
    setDiagnosisStep(0);
    setDiagnosisAnswers({});
    setSelectedTrack(selectedPersona.track);
    setCompletedChecklist({});
    setLibraryItems(libraryResources);
    setLibraryFilters({
      search: "",
      type: "all",
      track: "all",
      module: "all",
      theme: "all",
      status: "all",
    });
    setSelectedLibraryId(libraryResources[0].id);
    setSavedPrompts([]);
    setPlayerPlaying(false);
    setDiaryState("Incompleto");
    setTimelineEntries(initialTimelineEntries);
    setDefenseSnapshot(null);
    setToast(`${selectedPersona.name} carregada.`);
  }

  function addTimelineEntry(title: string, description: string): void {
    const nextEntry = {
      title,
      description,
      time: "Hoje, agora",
    };
    setTimelineEntries((current) => [nextEntry, ...current]);
  }

  function addDiaryHistoryEntry(title: string, details: string, status: DiaryState, transcription: string): void {
    const nextEntry: DiaryHistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      time: formatDiaryHistoryTime(new Date()),
      title,
      details,
      status,
      transcription,
    };

    setDiaryHistory((current) => {
      const nextHistory = [nextEntry, ...current].slice(0, MAX_DIARY_HISTORY_ENTRIES);
      persistDiaryHistory(nextHistory);
      return nextHistory;
    });
  }

  function handleDiaryStatusChange(nextState: DiaryState, details: string, transcription: string, actionLabel?: string): void {
    setDiaryState(nextState);

    if (nextState === "Pronto para defesa") {
      addTimelineEntry("Diário de IA pronto", "O aluno marcou o diário como pronto para defesa.");
    }
    if (nextState === "Usado na defesa") {
      addTimelineEntry("Diário usado na defesa", "O diário entrou como apoio na defesa socrática.");
    }
    if (nextState === "Aceito como evidência") {
      addTimelineEntry("Diário aceito como evidência", "O diário passou a compor o perfil de evidências.");
    }

    addDiaryHistoryEntry(actionLabel ?? `Diário alterado para: ${nextState}`, details, nextState, transcription);
  }

  if (mode === "selection") {
    return (
      <main className="min-h-screen bg-bg text-text">
      <ShellHeader
        title="Selecione uma persona"
        onBackToPublic={onBackToPublic}
        onSwitchTheme={onThemeChange}
        theme={theme}
      />
        <section className="mx-auto w-full max-w-[112rem] px-3 py-10 sm:px-4 lg:px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-semibold text-text">Escolha uma persona para carregar o estado simulado do aluno.</h1>
            <p className="mt-4 text-text-soft">Cada cartão mostra nome, perfil, trilha, estado e principal lacuna aberta.</p>
          </div>
          <div className="mt-8 grid gap-4 xl:grid-cols-2">
            {personas.map((item) => (
              <button className="text-left" key={item.name} type="button" onClick={() => selectPersona(item)}>
                <PersonaCard gap={item.gap} name={item.name} profile={item.profile} state={item.state} track={item.track} />
                <p className="mt-3 rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft">{item.goal}</p>
              </button>
            ))}
          </div>
        </section>
        {toast ? <Toast message={toast} /> : null}
      </main>
    );
  }

  if (isInitialDiagnosisOnly) {
    return (
      <main className="min-h-screen bg-bg text-text">
      <ShellHeader
        title="Diagnóstico inicial"
        onBackToPublic={onBackToPublic}
        onSwitchTheme={onThemeChange}
        theme={theme}
      />
        <section className="mx-auto w-full max-w-[112rem] px-3 py-8 sm:px-4 lg:px-6">
          <div className="mb-5">
            <div className="h-2 overflow-hidden rounded-full bg-surface-soft">
              <div className="h-2 rounded-full bg-accent transition-all" style={{ width: `${diagnosisProgress}%` }} />
            </div>
            <p className="mt-2 text-xs text-text-muted">{Object.keys(diagnosisAnswers).length}/{diagnosisQuestions.length} respostas preenchidas</p>
          </div>
          <DiagnosisFlow
            answers={diagnosisAnswers}
            currentStep={diagnosisStep}
            onAdvance={(answerId, answerValue) => {
              const nextAnswers = { ...diagnosisAnswers, [answerId]: answerValue };
              const isLastProfileStep = diagnosisStage === "profile" && diagnosisStep === 4;
              const isLastLearningStep = diagnosisStage === "learning" && diagnosisStep === 8;

              setDiagnosisAnswers(nextAnswers);

              if (isLastProfileStep) {
                setDiagnosisStage("learning");
                setDiagnosisStep(5);
                return;
              }

              if (isLastLearningStep) {
                const result = deriveDiagnosisResult(nextAnswers);
                setSelectedTrack(result.track);
                if (isInitialDiagnosisOnly) {
                  setPersona({
                    name: "Lucas Almeida",
                    profile: "Dev em Formação",
                    goal: "Aprender programação com IA desde o começo",
                    track: result.track,
                    state: "Em preparação",
                    points: 180,
                    gap: "Explicar entrada, saída e erro",
                    learningProfile: result.learningProfile,
                  });
                  setMode("shell");
                  setPage("mapa");
                  setIsInitialDiagnosisOnly(false);
                  setToast("Diagnóstico inicial concluído. Bem-vindo ao início.");
                  return;
                }
                setToast("Diagnóstico concluído. Perfil inicial definido.");
                setDiagnosisStage("result");
                setDiagnosisStep(9);
                return;
              }

              setDiagnosisStep((currentStep) => currentStep + 1);
            }}
            onRestart={() => {
              setDiagnosisStage("profile");
              setDiagnosisStep(0);
              setDiagnosisAnswers({});
              setSelectedTrack("Engenharia de Software Moderna");
            }}
            onTrackChange={(nextTrack) => {
              setSelectedTrack(nextTrack);
              setToast("Plano ajustado. O módulo obrigatório permanece.");
            }}
            onResetResult={() => {
              setDiagnosisStage("profile");
              setDiagnosisStep(0);
              setDiagnosisAnswers({});
              setSelectedTrack("Engenharia de Software Moderna");
            }}
            result={visibleDiagnosisResult}
            selectedTrack={selectedTrack}
            stage={diagnosisStage}
          />
        </section>
        {toast ? <Toast message={toast} /> : null}
      </main>
    );
  }

  if (page === "diary") {
    return (
      <main className="min-h-screen bg-bg text-text">
        <ShellHeader
          title="Diário de IA"
          onBackToPublic={onBackToPublic}
          onSwitchTheme={onThemeChange}
          theme={theme}
        />
        <section className="mx-auto w-full max-w-[112rem] px-3 py-8 sm:px-4 lg:px-6">
          <DiaryPage
            history={diaryHistory}
            initialStatus={diaryState}
            onGoToMap={() => setPage("mapa")}
            onStatusChange={(nextState, details, transcription) => {
              handleDiaryStatusChange(nextState, details, transcription);
            }}
            onHistoryAdd={addDiaryHistoryEntry}
          />
        </section>
        {toast ? <Toast message={toast} /> : null}
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg text-text">
      <ShellHeader
        onBackToPublic={onBackToPublic}
        onSwitchTheme={onThemeChange}
        theme={theme}
        title={learnerPages.find((item) => item.key === page)?.label ?? "Mapa de Domínio"}
      />
      <section className="mx-auto flex w-full flex-col gap-6 px-3 py-6 sm:px-4 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:px-6">
        <aside className="rounded-2xl border bg-surface p-4 lg:h-[calc(100vh-9rem)] lg:sticky lg:top-20 lg:self-start lg:overflow-auto">
          <Sidebar currentPage={page} onChangePage={setPage} onOpenDiary={() => setPage("diary")} />
        </aside>
        <motion.section animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 10 }} transition={{ duration: 0.3 }}>
          {page === "mapa" ? <DomainMap persona={persona} /> : null}
          {page === "diagnostico" ? (
            <DiagnosisFlow
              answers={diagnosisAnswers}
              currentStep={diagnosisStep}
              onAdvance={(answerId, answerValue) => {
                const nextAnswers = { ...diagnosisAnswers, [answerId]: answerValue };
                const isLastProfileStep = diagnosisStage === "profile" && diagnosisStep === 4;
                const isLastLearningStep = diagnosisStage === "learning" && diagnosisStep === 8;

                setDiagnosisAnswers(nextAnswers);

                if (isLastProfileStep) {
                  setDiagnosisStage("learning");
                  setDiagnosisStep(5);
                  return;
                }

                if (isLastLearningStep) {
                  const result = deriveDiagnosisResult(nextAnswers);
                  setSelectedTrack(result.track);
                  setToast("Diagnóstico concluído. Plano adaptativo criado.");
                  setDiagnosisStage("result");
                  setDiagnosisStep(9);
                  return;
                }

                setDiagnosisStep((currentStep) => currentStep + 1);
              }}
              onRestart={() => {
                setDiagnosisStage("profile");
                setDiagnosisStep(0);
                setDiagnosisAnswers({});
                setSelectedTrack(persona?.track ?? "Engenharia de Software Moderna");
              }}
              onTrackChange={(nextTrack) => {
                setSelectedTrack(nextTrack);
                setToast("Plano ajustado. O módulo obrigatório permanece.");
              }}
              onResetResult={() => {
                setDiagnosisStage("profile");
                setDiagnosisStep(0);
                setDiagnosisAnswers({});
                setSelectedTrack(persona?.track ?? "Engenharia de Software Moderna");
              }}
              result={deriveDiagnosisResult(diagnosisAnswers)}
              selectedTrack={selectedTrack}
              stage={diagnosisStage}
            />
          ) : null}
          {page === "trilha" ? <TrackFlow persona={persona} track={selectedTrack} /> : null}
          {page === "modulo" ? (
            <ModuleCurrent
              onOpenEvaluation={() => setPage("defesa")}
              onOpenTrack={() => setPage("trilha")}
            />
          ) : null}
          {page === "projetos" ? <ProjectsFlow /> : null}
          {page === "biblioteca" ? (
            <LibraryScreen
              filters={libraryFilters}
              items={libraryItems}
              onFilterChange={(key, value) => setLibraryFilters((current) => ({ ...current, [key]: value }))}
              onMarkComplete={(resourceId) => {
                setLibraryItems((current) => {
                  return current.map((item) => (item.id === resourceId ? { ...item, progress: 100, status: "Concluído" } : item));
                });
                setToast("Recurso concluído e salvo no histórico de estudo.");
              }}
              onOpenDiary={() => setPage("diary")}
              onOpenPlayer={(resourceId, canOpenPlayer) => {
                setSelectedLibraryId(resourceId);
                setPlayerPlaying(canOpenPlayer);
              }}
              onSavePrompt={(prompt) => {
                setSavedPrompts((current) => (current.includes(prompt) ? current : [prompt, ...current]));
                setToast("Prompt salvo em Meus Prompts.");
              }}
              onSendPrompt={(prompt) => {
                setToast("Prompt enviado ao Diário de IA.");
                setPage("diary");
              }}
              onTogglePlayer={(nextPlaying) => setPlayerPlaying(nextPlaying)}
              persona={persona}
              playerPlaying={playerPlaying}
              savedPrompts={savedPrompts}
              selectedResourceId={selectedLibraryId}
            />
          ) : null}
          {page === "defesa" ? (
            <DefenseFlow
              completedEvidenceCount={Object.values(completedChecklist).filter(Boolean).length}
              diaryState={diaryState}
              gateState={persona?.state ?? "Em defesa"}
              learningProfile={persona?.learningProfile ?? "Aprende por Prática"}
              onDominateGate={() => {
                setPersona((current) => (current ? { ...current, state: "Dominado" } : current));
                addTimelineEntry("Gate dominado", "A defesa socrática aprovou o módulo obrigatório.");
                setPage("evidencias");
                setToast("Defesa concluída. Evidências atualizadas.");
              }}
              submittedEvidenceLabels={moduleChecklist.filter((item) => completedChecklist[item.key]).map((item) => item.label)}
              onResultChange={setDefenseSnapshot}
              onNotify={(message) => setToast(message)}
            />
          ) : null}
          {page === "evidencias" ? (
            <EvidenceFlow
              defenseSnapshot={defenseSnapshot}
              diaryState={diaryState}
              libraryItems={libraryItems}
              onGoToDefense={() => setPage("defesa")}
              onOpenDiary={() => setPage("diary")}
              onNotify={setToast}
              persona={persona}
              savedPrompts={savedPrompts}
              timelineEntries={timelineEntries}
              track={selectedTrack}
              completedChecklistCount={Object.values(completedChecklist).filter(Boolean).length}
            />
          ) : null}
          {page === "comunidade" ? (
            <CommunityFlow
              onNotify={setToast}
              onOpenDiary={() => setPage("diary")}
            />
          ) : null}
          {page === "blog" ? <BlogFlow /> : null}
          {page === "portfolio" ? (
            <PublicPortfolioFlow
              items={libraryItems}
              persona={persona}
              track={selectedTrack}
            />
          ) : null}
          {page !== "mapa" && page !== "diagnostico" && page !== "trilha" && page !== "modulo" && page !== "projetos" && page !== "biblioteca" && page !== "defesa" && page !== "evidencias" && page !== "portfolio" && page !== "comunidade" && page !== "blog" ? <PlaceholderPage page={page} /> : null}
        </motion.section>
      </section>
      {toast ? <Toast message={toast} /> : null}
    </main>
  );
}

function ShellHeader({
  title,
  theme,
  onSwitchTheme,
  onBackToPublic,
}: {
  title: string;
  theme: Theme;
  onSwitchTheme: (theme: Theme) => void;
  onBackToPublic: () => void;
}): JSX.Element {
  return (
    <header className="sticky top-0 z-20 border-b bg-bg/90 backdrop-blur">
      <div className="mx-auto flex w-full items-center justify-between gap-4 px-3 py-3 sm:px-4 lg:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <button
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft text-text-soft transition hover:text-text"
            type="button"
            onClick={onBackToPublic}
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <button
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft text-text-soft transition hover:text-text"
            type="button"
            aria-label="Acessibilidade"
          >
            <Accessibility aria-hidden="true" className="size-4" />
          </button>
          <BrandLogo className="ml-1" />
          <span className="hidden rounded-full border bg-surface px-3 py-1 text-xs font-medium text-text-muted lg:block">{title}</span>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <button
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft text-text-soft transition hover:text-text"
            type="button"
            aria-label="Busca"
          >
            <Search aria-hidden="true" className="size-4" />
          </button>
          <span className="hidden min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-3 text-xs font-medium text-text-soft md:inline-flex">
            <Flame aria-hidden="true" className="size-4 text-accent" />
            1
          </span>
          <button
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft text-text-soft transition hover:text-text"
            type="button"
            aria-label="Notificações"
          >
            <Bell aria-hidden="true" className="size-4" />
          </button>
          <button
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-stroke-strong bg-surface-soft text-text-soft transition hover:text-text"
            type="button"
            aria-label="Abrir menu da conta"
          >
            <UserCircle2 aria-hidden="true" className="size-5" />
          </button>
          <button
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft text-text-soft transition hover:text-text"
            type="button"
            aria-label="Opções da conta"
          >
            <ChevronDown aria-hidden="true" className="size-4" />
          </button>
          <ThemeToggle theme={theme} onThemeChange={onSwitchTheme} />
        </div>
      </div>
    </header>
  );
}

function Sidebar({
  currentPage,
  onChangePage,
  onOpenDiary,
}: {
  currentPage: LearnerPage;
  onChangePage: (page: LearnerPage) => void;
  onOpenDiary: () => void;
}): JSX.Element {
  return (
    <div className="space-y-2">
      {learnerSidebarSections.map((section, sectionIndex) => (
        <div className="space-y-2" key={section.heading ?? sectionIndex}>
          {section.heading ? <p className="px-2 text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">{section.heading}</p> : null}
          {section.items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={cn(
                  "flex min-h-11 w-full items-center gap-3 rounded-xl px-4 text-left text-sm font-medium transition",
                  currentPage === item.key ? "bg-accent-soft text-text" : "text-text-muted hover:bg-surface-soft hover:text-text",
                )}
                key={item.key}
                type="button"
                onClick={() => onChangePage(item.key)}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      ))}
      <button
        className="flex min-h-11 w-full items-center justify-between rounded-xl border border-stroke-strong px-4 text-left text-sm font-medium text-text-soft hover:text-text"
        type="button"
        onClick={onOpenDiary}
      >
        Diário de IA
        <BookMarked className="size-4" />
      </button>
    </div>
  );
}

function DomainMap({ persona }: { persona: Persona | null }): JSX.Element {
  const latestReleasesRef = useRef<HTMLDivElement>(null);
  const continueWatchingRef = useRef<HTMLDivElement>(null);
  const scrollCards = (direction: "left" | "right", ref: RefObject<HTMLDivElement>) => {
    const step = direction === "left" ? -320 : 320;
    ref.current?.scrollBy({ behavior: "smooth", left: step });
  };

  const username = persona?.name ?? "Aluno";
  const userRole = persona?.profile ?? "Aluno";
  const userProfile = 89;
  const userPoints = persona?.points ?? 200;
  const avatarImage = persona?.name ? personaAvatars[persona.name] : profileWoman;

  return (
    <div className="grid gap-5">
      <article className="rounded-2xl border bg-surface p-6">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex items-start gap-4">
            <div className="size-16 overflow-hidden rounded-xl border border-stroke-strong bg-surface-soft">
              <img alt="Foto do aluno" className="size-full object-cover" src={avatarImage} />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Perfil e progresso</p>
              <h1 className="mt-2 text-2xl font-semibold text-text">Boa noite</h1>
              <p className="mt-1 text-lg font-semibold text-text">{username}</p>
              <p className="mt-1 text-sm text-text-soft">{userRole}</p>
              <p className="mt-4 text-sm text-text-soft">Perfil {userProfile}% completo</p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-soft">
                <div className="h-full rounded-full bg-accent" style={{ width: `${userProfile}%` }} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border bg-surface-soft p-4">
              <BookOpen aria-hidden="true" className="mb-3 size-4 text-accent" />
              <p className="text-xs text-text-muted">Aulas assistidas</p>
              <p className="mt-1 text-xl font-semibold text-text">131</p>
            </div>
            <div className="rounded-xl border bg-surface-soft p-4">
              <CheckCircle2 aria-hidden="true" className="mb-3 size-4 text-accent" />
              <p className="text-xs text-text-muted">Certificados</p>
              <p className="mt-1 text-xl font-semibold text-text">06</p>
            </div>
            <div className="rounded-xl border bg-surface-soft p-4">
              <Timer aria-hidden="true" className="mb-3 size-4 text-accent" />
              <p className="text-xs text-text-muted">Dias de ofensiva</p>
              <p className="mt-1 text-xl font-semibold text-text">1</p>
            </div>
          </div>
        </div>
        <p className="mt-5 rounded-full border border-stroke-strong px-3 py-1.5 text-sm font-medium text-text-soft inline-flex items-center gap-2">
          <Trophy aria-hidden="true" className="size-4 text-accent" />
          {userPoints} pontos
        </p>
      </article>

      <section className="rounded-2xl border bg-surface p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-text">Últimos lançamentos</h2>
          <div className="flex items-center gap-2">
            <button
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong text-text-soft hover:text-text"
              type="button"
              onClick={() => scrollCards("left", latestReleasesRef)}
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong text-text-soft hover:text-text"
              type="button"
              onClick={() => scrollCards("right", latestReleasesRef)}
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
        <div className="no-scrollbar -mx-2 flex gap-4 overflow-x-auto px-2 py-2" ref={latestReleasesRef}>
          {dashboardLaunches.map((item) => (
            <article className="min-w-[270px] overflow-hidden rounded-xl border bg-surface-soft" key={item.id}>
              <div className="relative">
                <img alt={item.title} className="h-40 w-full object-cover" src={item.imageSrc} />
                <p className="absolute left-3 top-3 rounded-full border border-stroke-strong bg-bg/85 px-2.5 py-1 text-xs text-text">{item.type}</p>
                {item.isNew ? (
                  <span className="absolute bottom-3 right-3 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-black">Novo</span>
                ) : null}
              </div>
              <div className="space-y-2 p-4">
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>{item.duration}</span>
                  <PlusCircle aria-hidden="true" className="size-4" />
                </div>
                <h3 className="text-sm font-semibold text-text">{item.title}</h3>
                <p className="text-sm text-text-soft">Prof. {item.author}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border bg-surface p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-text">Continue assistindo</h2>
          <div className="flex items-center gap-2">
            <button
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong text-text-soft hover:text-text"
              type="button"
              onClick={() => scrollCards("left", continueWatchingRef)}
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong text-text-soft hover:text-text"
              type="button"
              onClick={() => scrollCards("right", continueWatchingRef)}
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
        <div className="no-scrollbar -mx-2 flex gap-4 overflow-x-auto px-2 py-2" ref={continueWatchingRef}>
          {continueWatchingCards.map((item) => (
            <article className="relative min-w-[250px] overflow-hidden rounded-xl border bg-surface-soft" key={item.id}>
              <img alt={item.title} className="h-40 w-full object-cover" src={item.imageSrc} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-sm font-semibold text-white leading-5">{item.title}</h3>
                <div className="mt-2 flex items-center gap-2 text-xs text-white/85">
                  <Play aria-hidden="true" className="size-3.5" />
                  <span>Retomar</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="grid gap-4 xl:grid-cols-4">
        {mapMetrics.slice(0, 4).map((metric) => (
          <MetricCard detail={metric.detail} icon={metric.icon} key={metric.label} label={metric.label} value={metric.value} />
        ))}
      </section>
    </div>
  );
}

function PlaceholderPage({ page }: { page: LearnerPage }): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">{page}</p>
      <h2 className="mt-4 text-3xl font-semibold text-text">Estrutura pronta para a próxima issue.</h2>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-text-soft">O shell já está navegável. As próximas issues vão preencher cada área com conteúdo específico sem mexer na base de navegação e estado.</p>
    </article>
  );
}

function deriveDiagnosisResult(answers: DiagnosisAnswerMap): {
  profile: "Dev em Formação" | "Dev em Atualização";
  learningProfile: LearningProfile;
  track: Track;
  explanation: string;
  mandatoryModule: string;
  nextActions: string[];
} {
  const learningProfile = deriveLearningProfile(answers["learning"] ?? answers["learn_situ1"]);
  const profile =
    answers["moment"] === "start" ? "Dev em Formação" : "Dev em Atualização";
  const track = deriveTrack(answers);

  return {
    profile,
    learningProfile,
    track,
    explanation: getTrackExplanation(track, answers),
    mandatoryModule: "Criando seu Ambiente de Engenharia com IA",
    nextActions: [
      "Completar o módulo obrigatório.",
      "Validar o plano com evidências.",
      "Usar o Diário de IA no próximo fluxo.",
    ],
  };
}

function deriveLearningProfile(answer: string | undefined): LearningProfile {
  if (answer === "practice") return "Aprende por Prática";
  if (answer === "concept") return "Aprende por Conceito";
  if (answer === "explanation") return "Aprende por Explicação";
  return "Aprende por Exemplo";
}

function deriveTrack(answers: DiagnosisAnswerMap): Track {
  const structuralSignals = answers["moment"] === "architecture" || answers["concern"] === "structure" || answers["goal"] === "architecture";
  const startSignals = answers["moment"] === "start" || answers["confidence"] === "low" || answers["goal"] === "start";

  if (structuralSignals) return "Arquitetura de Software Aplicada";
  if (answers["goal"] === "modernize" || answers["concern"] === "control") return "Engenharia de Software Moderna";
  if (startSignals) return "Programação com IA desde o primeiro dia";
  if (answers["goal"] === "architecture") return "Arquitetura de Software Aplicada";
  return "IA para Engenharia de Software";
}

function getTrackExplanation(track: Track, answers: DiagnosisAnswerMap): string {
  if (track === "Arquitetura de Software Aplicada") {
    return "As respostas mostram interesse em limites, organização e decisões de arquitetura.";
  }
  if (track === "Programação com IA desde o primeiro dia") {
    return "As respostas indicam começo de jornada ou necessidade de construir base com apoio prático.";
  }
  if (track === "IA para Engenharia de Software") {
    return "As respostas apontam para uso de IA como ferramenta de engenharia, com foco em contexto e automação.";
  }
  if (answers["concern"] === "control") {
    return "As respostas indicam uma necessidade clara de trabalhar controle técnico, testes e validação.";
  }
  return "As respostas indicam modernização de prática, com foco em TDD, revisão e defesa de decisões.";
}

function DiagnosisFlow({
  stage,
  currentStep,
  answers,
  result,
  selectedTrack,
  onAdvance,
  onTrackChange,
  onRestart,
  onResetResult,
}: {
  stage: DiagnosisStage;
  currentStep: number;
  answers: DiagnosisAnswerMap;
  result: {
    profile: "Dev em Formação" | "Dev em Atualização";
    learningProfile: LearningProfile;
    track: Track;
    explanation: string;
    mandatoryModule: string;
    nextActions: string[];
  };
  selectedTrack: Track;
  onAdvance: (questionId: string, answerValue: string) => void;
  onTrackChange: (track: Track) => void;
  onRestart: () => void;
  onResetResult: () => void;
}): JSX.Element {
  const completedSteps = Object.keys(answers).length;
  const step = diagnosisQuestions[currentStep];
  const isResultStage = stage === "result";

  return (
    <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
      <section className="rounded-2xl border bg-surface p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Diagnóstico de Perfil</p>
            <h1 className="mt-3 text-3xl font-semibold text-text">Responda uma pergunta por vez.</h1>
          </div>
          <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-text-soft">
            {Math.min(completedSteps + 1, diagnosisQuestions.length)}/{diagnosisQuestions.length}
          </span>
        </div>
        {!isResultStage ? (
          <div className="mt-8">
            <p className="text-sm text-text-muted">{step.stage === "profile" ? "Etapa 1, Perfil" : "Etapa 2, Aprendizagem"}</p>
            <h2 className="mt-3 text-2xl font-semibold text-text">{step.prompt}</h2>
            <div className="mt-6 grid gap-3">
              {step.options.map((option) => (
                <button
                  className="rounded-2xl border bg-surface-soft px-4 py-4 text-left text-sm leading-6 text-text-soft hover:text-text"
                  key={option.value}
                  type="button"
                  onClick={() => onAdvance(step.id, option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="mt-6 text-sm text-text-faint">O fluxo avança uma pergunta por vez para manter o diagnóstico focado.</p>
          </div>
        ) : null}
        {isResultStage ? (
          <div className="mt-8 rounded-2xl border bg-bg-elevated p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Resultado do Diagnóstico</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{result.profile}</span>
              <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-text-soft">{result.learningProfile}</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-text-soft">{result.explanation}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={onResetResult}>
                <RefreshCw aria-hidden="true" className="size-4" />
                Recomeçar diagnóstico
              </button>
              <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={onRestart}>
                <BookMarked aria-hidden="true" className="size-4" />
                Refazer respostas
              </button>
            </div>
          </div>
        ) : null}
      </section>
      <section className="grid gap-4">
        {isResultStage ? (
          <>
            <article className="rounded-2xl border bg-surface p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Plano de Estudo Adaptativo</p>
              <h2 className="mt-3 text-2xl font-semibold text-text">O módulo obrigatório permanece para todos os alunos.</h2>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{result.track}</span>
                <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-text-soft">{selectedTrack}</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-text-soft">{getPlanExplanation(selectedTrack, result.track)}</p>
              <div className="mt-5 rounded-2xl border bg-surface-soft p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Módulo obrigatório</p>
                <p className="mt-2 text-lg font-semibold text-text">{result.mandatoryModule}</p>
              </div>
              <div className="mt-5 grid gap-2">
                {result.nextActions.map((action) => (
                  <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={action}>
                    {action}
                  </p>
                ))}
              </div>
            </article>
            <article className="rounded-2xl border bg-surface p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Trocar track</p>
                  <h3 className="mt-2 text-xl font-semibold text-text">Simulação de ajuste do plano</h3>
                </div>
                <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-medium text-text-soft">Ajuste não remove o módulo obrigatório</span>
              </div>
              <div className="mt-5 grid gap-2">
                {trackLabels.map((track) => (
                  <button
                    className={cn(
                      "rounded-xl border px-4 py-3 text-left text-sm transition",
                      selectedTrack === track ? "border-accent bg-accent-soft text-text" : "bg-surface-soft text-text-soft hover:text-text",
                    )}
                    key={track}
                    type="button"
                    onClick={() => onTrackChange(track)}
                  >
                    {track}
                  </button>
                ))}
              </div>
              <button className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={() => onTrackChange(selectedTrack)}>
                Confirmar ajuste
              </button>
            </article>
          </>
        ) : (
          <article className="rounded-2xl border bg-surface p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Plano de Estudo Adaptativo</p>
            <h2 className="mt-3 text-2xl font-semibold text-text">O plano aparece depois das nove respostas.</h2>
            <p className="mt-4 text-sm leading-6 text-text-soft">
              O sistema vai gerar o perfil, a preferência de aprendizagem, a trilha recomendada e o módulo obrigatório quando você concluir as duas etapas.
            </p>
          </article>
        )}
      </section>
    </div>
  );
}

function getPlanExplanation(selectedTrack: Track, recommendedTrack: Track): string {
  if (selectedTrack === recommendedTrack) {
    return "A trilha recomendada segue alinhada às respostas. O módulo obrigatório continua como base comum.";
  }
  return `A trilha foi ajustada para ${selectedTrack}, mas o módulo obrigatório permanece porque é a fundação de todas as jornadas.`;
}

function getTrackDetails(track: Track): TrackDetails {
  if (track === "Programação com IA desde o primeiro dia") {
    return {
      description: "Base para quem está começando e precisa aprender programação com apoio de IA sem perder clareza.",
      contentProgress: "28%",
      demonstratedDomains: "1",
      points: "180",
      modules: [
        {
          title: "Criando seu Ambiente de Engenharia com IA",
          objective: "Montar o contexto inicial, entender hooks e registrar uso de IA.",
          evidenceType: "Checklist + Diário de IA",
          state: "Em andamento",
          progress: "100%",
          points: "+200",
          highlighted: true,
        },
        {
          title: "Primeiros programas com apoio de IA",
          objective: "Escrever pequenos programas com revisão guiada.",
          evidenceType: "Exercícios curtos",
          state: "Recomendado",
          progress: "35%",
          points: "+120",
        },
        {
          title: "Entrada, saída e erros",
          objective: "Lidar com fluxo básico e mensagens de erro.",
          evidenceType: "Testes + explicação",
          state: "Não iniciado",
          progress: "0%",
          points: "+120",
        },
        {
          title: "Funções, testes e casos de borda",
          objective: "Separar responsabilidade e cobrir bordas importantes.",
          evidenceType: "TDD simples",
          state: "Não iniciado",
          progress: "0%",
          points: "+120",
        },
        {
          title: "Pequenos projetos explicáveis",
          objective: "Construir algo simples e conseguir explicar a solução.",
          evidenceType: "Projeto + defesa",
          state: "Não iniciado",
          progress: "0%",
          points: "+160",
        },
        {
          title: "Primeiro portfólio no GitHub",
          objective: "Organizar o primeiro portfólio com artefatos verificáveis.",
          evidenceType: "Repositório simulado",
          state: "Não iniciado",
          progress: "0%",
          points: "+200",
        },
      ],
      horizons: [
        { name: "Engenharia de Software Moderna", summary: "Mais foco em testes, refatoração e revisão crítica.", focus: "TDD e revisão" },
        { name: "Arquitetura de Software Aplicada", summary: "Mais foco em limites, contratos e modularidade.", focus: "Limites" },
        { name: "IA para Engenharia de Software", summary: "Mais foco em prompts, agentes e automação segura.", focus: "Ferramentas" },
      ],
    };
  }

  if (track === "Arquitetura de Software Aplicada") {
    return {
      description: "Trilha para quem quer refinar decisões de estrutura, limites e evolução de sistemas.",
      contentProgress: "41%",
      demonstratedDomains: "2",
      points: "710",
      modules: [
        {
          title: "Criando seu Ambiente de Engenharia com IA",
          objective: "Estabelecer o fluxo base para defender decisões com evidência.",
          evidenceType: "Checklist + Diário de IA",
          state: "Concluído",
          progress: "100%",
          points: "+200",
          highlighted: true,
        },
        {
          title: "Modularidade e limites",
          objective: "Separar responsabilidades e visualizar fronteiras do sistema.",
          evidenceType: "Diagramas + defesa",
          state: "Em andamento",
          progress: "65%",
          points: "+140",
        },
        {
          title: "DDD aplicado sem exagero",
          objective: "Usar o modelo certo sem inflar a solução.",
          evidenceType: "Modelagem + explicação",
          state: "Recomendado",
          progress: "20%",
          points: "+140",
        },
        {
          title: "APIs, contratos e evolução",
          objective: "Defender contratos estáveis e mudanças controladas.",
          evidenceType: "Contratos + testes",
          state: "Não iniciado",
          progress: "0%",
          points: "+140",
        },
        {
          title: "Microsserviços e compensações",
          objective: "Identificar quando dividir e quando não dividir.",
          evidenceType: "Revisão de compensações",
          state: "Não iniciado",
          progress: "0%",
          points: "+180",
        },
        {
          title: "ADRs e defesa arquitetural",
          objective: "Registrar decisões e sustentar o raciocínio com clareza.",
          evidenceType: "ADR + defesa",
          state: "Não iniciado",
          progress: "0%",
          points: "+220",
        },
      ],
      horizons: [
        { name: "Engenharia de Software Moderna", summary: "Mais foco em mudanças seguras com testes.", focus: "Testes" },
        { name: "Programação com IA desde o primeiro dia", summary: "Mais foco em base e simplicidade inicial.", focus: "Fundação" },
        { name: "IA para Engenharia de Software", summary: "Mais foco em automação de tarefas com agentes.", focus: "Ferramentas" },
      ],
    };
  }

  if (track === "IA para Engenharia de Software") {
    return {
      description: "Trilha para usar IA como infraestrutura prática do trabalho de engenharia.",
      contentProgress: "36%",
      demonstratedDomains: "2",
      points: "920",
      modules: [
        {
          title: "Criando seu Ambiente de Engenharia com IA",
          objective: "Definir contexto, hooks, skills e segurança.",
          evidenceType: "Checklist + defesa",
          state: "Dominado",
          progress: "100%",
          points: "+200",
          highlighted: true,
        },
        {
          title: "Prompts, contexto e tarefas verificáveis",
          objective: "Escrever pedidos pequenos e auditáveis.",
          evidenceType: "Prompts + Diário de IA",
          state: "Em andamento",
          progress: "52%",
          points: "+140",
        },
        {
          title: "Agentes para TDD e revisão",
          objective: "Usar agentes sem perder o controle das decisões.",
          evidenceType: "Fluxo guiado",
          state: "Recomendado",
          progress: "18%",
          points: "+160",
        },
        {
          title: "Plugins, permissões e automação",
          objective: "Entender onde a automação exige cuidado extra.",
          evidenceType: "Permissões + revisão",
          state: "Não iniciado",
          progress: "0%",
          points: "+160",
        },
        {
          title: "Integração de IA em sistemas",
          objective: "Acoplar IA a sistemas sem banalizar o fluxo.",
          evidenceType: "Arquitetura + exemplos",
          state: "Não iniciado",
          progress: "0%",
          points: "+180",
        },
        {
          title: "Projeto assistido por agentes",
          objective: "Concluir um trabalho de ponta a ponta com evidência.",
          evidenceType: "Projeto + defesa",
          state: "Não iniciado",
          progress: "0%",
          points: "+220",
        },
      ],
      horizons: [
        { name: "Engenharia de Software Moderna", summary: "Mais foco em testes e qualidade de entrega.", focus: "Qualidade" },
        { name: "Arquitetura de Software Aplicada", summary: "Mais foco em estrutura, contratos e evolução.", focus: "Arquitetura" },
        { name: "Programação com IA desde o primeiro dia", summary: "Mais foco em base de programação para iniciantes.", focus: "Fundação" },
      ],
    };
  }

  return {
    description: "Trilha para modernizar a prática de engenharia com testes fortes e revisão crítica.",
    contentProgress: "46%",
    demonstratedDomains: "2",
    points: "640",
    modules: [
      {
        title: "Criando seu Ambiente de Engenharia com IA",
        objective: "Construir a base comum para teste, evidência e defesa.",
        evidenceType: "Checklist + Diário de IA",
        state: "Em andamento",
        progress: "100%",
        points: "+200",
        highlighted: true,
      },
      {
        title: "TDD com IA sem perder controle",
        objective: "Usar IA para acelerar sem abrir mão do ciclo vermelho-verde-refatora.",
        evidenceType: "Testes + defesa",
        state: "Recomendado",
        progress: "58%",
        points: "+140",
      },
      {
        title: "Refatoração segura com testes",
        objective: "Alterar comportamento com proteção automática.",
        evidenceType: "Diff + testes",
        state: "Não iniciado",
        progress: "0%",
        points: "+140",
      },
      {
        title: "Design simples e decisões técnicas",
        objective: "Explicar por que a solução é simples o suficiente.",
        evidenceType: "ADR + revisão",
        state: "Não iniciado",
        progress: "0%",
        points: "+140",
      },
      {
        title: "Revisão crítica de código gerado por IA",
        objective: "Identificar o que a IA sugeriu e o que deve ser corrigido.",
        evidenceType: "Código revisado",
        state: "Não iniciado",
        progress: "0%",
        points: "+160",
      },
      {
        title: "Projeto de portfólio verificável",
        objective: "Sair com um artefato que possa ser defendido.",
        evidenceType: "Projeto + defesa",
        state: "Não iniciado",
        progress: "0%",
        points: "+220",
      },
    ],
    horizons: [
      { name: "Programação com IA desde o primeiro dia", summary: "Mais foco em base e segurança para iniciantes.", focus: "Base" },
      { name: "Arquitetura de Software Aplicada", summary: "Mais foco em limites, contratos e evolução.", focus: "Arquitetura" },
      { name: "IA para Engenharia de Software", summary: "Mais foco em agentes e automação segura.", focus: "Automação" },
    ],
  };
}

function TrackFlow({ persona, track }: { persona: Persona | null; track: Track }): JSX.Element {
  const trackDetailsList = trackLabels.map((trackName) => ({
    trackName,
    details: getTrackDetails(trackName),
  }));
  const [selectedTrackName, setSelectedTrackName] = useState<Track>(track);
  const selectedTrackDetails = getTrackDetails(selectedTrackName);
  const [selectedCourseTitle, setSelectedCourseTitle] = useState(selectedTrackDetails.modules[0].title);
  const selectedCourse = selectedTrackDetails.modules.find((module) => module.title === selectedCourseTitle) ?? selectedTrackDetails.modules[0];
  const trackProjects = evidenceProjectsByTrack.filter((project) => project.track === selectedTrackName).slice(0, 3);
  const trackGroups = discordGroups.filter((group) => group.track === selectedTrackName).slice(0, 2);
  const courseContents = [
    `Aula curta: ${selectedCourse.title}`,
    `Exemplo guiado: ${selectedCourse.objective}`,
    `Laboratório prático: ${selectedCourse.evidenceType}`,
  ];

  function selectTrack(trackName: Track): void {
    const nextDetails = getTrackDetails(trackName);
    setSelectedTrackName(trackName);
    setSelectedCourseTitle(nextDetails.modules[0].title);
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-2xl border bg-surface p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Trilhas</p>
        <h1 className="mt-3 text-3xl font-semibold text-text">Visão completa das trilhas e cursos</h1>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-text-soft">Cada trilha é uma formação completa, com cursos, módulos, projetos, grupos e uma defesa ao fim de cada curso.</p>
      </section>
      <section className="grid gap-4 lg:grid-cols-4">
        {trackDetailsList.map(({ trackName, details }) => (
          <button
            className={cn(
              "rounded-2xl border p-5 text-left transition hover:border-accent",
              selectedTrackName === trackName ? "border-accent bg-accent-soft/40" : "bg-surface",
            )}
            key={trackName}
            type="button"
            onClick={() => selectTrack(trackName)}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Trilha</p>
            <h2 className="mt-3 text-lg font-semibold text-text">{trackName}</h2>
            <p className="mt-3 text-sm leading-6 text-text-soft">{details.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-text-soft">{details.modules.length} cursos</span>
              <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-text-soft">{details.contentProgress} estudado</span>
            </div>
          </button>
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Trilha selecionada</p>
              <h2 className="mt-3 text-2xl font-semibold text-text">{selectedTrackName}</h2>
              <p className="mt-4 text-sm leading-6 text-text-soft">{selectedTrackDetails.description}</p>
            </div>
            {selectedTrackName === track ? <GateStatusBadge status={persona?.state ?? "Em preparação"} /> : null}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <MiniInfo label="Progressão" value={selectedTrackDetails.contentProgress} />
            <MiniInfo label="Domínios demonstrados" value={selectedTrackDetails.demonstratedDomains} />
            <MiniInfo label="Cursos" value={`${selectedTrackDetails.modules.length}`} />
          </div>
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-text">
              <LayoutDashboard aria-hidden="true" className="size-4 text-accent" />
              Cursos da trilha
            </div>
            {selectedTrackDetails.modules.map((module) => (
              <ModuleCard
                isSelected={module.title === selectedCourse.title}
                key={module.title}
                module={module}
                onOpen={() => setSelectedCourseTitle(module.title)}
              />
            ))}
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Curso</p>
          <h2 className="mt-3 text-2xl font-semibold text-text">{selectedCourse.title}</h2>
          <p className="mt-3 text-sm leading-6 text-text-soft">{selectedCourse.objective}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <MiniInfo label="Estado" value={selectedCourse.state} />
            <MiniInfo label="Evidência" value={selectedCourse.evidenceType} />
          </div>
          <div className="mt-6 rounded-2xl border bg-bg-elevated p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Conteúdos do curso</p>
            <div className="mt-4 space-y-3">
              {courseContents.map((content, index) => (
                <div className="flex items-start gap-3 rounded-xl border bg-surface-soft px-4 py-3" key={content}>
                  <CheckCircle2 aria-hidden="true" className={cn("mt-0.5 size-4", index === 0 ? "text-accent" : "text-text-muted")} />
                  <div>
                    <p className="text-sm font-semibold text-text">{content}</p>
                    <p className="mt-1 text-sm text-text-soft">{index === 0 ? "Assistido por último" : "Próximo passo recomendado"}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 rounded-2xl border bg-bg-elevated p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-text">
              <Mic aria-hidden="true" className="size-4 text-accent" />
              Defesa final do curso
            </div>
            <p className="mt-3 text-sm leading-6 text-text-soft">Ao fim dos módulos, o aluno responde por texto ou voz. As perguntas cobram o conteúdo aprendido, não apenas presença.</p>
            <div className="mt-4 grid gap-3">
              {[
                `Explique a decisão principal de ${selectedCourse.title}.`,
                `Mostre um exemplo prático ligado a ${selectedCourse.evidenceType}.`,
                "O que você validaria antes de usar isso em um projeto real?",
              ].map((question) => (
                <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={question}>{question}</p>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button">
                <Mic aria-hidden="true" className="size-4" />
                Gravar defesa
              </button>
              <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button">
                <FileText aria-hidden="true" className="size-4" />
                Responder por texto
              </button>
            </div>
          </div>
        </article>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <UsersRound aria-hidden="true" className="size-4 text-accent" />
            Projetos e grupos da trilha
          </div>
          <div className="mt-4 grid gap-3">
            {trackProjects.map((project) => (
              <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={project.projectName}>{project.projectName}: {project.description}</p>
            ))}
            {trackGroups.map((group) => (
              <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={group.project}>{group.project}: {group.objective}</p>
            ))}
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <BookOpen aria-hidden="true" className="size-4 text-accent" />
            Recursos visuais recomendados
          </div>
          <div className="mt-4 grid gap-4">
            {recommendedResources.slice(0, 3).map((resource) => (
              <ResourceCard
                duration={resource.duration}
                imageAlt={`Aula em vídeo sobre ${resource.title}`}
                imageSrc={resource.type === "Vídeo" ? videoThumbnail4 : undefined}
                key={resource.title}
                relatedGap={resource.relatedGap}
                title={resource.title}
                type={resource.type}
              />
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}

function ModuleCurrent({
  onOpenEvaluation,
  onOpenTrack,
}: {
  onOpenEvaluation: () => void;
  onOpenTrack: () => void;
}): JSX.Element {
  return (
    <div className="grid gap-6">
      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Últimos estudos</p>
          <h1 className="mt-3 text-3xl font-semibold text-text">Retome os conteúdos que ficaram no meio do caminho.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-text-soft">Esta tela funciona como histórico de estudo. Ela mostra os vídeos e cursos vistos por último, sem misturar checklist, avaliação e portfólio na mesma área.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={onOpenTrack}>
              <BookMarked aria-hidden="true" className="size-4" />
              Ver trilha completa
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={onOpenEvaluation}>
              <Mic aria-hidden="true" className="size-4" />
              Ir para defesa
            </button>
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <Timer aria-hidden="true" className="size-4 text-accent" />
            Próxima retomada
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl border bg-surface-soft">
            <img alt="Aula sobre hooks de segurança" className="h-44 w-full object-cover" src={videoThumbnail2} />
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Curso em andamento</p>
              <h2 className="mt-2 text-xl font-semibold text-text">Hooks de segurança em 6 passos</h2>
              <p className="mt-2 text-sm leading-6 text-text-soft">Retome pelo exemplo prático antes de registrar a evidência no curso.</p>
              <div className="mt-4 h-2 rounded-full bg-surface">
                <div className="h-2 rounded-full bg-accent" style={{ width: "64%" }} />
              </div>
              <p className="mt-2 text-xs text-text-faint">64% assistido</p>
            </div>
          </div>
        </article>
      </section>
      <section className="rounded-2xl border bg-surface p-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-text">
          <LayoutDashboard aria-hidden="true" className="size-4 text-accent" />
          Conteúdos vistos por último
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {continueWatchingCards.map((item) => (
            <button className="overflow-hidden rounded-2xl border bg-surface-soft text-left transition hover:border-accent" key={item.id} type="button" onClick={onOpenTrack}>
              <img alt={item.title} className="h-32 w-full object-cover" src={item.imageSrc} />
              <div className="p-4">
                <h3 className="text-sm font-semibold text-text">{item.title}</h3>
                <p className="mt-2 text-sm text-text-soft">Retomar no curso</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectsFlow(): JSX.Element {
  const projectsByTrack = [
    "Programação com IA desde o primeiro dia",
    "Engenharia de Software Moderna",
    "Arquitetura de Software Aplicada",
    "IA para Engenharia de Software",
  ].map((trackName) => ({
    track: trackName,
    projects: evidenceProjectsByTrack.filter((item) => item.track === trackName),
  }));

  const trackColors = {
    "Programação com IA desde o primeiro dia": "from-blue-500/15 to-emerald-500/10",
    "Engenharia de Software Moderna": "from-violet-500/15 to-indigo-500/10",
    "Arquitetura de Software Aplicada": "from-amber-500/15 to-rose-500/10",
    "IA para Engenharia de Software": "from-emerald-500/15 to-cyan-500/10",
  };

  return (
    <div className="grid gap-6 px-2 py-2 sm:px-4">
      <section className="rounded-2xl border bg-surface p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Projetos</p>
        <h1 className="mt-3 text-3xl font-semibold text-text">Projetos construídos por trilha</h1>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-text-soft">Cada projeto listado abaixo traz o que foi produzido e como ele validou decisão técnica, com foco em evidência verificável.</p>
      </section>

      <div className="grid gap-5">
        {projectsByTrack.map((group) => (
          <article
            className="overflow-hidden rounded-2xl border border-stroke-strong bg-surface"
            key={group.track}
          >
            <div
              className={`rounded-t-2xl border-b border-stroke-strong bg-gradient-to-r ${
                trackColors[group.track as keyof typeof trackColors] ?? "from-slate-700/20 to-slate-900/20"
              } p-4`}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-text-muted">Trilha</p>
              <h2 className="mt-1 text-xl font-semibold text-text">{group.track}</h2>
              <p className="mt-2 text-xs text-text-soft">
                {group.projects.length} projeto{group.projects.length === 1 ? "" : "s"} com contexto prático e evidência técnica registrada.
              </p>
            </div>
            <div className="grid gap-4 bg-bg p-4">
              {group.projects.map((project) => (
                <article className="rounded-xl border border-stroke-strong bg-surface-soft px-4 py-3 text-sm text-text-soft" key={project.projectName}>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-text">{project.projectName}</p>
                    <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-strong">{project.status}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-surface-soft px-2 py-1">{project.projectType}</span>
                    <span className="rounded-full bg-surface-soft px-2 py-1">Linguagem: {project.language}</span>
                    <span className="rounded-full bg-surface-soft px-2 py-1">Ferramentas: {project.toolsUsed}</span>
                  </div>
                  <p className="mt-3 text-xs text-text-muted">{project.description}</p>
                  <div className="mt-3 space-y-2 text-xs">
                    <p>
                      <span className="font-semibold text-text">Funcionalidades implementadas: </span>
                      {project.implementedFeatures.join(", ")}
                    </p>
                    <p>
                      <span className="font-semibold text-text">Desafios enfrentados: </span>
                      {project.challenges.join(", ")}
                    </p>
                    <p>
                      <span className="font-semibold text-text">Soluções adotadas: </span>
                      {project.solutions.join(", ")}
                    </p>
                    <p>
                      <span className="font-semibold text-text">Resultados alcançados: </span>
                      {project.results}
                    </p>
                    <p>
                      <span className="font-semibold text-text">Aprendizados obtidos: </span>
                      {project.learnings}
                    </p>
                  </div>
                  <a className="mt-4 inline-flex text-sm font-semibold text-accent" href={project.githubUrl} rel="noreferrer" target="_blank">
                    <Link2 aria-hidden="true" className="mr-1.5 size-4" />
                    Ver no GitHub
                  </a>
                </article>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function PublicPortfolioFlow({
  items,
  persona,
  track,
}: {
  items: LibraryResource[];
  persona: Persona | null;
  track: Track;
}): JSX.Element {
  const studentName = persona?.name ?? "Aluno Archlab";
  const publicSlug = studentName.toLowerCase().replace(/\s+/g, "-");
  const portfolioProjects = evidenceProjectsByTrack.filter((project) => project.track === track).slice(0, 3);
  const deliveredProjects = items.filter((item) => item.type === "Projeto" && item.status === "Concluído");
  const approvedDefenses = items.filter((item) => item.type === "Defesa" && item.status === "Concluído");
  const demonstratedSkills = [
    "Uso responsável de IA",
    "Evidência técnica",
    "Defesa socrática",
    "Projeto de portfólio",
  ];

  return (
    <div className="grid gap-6">
      <section className="rounded-2xl border bg-surface p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Portfólio público</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <h1 className="text-3xl font-semibold text-text">{studentName}</h1>
            <p className="mt-2 text-lg text-text-soft">{track}</p>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-text-soft">Página compartilhável com projetos, defesas aprovadas e competências demonstradas durante a jornada.</p>
          </div>
          <div className="rounded-2xl border bg-surface-soft p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Link público simulado</p>
            <p className="mt-2 break-all text-sm font-semibold text-text">archlab.ai/u/{publicSlug}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <MiniInfo label="Projetos entregues" value={`${deliveredProjects.length}`} />
          <MiniInfo label="Defesas aprovadas" value={`${approvedDefenses.length}`} />
          <MiniInfo label="Competências" value={`${demonstratedSkills.length}`} />
        </div>
      </section>
      <section className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <GitBranch aria-hidden="true" className="size-4 text-accent" />
            Projetos em destaque
          </div>
          <div className="mt-4 grid gap-3">
            {portfolioProjects.map((project) => (
              <article className="rounded-2xl border bg-surface-soft p-4" key={project.projectName}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-text">{project.projectName}</h2>
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{project.status}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-text-soft">{project.description}</p>
                <p className="mt-3 text-xs text-text-muted">{project.toolsUsed}</p>
              </article>
            ))}
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <Shield aria-hidden="true" className="size-4 text-accent" />
            Competências demonstradas
          </div>
          <div className="mt-4 grid gap-3">
            {demonstratedSkills.map((skill) => (
              <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={skill}>
                {skill}
              </p>
            ))}
          </div>
        </article>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <CheckCircle2 aria-hidden="true" className="size-4 text-accent" />
            Entregas feitas na Biblioteca
          </div>
          <div className="mt-4 grid gap-3">
            {deliveredProjects.length > 0 ? (
              deliveredProjects.map((project) => (
                <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={project.id}>
                  {project.title}
                </p>
              ))
            ) : (
              <p className="rounded-xl border border-dashed bg-surface-soft px-4 py-4 text-sm text-text-muted">Nenhum projeto marcado como entregue ainda.</p>
            )}
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <Mic aria-hidden="true" className="size-4 text-accent" />
            Defesas aprovadas
          </div>
          <div className="mt-4 grid gap-3">
            {approvedDefenses.length > 0 ? (
              approvedDefenses.map((defense) => (
                <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={defense.id}>
                  {defense.title}
                </p>
              ))
            ) : (
              <p className="rounded-xl border border-dashed bg-surface-soft px-4 py-4 text-sm text-text-muted">Nenhuma defesa aprovada ainda.</p>
            )}
          </div>
        </article>
      </section>
    </div>
  );
}

function DiaryPage({
  history,
  initialStatus,
  onGoToMap,
  onHistoryAdd,
  onStatusChange,
}: {
  history: DiaryHistoryEntry[];
  initialStatus: DiaryState;
  onGoToMap: () => void;
  onHistoryAdd: (title: string, details: string, status: DiaryState, transcription: string) => void;
  onStatusChange: (nextState: DiaryState, details: string, transcription: string, actionLabel?: string) => void;
}): JSX.Element {
  const [entries, setEntries] = useState<Record<string, string>>({});
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [waveTick, setWaveTick] = useState(0);
  const [audioTranscription, setAudioTranscription] = useState("");

  function updateEntry(field: string, value: string): void {
    setEntries((current) => ({ ...current, [field]: value }));
  }

  function buildDetails(nextStatus: DiaryState): string {
    const values = diaryFields.map((field) => `${field}: ${entries[field] ?? "(não informado)"}`).join(" | ");
    return `${values} | Status atual: ${nextStatus}`;
  }

  function saveDraft(): void {
    const details = buildDetails("Incompleto");
    onStatusChange("Incompleto", details, audioTranscription, "Rascunho salvo");
  }

  function markReady(): void {
    const details = buildDetails("Pronto para defesa");
    onStatusChange("Pronto para defesa", details, audioTranscription, "Diário pronto para defesa");
  }

  function useInDefense(): void {
    const details = buildDetails("Usado na defesa");
    onStatusChange("Usado na defesa", details, audioTranscription, "Diário usado na defesa");
  }

  function acceptAsEvidence(): void {
    const details = buildDetails("Aceito como evidência");
    onStatusChange("Aceito como evidência", details, audioTranscription, "Diário aceito como evidência");
  }

  function startRecording(): void {
    setIsRecording(true);
    setRecordingSeconds(0);
    setWaveTick(0);
    setAudioTranscription("");
  }

  function stopRecording(): void {
    setIsRecording(false);
  }

  function generateTranscription(): void {
    const filledFields = diaryFields.filter((field) => (entries[field] ?? "").trim().length > 0).length;
    const baseText = filledFields > 0 ? "Registro no diário de IA:" : "Diário sem campos preenchidos.";
    const transcription = `${baseText} ${diaryFields
      .map((field) => `${field}: ${entries[field] ?? ""}`)
      .join(" | ")}`.trim();

    setAudioTranscription(transcription);
    onHistoryAdd("Transcrição gerada", transcription, initialStatus, transcription);
  }

  function returnToMap(): void {
    onGoToMap();
  }

  useEffect(() => {
    if (!isRecording) {
      return;
    }

    const interval = window.setInterval(() => {
      setRecordingSeconds((current) => current + 1);
      setWaveTick((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRecording]);

  const bars = Array.from({ length: 12 }, (_, index) => 12 + ((index + waveTick) % 5) * 8);

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Diário de IA</p>
              <h1 className="mt-3 text-3xl font-semibold text-text">Página de registro e responsabilidade</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-text-soft">
                Registre o que foi pedido, o que foi aceito e o que foi validado, com opção de áudio e texto.
              </p>
            </div>
            <button
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft text-sm font-semibold text-text-soft hover:text-text"
              type="button"
              onClick={returnToMap}
            >
              Voltar
            </button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Incompleto", "Pronto para defesa", "Usado na defesa", "Aceito como evidência"].map((item) => (
              <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold", initialStatus === item ? "bg-accent-soft text-accent-strong" : "bg-surface-soft text-text-muted")} key={item}>
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 grid gap-4">
            {diaryFields.map((field) => (
              <label className="block" key={field}>
                <span className="text-sm font-medium text-text-soft">{field}</span>
                <textarea className="mt-2 min-h-20 w-full resize-none rounded-xl border bg-surface-inset p-3 text-sm text-text" value={entries[field] ?? ""} onChange={(event) => updateEntry(field, event.target.value)} />
              </label>
            ))}
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold text-text">Entrada por áudio</p>
          <div className="mt-4 flex items-center justify-between gap-2 text-sm text-text-soft">
            <span>Tempo: {recordingSeconds}s</span>
            <span className={isRecording ? "text-accent" : "text-text-muted"}>{isRecording ? "Gravando..." : "Parado"}</span>
          </div>
          <div className="mt-3 flex h-16 items-end gap-1 rounded-xl border bg-surface px-3 py-3">
            {bars.map((height, index) => (
              <span className={cn("w-2 rounded-full transition-all", isRecording ? "bg-accent" : "bg-surface-raised")} key={index} style={{ height: `${height}px` }} />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="inline-flex min-h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={isRecording ? stopRecording : startRecording}>
              {isRecording ? "Parar gravação" : "Iniciar gravação"}
            </button>
            <button className="inline-flex min-h-10 items-center rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={generateTranscription}>
              Gerar transcrição
            </button>
          </div>
          <label className="mt-4 block">
            <span className="text-sm font-medium text-text-soft">Transcrição de áudio</span>
            <textarea className="mt-2 min-h-24 w-full rounded-xl border bg-surface-inset p-3 text-sm text-text" readOnly value={audioTranscription} />
          </label>
        </article>
      </div>
      <div className="space-y-6">
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold text-text">Ações</p>
          <div className="mt-4 grid gap-3">
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={saveDraft}>
              Salvar rascunho
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={markReady}>
              Marcar como pronto
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={useInDefense}>
              Usar na defesa
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={acceptAsEvidence}>
              Aceitar como evidência
            </button>
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-text">Histórico do Diário</p>
            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">Total {history.length}</span>
          </div>
          <div className="mt-4 max-h-[400px] space-y-3 overflow-y-auto pr-2">
            {history.length > 0 ? (
              history.map((entry) => (
                <article className="rounded-xl border bg-surface-soft p-4" key={entry.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-text">{entry.title}</p>
                    <span className="rounded-full bg-bg px-3 py-1 text-xs font-semibold text-text-muted">{entry.time}</span>
                  </div>
                  <p className="mt-2 text-xs text-text-muted">{entry.status}</p>
                  <p className="mt-2 text-sm text-text-soft">{entry.details}</p>
                  {entry.transcription ? <p className="mt-2 text-xs text-text-faint">Transcrição: {entry.transcription}</p> : null}
                </article>
              ))
            ) : (
              <p className="rounded-xl border border-dashed bg-surface-soft px-4 py-4 text-sm text-text-muted">Nenhum registro ainda. Use Salvar rascunho ou Marcar como pronto.</p>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}

function LibraryScreen({
  filters,
  items,
  onFilterChange,
  onMarkComplete,
  onOpenDiary,
  onOpenPlayer,
  onSavePrompt,
  onSendPrompt,
  onTogglePlayer,
  persona,
  playerPlaying,
  savedPrompts,
  selectedResourceId,
}: {
  filters: {
    search: string;
    type: string;
    track: string;
    module: string;
    theme: string;
    status: string;
  };
  items: LibraryResource[];
  onFilterChange: (key: "search" | "type" | "track" | "module" | "theme" | "status", value: string) => void;
  onMarkComplete: (resourceId: string) => void;
  onOpenDiary: () => void;
  onOpenPlayer: (resourceId: string, canOpenPlayer: boolean) => void;
  onSavePrompt: (prompt: string) => void;
  onSendPrompt: (prompt: string) => void;
  onTogglePlayer: (playing: boolean) => void;
  persona: Persona | null;
  playerPlaying: boolean;
  savedPrompts: string[];
  selectedResourceId: string;
}): JSX.Element {
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [openedLessonId, setOpenedLessonId] = useState<string | null>(null);
  const [chatDraft, setChatDraft] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ author: "Aluno" | "Chatbot"; text: string }>>([]);
  const selectedTrack = filters.track === "all" ? persona?.track ?? trackLabels[0] : (filters.track as Track);
  const trackItems = items.filter((item) => item.track === selectedTrack);
  const query = filters.search.trim().toLowerCase();

  const filteredTrackItems = useMemo(
    () =>
      trackItems.filter((item) => {
        const matchesType = filters.type === "all" || item.type === filters.type;
        const matchesTheme = filters.theme === "all" || item.theme === filters.theme;
        const matchesStatus = filters.status === "all" || item.status === filters.status;
        const searchableText = `${item.title} ${item.description} ${item.theme} ${item.relatedGap}`.toLowerCase();
        const matchesSearch = query.length === 0 || searchableText.includes(query);
        return matchesType && matchesTheme && matchesStatus && matchesSearch;
      }),
    [filters.status, filters.theme, filters.type, query, trackItems],
  );

  const courseNames = useMemo(() => [...new Set(trackItems.map((item) => item.module))], [trackItems]);
  const visibleCourseNames = useMemo(() => [...new Set(filteredTrackItems.map((item) => item.module))], [filteredTrackItems]);
  const selectedCourse = filters.module !== "all" && visibleCourseNames.includes(filters.module) ? filters.module : visibleCourseNames[0] ?? courseNames[0] ?? "";
  const courseContents = filteredTrackItems.filter((item) => item.module === selectedCourse);
  const selectedResource = courseContents.find((item) => item.id === selectedResourceId) ?? courseContents[0] ?? null;
  const openedLesson = courseContents.find((item) => item.id === openedLessonId) ?? null;
  const themeOptions = useMemo(() => ["all", ...new Set(items.map((item) => item.theme))], [items]);

  useEffect(() => {
    if (!selectedResource) {
      return;
    }

    setPlaybackProgress(selectedResource.progress);
  }, [selectedResource?.id, selectedResource?.progress]);

  useEffect(() => {
    if (!selectedResource?.canOpenPlayer || !playerPlaying) {
      return;
    }

    const interval = window.setInterval(() => {
      setPlaybackProgress((current) => Math.min(100, current + 8));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [playerPlaying, selectedResource?.canOpenPlayer]);

  useEffect(() => {
    if (!selectedResource?.canOpenPlayer) {
      return;
    }

    if (playbackProgress >= 100 && playerPlaying) {
      onTogglePlayer(false);
    }
  }, [onTogglePlayer, playerPlaying, playbackProgress, selectedResource?.canOpenPlayer]);

  useEffect(() => {
    if (!selectedResource) {
      return;
    }

    if (courseContents.length > 0 && !courseContents.some((item) => item.id === selectedResourceId)) {
      onOpenPlayer(courseContents[0].id, courseContents[0].canOpenPlayer);
    }
  }, [courseContents, onOpenPlayer, selectedResource, selectedResourceId]);

  function selectTrack(track: Track): void {
    onFilterChange("track", track);
    onFilterChange("module", "all");
  }

  function selectCourse(course: string): void {
    const firstContent = filteredTrackItems.find((item) => item.module === course);
    setOpenedLessonId(null);
    onFilterChange("module", course);
    if (firstContent) {
      onOpenPlayer(firstContent.id, firstContent.canOpenPlayer);
    }
  }

  function openLesson(resource: LibraryResource): void {
    setOpenedLessonId(resource.id);
    onOpenPlayer(resource.id, true);
  }

  function closeLesson(): void {
    setOpenedLessonId(null);
  }

  function getResourceImage(resource: LibraryResource): string | undefined {
    if (resource.id === "contexto-agentes") {
      return videoThumbnail2;
    }
    if (resource.id === "design-system") {
      return videoThumbnail3;
    }
    return videoThumbnail4;
  }

  function openSiblingLesson(direction: -1 | 1): void {
    if (!openedLesson) {
      return;
    }

    const videos = courseContents.filter((item) => item.type === "Vídeo");
    const currentIndex = videos.findIndex((item) => item.id === openedLesson.id);
    const nextVideo = videos[currentIndex + direction];
    if (nextVideo) {
      openLesson(nextVideo);
    }
  }

  function getSocraticQuestions(resource: LibraryResource): string[] {
    return [
      `Explique a decisão principal estudada em ${resource.module}.`,
      `Mostre uma evidência concreta de que você aplicou ${resource.theme}.`,
      `Que risco você ainda validaria antes de usar isso em um projeto real?`,
    ];
  }

  function getProjectDeliverables(resource: LibraryResource): string[] {
    return [
      `Artefato principal: ${resource.title.replace("Projeto: ", "")}.`,
      "Registro curto do que foi feito com apoio de IA.",
      "Evidência de validação: teste, checklist, ADR, diagrama ou comparação antes/depois.",
    ];
  }

  function getDefenseRubric(): Array<{ label: string; detail: string }> {
    return [
      { label: "Clareza", detail: "Explica a decisão com começo, meio e fim." },
      { label: "Evidência", detail: "Aponta o artefato usado para sustentar a resposta." },
      { label: "Risco", detail: "Reconhece o que poderia dar errado." },
      { label: "Validação", detail: "Mostra como verificou que a solução funciona." },
    ];
  }

  function getLessonQuestions(resource: LibraryResource): string[] {
    return [
      `Qual problema ${resource.title} ajuda a resolver?`,
      `Que evidência você produziria depois desta aula em ${resource.module}?`,
      `Onde a IA poderia ajudar, e onde você precisaria validar manualmente?`,
    ];
  }

  function getLessonComments(resource: LibraryResource): Array<{ author: string; text: string }> {
    return [
      { author: "Mentor Archlab", text: `Use esta aula para conectar ${resource.theme} com uma entrega pequena.` },
      { author: "Marina Rocha", text: "Gostei do exemplo, mas anotei uma dúvida para a defesa." },
      { author: "Lucas Almeida", text: "Transformei o conteúdo em checklist antes de seguir." },
    ];
  }

  function askChatbot(): void {
    const question = chatDraft.trim();
    if (!question || !openedLesson) {
      return;
    }

    const answer = `Sobre "${openedLesson.title}", conecte a pergunta ao módulo "${openedLesson.module}" e registre uma evidência curta antes de avançar.`;
    setChatMessages((current) => [...current, { author: "Aluno", text: question }, { author: "Chatbot", text: answer }]);
    setChatDraft("");
  }

  if (openedLesson) {
    const videoItems = courseContents.filter((item) => item.type === "Vídeo");
    const currentVideoIndex = videoItems.findIndex((item) => item.id === openedLesson.id);
    const hasPreviousLesson = currentVideoIndex > 0;
    const hasNextLesson = currentVideoIndex >= 0 && currentVideoIndex < videoItems.length - 1;

    return (
      <div className="grid gap-6 pb-28">
        <section className="overflow-hidden rounded-2xl border bg-surface">
          <div className="relative min-h-[18rem] bg-surface-soft">
            <img alt={`Aula em vídeo sobre ${openedLesson.title}`} className="h-80 w-full object-cover" src={getResourceImage(openedLesson)} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <button className="mb-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/30 bg-black/30 px-4 text-sm font-semibold text-white hover:bg-black/50" type="button" onClick={closeLesson}>
                <ArrowLeft aria-hidden="true" className="size-4" />
                Voltar ao curso
              </button>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Aula em vídeo</p>
              <h1 className="mt-2 max-w-3xl text-3xl font-semibold text-white">{openedLesson.title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/80">{openedLesson.description}</p>
            </div>
          </div>
          <div className="grid gap-4 p-6 lg:grid-cols-[1fr_0.8fr]">
            <div className="rounded-2xl border bg-bg-elevated p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Player</p>
                  <p className="mt-2 text-lg font-semibold text-text">{playerPlaying ? "Reproduzindo aula" : "Aula pausada"}</p>
                </div>
                <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={() => onTogglePlayer(!playerPlaying)}>
                  <Play aria-hidden="true" className="size-4" />
                  {playerPlaying ? "Pausar" : "Reproduzir"}
                </button>
              </div>
              <div className="mt-4 h-2 rounded-full bg-surface">
                <div className="h-2 rounded-full bg-accent" style={{ width: `${playbackProgress}%` }} />
              </div>
              <p className="mt-2 text-xs text-text-faint">{playbackProgress}% concluído</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text disabled:cursor-not-allowed disabled:opacity-50" disabled={!hasPreviousLesson} type="button" onClick={() => openSiblingLesson(-1)}>
                  <ChevronLeft aria-hidden="true" className="size-4" />
                  Voltar
                </button>
                <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text disabled:cursor-not-allowed disabled:opacity-50" disabled={!hasNextLesson} type="button" onClick={() => openSiblingLesson(1)}>
                  Passar
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
                <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={() => onMarkComplete(openedLesson.id)}>
                  <CheckCircle2 aria-hidden="true" className="size-4" />
                  Marcar como concluído
                </button>
              </div>
            </div>
            <article className="rounded-2xl border bg-bg-elevated p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-text">
                <MessageSquareText aria-hidden="true" className="size-4 text-accent" />
                Perguntas desta aula
              </div>
              <div className="mt-4 grid gap-3">
                {getLessonQuestions(openedLesson).map((question) => (
                  <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={question}>
                    {question}
                  </p>
                ))}
              </div>
            </article>
          </div>
        </section>
        <section className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <MessageSquareText aria-hidden="true" className="size-4 text-accent" />
            Comentários
          </div>
          <div className="mt-4 grid gap-3">
            {getLessonComments(openedLesson).map((comment) => (
              <article className="rounded-xl border bg-surface-soft px-4 py-3" key={`${comment.author}-${comment.text}`}>
                <p className="text-sm font-semibold text-text">{comment.author}</p>
                <p className="mt-1 text-sm text-text-soft">{comment.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="fixed bottom-0 left-0 right-0 z-40 border-t bg-surface/95 px-3 py-3 backdrop-blur sm:px-4 lg:left-[18rem] lg:px-6">
          <div className="mx-auto flex max-w-[96rem] flex-col gap-3 rounded-2xl border bg-bg p-3 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Chatbot do conteúdo</p>
              <div className="mb-3 max-h-28 space-y-2 overflow-y-auto">
                {chatMessages.length > 0 ? (
                  chatMessages.slice(-4).map((message, index) => (
                    <p className="text-sm text-text-soft" key={`${message.author}-${index}`}>
                      <span className="font-semibold text-text">{message.author}: </span>
                      {message.text}
                    </p>
                  ))
                ) : (
                  <p className="text-sm text-text-muted">Pergunte algo sobre esta aula.</p>
                )}
              </div>
              <input
                className="min-h-10 w-full rounded-xl border bg-surface-inset px-3 text-sm text-text outline-none placeholder:text-text-muted"
                onChange={(event) => setChatDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    askChatbot();
                  }
                }}
                placeholder={`Pergunte sobre ${openedLesson.title}`}
                value={chatDraft}
              />
            </div>
            <button className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={askChatbot}>
              <Send aria-hidden="true" className="size-4" />
              Perguntar
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-2xl border bg-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Biblioteca</p>
            <h1 className="mt-3 text-3xl font-semibold text-text">Trilhas, cursos e conteúdos em uma jornada única.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-text-soft">Escolha uma trilha, abra um curso e avance pelos conteúdos. Busca e filtros só refinam o que aparece dentro dessa estrutura.</p>
          </div>
          <GateStatusBadge status={persona?.state ?? "Em preparação"} />
        </div>
        <div className="mt-6 grid gap-3 lg:grid-cols-[1fr_12rem_12rem_12rem]">
          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Buscar</span>
            <span className="flex min-h-11 items-center gap-2 rounded-xl border bg-surface-soft px-3">
              <Search aria-hidden="true" className="size-4 text-text-muted" />
              <input
                className="w-full bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
                onChange={(event) => onFilterChange("search", event.target.value)}
                placeholder="Vídeo, tema ou lacuna"
                value={filters.search}
              />
            </span>
          </label>
          <FilterSelect label="Tipo" value={filters.type} options={["all", "Vídeo", "Tutorial", "Prompt", "Guia", "Exemplo", "Mentoria", "Projeto", "Defesa"]} onChange={(value) => onFilterChange("type", value)} />
          <FilterSelect label="Tema" value={filters.theme} options={themeOptions} onChange={(value) => onFilterChange("theme", value)} />
          <FilterSelect label="Status" value={filters.status} options={["all", "Não iniciado", "Em andamento", "Concluído", "Recomendado"]} onChange={(value) => onFilterChange("status", value)} />
        </div>
      </section>
      <section className="grid gap-4 lg:grid-cols-4">
        {trackLabels.map((trackName) => {
          const trackContentCount = items.filter((item) => item.track === trackName).length;
          return (
            <button
              className={cn(
                "rounded-2xl border p-5 text-left transition hover:border-accent",
                selectedTrack === trackName ? "border-accent bg-accent-soft/40" : "bg-surface",
              )}
              key={trackName}
              type="button"
              onClick={() => selectTrack(trackName)}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Trilha</p>
              <h2 className="mt-3 text-base font-semibold text-text">{trackName}</h2>
              <p className="mt-3 text-sm text-text-soft">{trackContentCount} conteúdo{trackContentCount === 1 ? "" : "s"}</p>
            </button>
          );
        })}
      </section>
      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <NotebookTabs aria-hidden="true" className="size-4 text-accent" />
            Cursos da trilha
          </div>
          <div className="mt-4 grid gap-3">
            {courseNames.map((course) => {
              const totalContents = trackItems.filter((item) => item.module === course).length;
              const visibleContents = filteredTrackItems.filter((item) => item.module === course).length;
              return (
                <button
                  className={cn(
                    "rounded-2xl border p-4 text-left transition hover:border-accent",
                    selectedCourse === course ? "border-accent bg-accent-soft/40" : "bg-surface-soft",
                  )}
                  key={course}
                  type="button"
                  onClick={() => selectCourse(course)}
                >
                  <p className="text-sm font-semibold text-text">{course}</p>
                  <p className="mt-2 text-sm text-text-soft">
                    {visibleContents}/{totalContents} conteúdo{totalContents === 1 ? "" : "s"} visível{visibleContents === 1 ? "" : "s"}
                  </p>
                </button>
              );
            })}
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <Play aria-hidden="true" className="size-4 text-accent" />
            Conteúdos do curso
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {courseContents.length > 0 ? (
              courseContents.map((resource) => (
                <button
                  className="text-left"
                  key={resource.id}
                  type="button"
                  onClick={() => {
                    if (resource.type === "Vídeo") {
                      openLesson(resource);
                      return;
                    }

                    setOpenedLessonId(null);
                    onOpenPlayer(resource.id, resource.canOpenPlayer);
                  }}
                >
                  <ResourceCard
                    description={resource.description}
                    duration={resource.duration}
                    imageAlt={`Aula em vídeo sobre ${resource.title}`}
                    imageSrc={resource.id === "contexto-agentes" ? videoThumbnail2 : resource.id === "design-system" ? videoThumbnail3 : undefined}
                    progress={`${resource.progress}%`}
                    relatedGap={resource.relatedGap}
                    title={resource.title}
                    type={resource.type}
                  />
                </button>
              ))
            ) : (
              <p className="rounded-2xl border border-dashed bg-surface-soft px-4 py-4 text-sm text-text-muted">Nenhum conteúdo encontrado com os filtros atuais.</p>
            )}
          </div>
        </article>
      </section>
      <section className="grid gap-4 xl:grid-cols-[1fr_0.8fr]">
        {selectedResource ? (
          <article className="rounded-2xl border bg-surface p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Conteúdo selecionado</p>
                <h2 className="mt-3 text-2xl font-semibold text-text">{selectedResource.title}</h2>
              </div>
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{selectedResource.status}</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-text-soft">{selectedResource.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-text-muted">
              <span>{selectedResource.type}</span>
              <span>{selectedResource.duration}</span>
              <span>{selectedResource.track}</span>
            </div>
            {selectedResource.type === "Projeto" ? (
              <div className="mt-5 rounded-2xl border bg-bg-elevated p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-text">
                  <GitBranch aria-hidden="true" className="size-4 text-accent" />
                  Entrega de portfólio
                </div>
                <div className="mt-4 grid gap-3">
                  {getProjectDeliverables(selectedResource).map((deliverable) => (
                    <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={deliverable}>
                      {deliverable}
                    </p>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={() => onMarkComplete(selectedResource.id)}>
                    <CheckCircle2 aria-hidden="true" className="size-4" />
                    Marcar projeto como entregue
                  </button>
                  <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={onOpenDiary}>
                    <FileText aria-hidden="true" className="size-4" />
                    Registrar no Diário de IA
                  </button>
                </div>
              </div>
            ) : selectedResource.type === "Defesa" ? (
              <div className="mt-5 rounded-2xl border bg-bg-elevated p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-text">
                  <Mic aria-hidden="true" className="size-4 text-accent" />
                  Perguntas da defesa
                </div>
                <div className="mt-4 grid gap-3">
                  {getSocraticQuestions(selectedResource).map((question) => (
                    <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={question}>
                      {question}
                    </p>
                  ))}
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {getDefenseRubric().map((criterion) => (
                    <div className="rounded-xl border bg-surface-soft px-4 py-3" key={criterion.label}>
                      <p className="text-sm font-semibold text-text">{criterion.label}</p>
                      <p className="mt-1 text-sm text-text-soft">{criterion.detail}</p>
                    </div>
                  ))}
                </div>
                <label className="mt-5 block">
                  <span className="text-sm font-medium text-text-soft">Resposta do aluno</span>
                  <textarea
                    className="mt-2 min-h-32 w-full rounded-2xl border bg-surface-inset p-4 text-sm text-text"
                    placeholder="Responda com suas palavras, citando o que você fez e como validou."
                  />
                </label>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={() => onMarkComplete(selectedResource.id)}>
                    <Send aria-hidden="true" className="size-4" />
                    Submeter defesa
                  </button>
                  <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={onOpenDiary}>
                    <FileText aria-hidden="true" className="size-4" />
                    Enviar ao Diário de IA
                  </button>
                </div>
              </div>
            ) : selectedResource.canOpenPlayer ? (
              <div className="mt-5 rounded-2xl border bg-bg-elevated p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Player simulado</p>
                    <p className="mt-2 text-lg font-semibold text-text">Reprodução guiada do recurso</p>
                  </div>
                  <button className="inline-flex min-h-10 items-center rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={() => onTogglePlayer(!playerPlaying)}>
                    {playerPlaying ? "Pausar" : "Reproduzir"}
                  </button>
                </div>
                <div className="mt-4 h-40 rounded-2xl bg-[radial-gradient(circle_at_50%_20%,hsl(var(--accent-soft)),transparent_35%),linear-gradient(135deg,hsl(var(--surface-raised)),hsl(var(--surface-inset)))]" />
                <div className="mt-4">
                  <div className="h-2 rounded-full bg-surface">
                    <div className="h-2 rounded-full bg-accent" style={{ width: `${playbackProgress}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-text-faint">{playbackProgress}% concluído</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button className="inline-flex min-h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={() => onMarkComplete(selectedResource.id)}>
                    Marcar como concluído
                  </button>
                  <button className="inline-flex min-h-10 items-center rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={onOpenDiary}>
                    Enviar ao Diário de IA
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border bg-bg-elevated p-5">
                <p className="text-sm text-text-soft">Este item não abre player, mas pode ser salvo, enviado ao Diário de IA ou usado como prompt de partida.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="inline-flex min-h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={() => onMarkComplete(selectedResource.id)}>
                    Marcar como concluído
                  </button>
                  <button className="inline-flex min-h-10 items-center rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={onOpenDiary}>
                    Enviar ao Diário de IA
                  </button>
                </div>
              </div>
            )}
          </article>
        ) : null}
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Meus Prompts</p>
              <h3 className="mt-2 text-xl font-semibold text-text">Prompts salvos para reutilização</h3>
            </div>
            <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-text-soft">{savedPrompts.length}</span>
          </div>
          <div className="mt-4 space-y-3">
            {savedPrompts.length > 0 ? (
              savedPrompts.map((prompt) => (
                <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={prompt}>
                  {prompt}
                </p>
              ))
            ) : (
              <p className="rounded-xl border border-dashed bg-surface-soft px-4 py-4 text-sm text-text-muted">Nenhum prompt salvo ainda.</p>
            )}
          </div>
        </article>
        {starterPromptGroups.map((group) => (
          <article className="rounded-2xl border bg-surface p-6" key={group.title}>
            <div className="flex items-center gap-2 text-sm font-semibold text-text">
              <BookMarked aria-hidden="true" className="size-4 text-accent" />
              {group.title}
            </div>
            <div className="mt-4 space-y-3">
              {group.prompts.map((prompt) => (
                <div className="rounded-2xl border bg-surface-soft p-4" key={prompt}>
                  <p className="text-sm leading-6 text-text-soft">{prompt}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button className="inline-flex min-h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={() => onSavePrompt(prompt)}>
                      Salvar em Meus Prompts
                    </button>
                    <button className="inline-flex min-h-10 items-center rounded-lg border border-stroke-strong bg-surface px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={() => onSendPrompt(prompt)}>
                      Enviar ao Diário de IA
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function DefenseFlow({
  completedEvidenceCount,
  diaryState,
  gateState,
  learningProfile,
  submittedEvidenceLabels,
  onDominateGate,
  onResultChange,
  onNotify,
}: {
  completedEvidenceCount: number;
  diaryState: DiaryState;
  gateState: GateState;
  learningProfile: string;
  submittedEvidenceLabels: string[];
  onDominateGate: () => void;
  onResultChange: (snapshot: DefenseSnapshot | null) => void;
  onNotify: (message: string) => void;
}): JSX.Element {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [waveTick, setWaveTick] = useState(0);
  const [transcription, setTranscription] = useState("");
  const [correction, setCorrection] = useState("");
  const [fallbackAnswer, setFallbackAnswer] = useState("");
  const [analysis, setAnalysis] = useState<{
    verdict: string;
    strengths: string[];
    gap: string;
    nextAction: string;
  } | null>(null);
  const [retryReady, setRetryReady] = useState(false);
  const [attemptHistory, setAttemptHistory] = useState<string[]>([]);

  const question = useMemo(() => getDefenseQuestion(learningProfile), [learningProfile]);
  const canSubmit = diaryState !== "Incompleto";

  useEffect(() => {
    if (!isRecording) {
      return;
    }

    const interval = window.setInterval(() => {
      setRecordingSeconds((current) => current + 1);
      setWaveTick((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRecording]);

  function startRecording(): void {
    setIsRecording(true);
    setRecordingSeconds(0);
    setWaveTick(0);
    setTranscription("");
    setCorrection("");
    onNotify("Gravação simulada iniciada.");
  }

  function stopRecording(): void {
    setIsRecording(false);
    setTranscription(getDefenseTranscription(question, learningProfile));
    onNotify("Transcrição gerada.");
  }

  function handleRetry(): void {
    setRetryReady(true);
    setAnalysis(null);
    onResultChange(null);
    setAttemptHistory((current) => [`Tentativa ${current.length + 1}: revisão após retorno`, ...current]);
    onNotify("Nova tentativa registrada para revisão.");
  }

  function submitDefense(): void {
    if (!canSubmit) {
      onNotify("Marque o Diário de IA como pronto para continuar.");
      return;
    }

    if (fallbackAnswer.trim().length > 0) {
      setTranscription(fallbackAnswer);
    }

    if (retryReady) {
      setRetryReady(false);
      setAnalysis({
        verdict: "Aprovado",
        strengths: ["Você conectou o hook ao risco que ele reduz.", "A explicação ficou rastreável e defensável."],
        gap: "Nenhuma lacuna crítica no fluxo principal.",
        nextAction: "Gate dominado e perfil de evidências atualizado.",
      });
      onResultChange({
        verdict: "Aprovado",
        gap: "Nenhuma lacuna crítica no fluxo principal.",
        nextAction: "Gate dominado e perfil de evidências atualizado.",
      });
      setAttemptHistory((current) => ["Tentativa final: defesa aprovada", ...current]);
      onDominateGate();
      onNotify("Defesa aprovada. Gate dominado.");
      return;
    }

    setRetryReady(false);
    setAnalysis({
      verdict: "Análise parcial",
      strengths: ["Você explicou o fluxo principal.", "A resposta está ligada ao artefato do módulo."],
      gap: "Ainda falta conectar o risco reduzido ao exemplo concreto que justifica o hook.",
      nextAction: "Tentar novamente usando um caso de borda ou falha evitada.",
    });
    onResultChange({
      verdict: "Análise parcial",
      gap: "Ainda falta conectar o risco reduzido ao exemplo concreto que justifica o hook.",
      nextAction: "Tentar novamente usando um caso de borda ou falha evitada.",
    });
    setAttemptHistory((current) => ["Tentativa inicial: análise parcial", ...current]);
    onNotify("Análise parcial gerada.");
  }

  function blockPaste(event: ClipboardEvent<HTMLTextAreaElement>): void {
    event.preventDefault();
    onNotify("Esta etapa avalia sua explicação. Escreva com suas palavras ou grave sua resposta.");
  }

  const bars = Array.from({ length: 12 }, (_, index) => {
    const baseHeight = 14 + ((index + waveTick) % 5) * 10;
    return baseHeight;
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="grid gap-4">
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Defesa Socrática</p>
          <h1 className="mt-3 text-3xl font-semibold text-text">Defenda uma decisão usando o próprio artefato como evidência.</h1>
          <p className="mt-4 text-sm leading-6 text-text-soft">A atividade mostra contexto do módulo, estado do gate, evidência já produzida, lacunas abertas e o perfil de aprendizagem atual.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <GateStatusBadge status={gateState} />
            <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-text-soft">{learningProfile}</span>
            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{diaryState}</span>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <MiniInfo label="Evidências submetidas" value={`${completedEvidenceCount}`} />
            <MiniInfo label="Tentativas" value={`${attemptHistory.length}`} />
            <MiniInfo label="Status" value={analysis?.verdict ?? "Em preparação"} />
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <NotebookTabs aria-hidden="true" className="size-4 text-accent" />
            Evidência submetida
          </div>
          <div className="mt-4 grid gap-3">
            {submittedEvidenceLabels.length > 0 ? (
              submittedEvidenceLabels.map((item) => (
                <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={item}>
                  {item}
                </p>
              ))
            ) : (
              [
                "Checklist do ambiente concluído",
                "Hook de qualidade escolhido",
                "Skill do ambiente explicada",
                "Plugin simulado conectado",
                "Diário de IA pronto",
              ].map((item) => (
                <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={item}>
                  {item}
                </p>
              ))
            )}
          </div>
          <div className="mt-5 rounded-2xl border bg-bg-elevated p-4">
            <p className="text-sm font-semibold text-text">Lacunas abertas</p>
            <div className="mt-3 space-y-3">
              {openGaps.slice(0, 3).map((gap) => (
                <div className="rounded-xl border bg-surface-soft px-4 py-3" key={`${gap.origin}-${gap.capability}`}>
                  <p className="text-xs uppercase tracking-[0.18em] text-text-muted">{gap.origin}</p>
                  <p className="mt-1 text-sm font-semibold text-text">{gap.capability}</p>
                  <p className="mt-1 text-sm text-text-soft">{gap.nextAction}</p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>
      <section className="grid gap-4">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Pergunta Socrática</p>
              <h2 className="mt-3 text-2xl font-semibold text-text">{question.prompt}</h2>
            </div>
            <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-text-soft">Uma pergunta por vez</span>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border bg-bg-elevated p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-text">
                  <Mic aria-hidden="true" className="size-4 text-accent" />
                  Áudio da defesa
                </div>
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <Timer aria-hidden="true" className="size-4" />
                  {recordingSeconds}s
                </div>
              </div>
              <div className="mt-5 flex h-24 items-end gap-2 rounded-2xl border bg-surface px-4 py-5">
                {bars.map((height, index) => (
                  <span
                    className={cn("w-2 rounded-full transition-all", isRecording ? "bg-accent" : "bg-surface-raised")}
                    key={index}
                    style={{ height: `${height}px` }}
                  />
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button className="inline-flex min-h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={isRecording ? stopRecording : startRecording}>
                  {isRecording ? "Parar gravação" : "Iniciar gravação"}
                </button>
                <button className="inline-flex min-h-10 items-center rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={() => setTranscription(getDefenseTranscription(question, learningProfile))}>
                  Gerar transcrição
                </button>
              </div>
            </article>
            <label className="block">
              <span className="text-sm font-medium text-text-soft">Escrita de defesa</span>
              <textarea
                className="mt-2 min-h-36 w-full rounded-2xl border bg-surface-inset p-4 text-sm text-text"
                onChange={(event) => setFallbackAnswer(event.target.value)}
                onPaste={blockPaste}
                placeholder="Escreva a sua defesa com suas palavras."
                value={fallbackAnswer}
              />
            </label>
          </div>
          <div className="mt-5 grid gap-4">
            <div>
              <span className="text-sm font-medium text-text-soft">Transcrição gerada</span>
              <textarea
                className="mt-2 min-h-28 w-full rounded-2xl border bg-surface-inset p-4 text-sm text-text"
                readOnly
                value={transcription}
              />
            </div>
            <div>
              <span className="text-sm font-medium text-text-soft">Correção do aluno</span>
              <textarea
                className="mt-2 min-h-24 w-full rounded-2xl border bg-surface-inset p-4 text-sm text-text"
                onChange={(event) => setCorrection(event.target.value)}
                placeholder="Corrija a transcrição se necessário."
                value={correction}
              />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50" disabled={!canSubmit} type="button" onClick={submitDefense}>
              <Send aria-hidden="true" className="size-4" />
              Submeter defesa
            </button>
            {retryReady ? (
              <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={handleRetry}>
                <RefreshCw aria-hidden="true" className="size-4" />
                Tentar novamente
              </button>
            ) : null}
          </div>
          {!canSubmit ? (
            <p className="mt-4 rounded-xl border border-dashed bg-surface-soft px-4 py-3 text-sm text-text-muted">Marque o Diário de IA como pronto para liberar a submissão da defesa.</p>
          ) : null}
        </article>
        {analysis ? (
          <article className="rounded-2xl border bg-surface p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold text-text">{analysis.verdict}</h3>
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">Feedback gerado</span>
            </div>
            <div className="mt-4 space-y-3">
              {analysis.strengths.map((item) => (
                <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={item}>
                  {item}
                </p>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border bg-bg-elevated p-4">
              <p className="text-sm font-semibold text-text">Lacuna</p>
              <p className="mt-2 text-sm text-text-soft">{analysis.gap}</p>
            </div>
            <p className="mt-4 text-sm text-text-soft">{analysis.nextAction}</p>
          </article>
        ) : null}
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <Activity aria-hidden="true" className="size-4 text-accent" />
            Histórico de tentativas
          </div>
          <div className="mt-4 space-y-3">
            {attemptHistory.length > 0 ? (
              attemptHistory.map((entry) => (
                <p className="rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={entry}>
                  {entry}
                </p>
              ))
            ) : (
              <p className="rounded-xl border border-dashed bg-surface-soft px-4 py-3 text-sm text-text-muted">Nenhuma tentativa registrada ainda.</p>
            )}
          </div>
        </article>
      </section>
    </div>
  );
}

function EvidenceFlow({
  persona,
  track,
  diaryState,
  libraryItems,
  completedChecklistCount,
  savedPrompts,
  defenseSnapshot,
  timelineEntries,
  onGoToDefense,
  onOpenDiary,
  onNotify,
}: {
  persona: Persona | null;
  track: Track;
  diaryState: DiaryState;
  libraryItems: LibraryResource[];
  completedChecklistCount: number;
  savedPrompts: string[];
  defenseSnapshot: DefenseSnapshot | null;
  timelineEntries: TimelineEntry[];
  onGoToDefense: () => void;
  onOpenDiary: () => void;
  onNotify: (message: string) => void;
}): JSX.Element {
  const acceptedResources = libraryItems.filter((item) => item.status === "Concluído").length;
  const evidenceTracks: Track[] = [
    "Programação com IA desde o primeiro dia",
    "Engenharia de Software Moderna",
    "Arquitetura de Software Aplicada",
    "IA para Engenharia de Software",
  ];
  const groupedEvidenceProjects = evidenceTracks.map((trackName) => ({
    track: trackName,
    projects: evidenceProjectsByTrack.filter((item) => item.track === trackName),
  }));
  const demonstratedDomains = [
    completedChecklistCount > 0 ? "Ambiente de engenharia" : null,
    diaryState !== "Incompleto" ? "Uso responsável de IA" : null,
    defenseSnapshot?.verdict === "Aprovado" ? "Defesa socrática" : null,
    acceptedResources > 0 ? "Biblioteca aplicada" : null,
  ].filter((item): item is string => item !== null);
  const trustSignals = [
    "Cada evidência aponta para o mesmo módulo obrigatório.",
    "A linha do tempo registra a progressão, não só o estado final.",
    "Os artefatos aceitos mostram validação, não apenas consumo.",
  ];
  const moduleEvidenceCards = [
    {
      label: "Módulo obrigatório",
      value: `${completedChecklistCount}/8 itens`,
      detail: "Checklist, hooks, plugins e segurança formam a base da evidência.",
    },
    {
      label: "Diário de IA",
      value: diaryState,
      detail: "O diário só entra como evidência quando sai do estado incompleto.",
    },
    {
      label: "Defesa socrática",
      value: defenseSnapshot?.verdict ?? "Sem submissão",
      detail: defenseSnapshot ? defenseSnapshot.nextAction : "Ainda não houve decisão registrada.",
    },
    {
      label: "Biblioteca aplicada",
      value: `${acceptedResources} concluídos`,
      detail: `${savedPrompts.length} prompts salvos ajudam a reutilizar raciocínio útil.`,
    },
  ];

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Evidências</p>
          <h1 className="mt-3 text-3xl font-semibold text-text">Portfólio vivo do aluno.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-text-soft">A tela consolida o que foi demonstrado, o que ainda falta provar e qual foi a última decisão validada na jornada.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MiniInfo label="Domínios demonstrados" value={`${demonstratedDomains.length}`} />
            <MiniInfo label="Gates fechados" value={persona?.state === "Dominado" ? "1" : "0"} />
            <MiniInfo label="Lacunas abertas" value={`${openGaps.length}`} />
            <MiniInfo label="Recursos aplicados" value={`${acceptedResources}`} />
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <Shield aria-hidden="true" className="size-4 text-accent" />
            Resumo do aluno
          </div>
          {persona ? (
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl border bg-surface-soft p-4">
                <p className="text-2xl font-semibold text-text">{persona.name}</p>
                <p className="mt-1 text-sm text-text-muted">{persona.profile}</p>
                <p className="mt-3 text-sm text-text-soft">{persona.goal}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <GateStatusBadge status={persona.state} />
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{track}</span>
                <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-text-soft">{diaryState}</span>
              </div>
              <div className="rounded-2xl border bg-bg-elevated p-4">
                <p className="text-sm font-semibold text-text">Lacuna principal</p>
                <p className="mt-2 text-sm text-text-soft">{persona.gap}</p>
              </div>
            </div>
          ) : null}
        </article>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        {moduleEvidenceCards.map((card) => (
          <article className="rounded-2xl border bg-surface p-6" key={card.label}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">{card.label}</p>
            <h2 className="mt-3 text-2xl font-semibold text-text">{card.value}</h2>
            <p className="mt-3 text-sm leading-6 text-text-soft">{card.detail}</p>
          </article>
        ))}
      </section>
      <section className="grid gap-4">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <GitBranch aria-hidden="true" className="size-4 text-accent" />
            Evidências por trilha
          </div>
          <div className="mt-4 space-y-4">
            {groupedEvidenceProjects.map((group) => (
              <article className="rounded-2xl border bg-surface-soft p-4" key={group.track}>
                <p className="text-sm font-semibold text-text">{group.track}</p>
                <div className="mt-3 space-y-3">
                  {group.projects.map((project) => (
                    <article className="rounded-xl border bg-bg p-3 text-sm text-text-soft" key={project.projectName}>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-text">{project.projectName}</p>
                        <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-strong">{project.status}</span>
                        <span className="rounded-full bg-surface-soft px-2 py-0.5 text-xs font-semibold text-text">{project.language}</span>
                      </div>
                      <p className="mt-2 text-xs text-text-muted">{project.description}</p>
                      <div className="mt-3 space-y-2 text-xs">
                        <div>
                          <p className="font-semibold text-text">Tipo de projeto</p>
                          <p>{project.projectType}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-text">Ferramentas utilizadas</p>
                          <p>{project.toolsUsed}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-text">Funcionalidades implementadas</p>
                          <p>{project.implementedFeatures.join(", ")}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-text">Desafios enfrentados</p>
                          <p>{project.challenges.join(", ")}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-text">Soluções adotadas</p>
                          <p>{project.solutions.join(", ")}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-text">Resultados alcançados</p>
                          <p>{project.results}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-text">Aprendizados obtidos</p>
                          <p>{project.learnings}</p>
                        </div>
                      </div>
                      <a
                        className="mt-3 inline-flex text-xs font-semibold text-accent"
                        href={project.githubUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Ver no GitHub
                      </a>
                    </article>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </article>
      </section>
      <section className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <NotebookTabs aria-hidden="true" className="size-4 text-accent" />
            Linha do tempo
          </div>
          <div className="mt-4 space-y-5">
            {timelineEntries.map((entry) => (
              <TimelineEvent description={entry.description} key={`${entry.time}-${entry.title}`} time={entry.time} title={entry.title} />
            ))}
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <FileText aria-hidden="true" className="size-4 text-accent" />
            Artefatos e confiança
          </div>
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border bg-surface-soft px-4 py-3">
              <p className="text-sm font-semibold text-text">Artefatos aceitos</p>
              <p className="mt-1 text-sm text-text-soft">{acceptedResources} recursos concluídos, {savedPrompts.length} prompts salvos e {completedChecklistCount} itens do módulo marcados.</p>
            </div>
            {trustSignals.map((signal) => (
              <div className="rounded-2xl border bg-surface-soft px-4 py-3 text-sm text-text-soft" key={signal}>
                {signal}
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text"
              href="https://github.com/amandadiasdev"
              rel="noreferrer"
              target="_blank"
            >
              <GitBranch aria-hidden="true" className="size-4" />
              Repositório do perfil
            </a>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={onGoToDefense}>
              <Link2 aria-hidden="true" className="size-4" />
              Ir para defesa
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={onOpenDiary}>
              <BookOpen aria-hidden="true" className="size-4" />
              Abrir diário
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={() => onNotify("Transcrição simulada copiada para o pacote de evidências.")}>
              <FileText aria-hidden="true" className="size-4" />
              Transcrição
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={() => onNotify("Pacote de evidências compartilhado de forma simulada.")}>
              <Share2 aria-hidden="true" className="size-4" />
              Compartilhar
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}

function CommunityFlow({
  onNotify,
  onOpenDiary,
}: {
  onNotify: (message: string) => void;
  onOpenDiary: () => void;
}): JSX.Element {
  const reactionOptions = ["👍", "👏", "🔥", "🎯", "🤝"];
  const [communitySearchTerm, setCommunitySearchTerm] = useState("");
  const [openReactionPost, setOpenReactionPost] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, ReplyDraftState>>(() =>
    Object.fromEntries(
      communityPosts.map((post) => [
        post.id,
        {
          text: "",
          attachment: {
            kind: null,
            name: null,
          },
        },
      ]),
    ),
  );
  const [forumReplies, setForumReplies] = useState<Record<string, ForumReply[]>>(() =>
    Object.fromEntries(communityPosts.map((post) => [post.id, []])),
  );
  const normalizedSearchTerm = communitySearchTerm.trim().toLowerCase();
  const searchablePosts = communityPosts.filter((post) => {
    const searchable = `${post.title} ${post.summary} ${post.author} ${post.track} ${post.category} ${post.tags.join(" ")}`.toLowerCase();
    return normalizedSearchTerm === "" || searchable.includes(normalizedSearchTerm);
  });

  function updateDraft(postId: string, text: string): void {
    setReplyDrafts((current) => ({
      ...current,
      [postId]: {
        ...current[postId],
        text,
      },
    }));
  }

  function selectAttachment(postId: string, event: ChangeEvent<HTMLInputElement>, kind: "audio" | "imagem"): void {
    const file = event.target.files?.[0];
    if (!file) return;

    setReplyDrafts((current) => ({
      ...current,
      [postId]: {
        ...current[postId],
        attachment: {
          kind,
          name: file.name,
        },
      },
    }));
  }

  function addReactionEmoji(emoji: string): void {
    setOpenReactionPost(null);
    onNotify(`Reação registrada com ${emoji}.`);
  }

  function sendForumReply(postId: string, kind: "texto" | "audio" | "imagem"): void {
    const draft = replyDrafts[postId];
    if (!draft) return;

    if (kind === "texto" && draft.text.trim() === "") {
      onNotify("Escreva uma mensagem antes de responder.");
      return;
    }
    if (kind !== "texto" && !draft.attachment.name) {
      onNotify("Selecione um arquivo de mídia antes de enviar.");
      return;
    }

    const newReply: ForumReply = {
      id: `reply-${postId}-${Date.now()}`,
      author: "Você",
      message: kind === "texto" ? draft.text.trim() : `Resposta com ${kind}.`,
      type: kind,
      attachmentName: draft.attachment.name ?? undefined,
      postedAt: "Agora",
    };

    setForumReplies((current) => ({
      ...current,
      [postId]: [newReply, ...current[postId]],
    }));
    setReplyDrafts((current) => ({
      ...current,
      [postId]: {
        text: "",
        attachment: {
          kind: null,
          name: null,
        },
      },
    }));
    onNotify("Resposta publicada no fórum.");
  }

    return (
  <div className="grid gap-6">
      <section>
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Comunidade</p>
        </article>
      </section>
      <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <Search aria-hidden="true" className="size-4 text-accent" />
            Últimos posts da comunidade
          </div>
          <label className="mt-4 block">
            <span className="text-sm font-medium text-text-soft">Buscar por palavra-chave</span>
            <input
              className="mt-2 w-full rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              onChange={(event) => setCommunitySearchTerm(event.target.value)}
              placeholder="Procure por tema, autor, trilha, tag..."
              type="text"
              value={communitySearchTerm}
            />
          </label>
          <div className="mt-4 space-y-3">
            {searchablePosts.length > 0 ? (
              searchablePosts.map((post) => (
                <article className="rounded-2xl border bg-surface-soft px-4 py-3" key={post.id}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-text">{post.title}</p>
                    <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{post.category}</span>
                  </div>
                  <p className="mt-2 text-xs text-text-soft">{post.summary}</p>
                  <p className="mt-2 text-xs text-text-muted">
                    {post.author} • {post.track} • {post.publishedAt}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span className="rounded-full bg-bg px-3 py-1 text-xs font-semibold text-text-muted" key={`${post.id}-${tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="relative">
                      <textarea
                        className="w-full rounded-xl border bg-surface px-4 py-3 pr-28 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
                        onChange={(event) => updateDraft(post.id, event.target.value)}
                        placeholder="Resposta em texto"
                        value={replyDrafts[post.id]?.text ?? ""}
                      />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <div className="relative">
                        <button
                          aria-label="Reagir com emoji"
                          className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft hover:text-text"
                          type="button"
                          onClick={() => setOpenReactionPost(openReactionPost === post.id ? null : post.id)}
                        >
                          🤚
                        </button>
                        {openReactionPost === post.id ? (
                          <div className="absolute right-0 top-[-2.75rem] z-20 flex items-center gap-2 rounded-xl border bg-bg p-2 shadow-sm">
                            {reactionOptions.map((reaction) => (
                              <button
                                className="rounded-full border border-stroke-strong bg-surface px-2 py-1 text-lg hover:bg-surface-soft"
                                key={`${post.id}-picker-${reaction}`}
                                type="button"
                                onClick={() => addReactionEmoji(reaction)}
                              >
                                {reaction}
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <label
                        aria-label="Anexar áudio"
                        className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft hover:text-text"
                        title="Anexar áudio"
                      >
                        <Mic aria-hidden="true" className="size-4" />
                        <input accept="audio/*" className="hidden" onChange={(event) => selectAttachment(post.id, event, "audio")} type="file" />
                      </label>
                      <label
                        aria-label="Anexar imagem"
                        className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft hover:text-text"
                        title="Anexar imagem"
                      >
                        <PlusCircle aria-hidden="true" className="size-4" />
                        <input accept="image/*" className="hidden" onChange={(event) => selectAttachment(post.id, event, "imagem")} type="file" />
                      </label>
                      <button
                        aria-label="Enviar resposta"
                        className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg bg-accent text-black hover:bg-accent-hover"
                        type="button"
                        onClick={() => {
                          const selectedKind = replyDrafts[post.id]?.attachment.kind;
                          if (selectedKind) {
                            sendForumReply(post.id, selectedKind);
                            return;
                          }
                          sendForumReply(post.id, "texto");
                        }}
                      >
                        <Send aria-hidden="true" className="size-4" />
                      </button>
                    </div>
                  </div>
                    {replyDrafts[post.id]?.attachment.name ? <p className="mt-2 text-xs text-text-muted">Anexo: {replyDrafts[post.id]?.attachment.name}</p> : null}
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-3 text-xs font-semibold text-text-soft hover:text-text"
                        href={post.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Fonte
                      </a>
                    </div>
                  </div>
                  {forumReplies[post.id] && forumReplies[post.id].length > 0 ? (
                    <div className="mt-3 space-y-2">
                      {forumReplies[post.id].map((reply) => (
                        <div className="rounded-xl border bg-bg px-3 py-2 text-sm text-text-soft" key={reply.id}>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <p className="font-semibold text-text">{reply.author}</p>
                            <p className="text-text-muted">{reply.postedAt}</p>
                          </div>
                          <p className="mt-1">{reply.message}</p>
                          {reply.attachmentName ? <p className="mt-1 text-xs text-text-muted">Anexo: {reply.attachmentName}</p> : null}
                          <p className="mt-1 text-xs text-text-muted">Tipo: {reply.type}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))
            ) : (
              <p className="rounded-2xl border border-dashed bg-surface-soft px-4 py-3 text-sm text-text-muted">Nenhum post encontrado para essa busca.</p>
            )}
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <UsersRound aria-hidden="true" className="size-4 text-accent" />
            Grupos do Discord
          </div>
          <div className="mt-4 space-y-3">
            {discordGroups.map((group) => (
              <article className="rounded-2xl border bg-surface-soft p-4" key={group.project}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-text">{group.project}</p>
                    <p className="mt-1 text-sm text-text-soft">{group.objective}</p>
                  </div>
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{group.members} membros</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-bg px-3 py-1 text-text-muted">{group.theme}</span>
                  <span className="rounded-full bg-bg px-3 py-1 text-text-muted">{group.level}</span>
                  <span className="rounded-full bg-bg px-3 py-1 text-text-muted">{group.track}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-text-soft">{group.approaches}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{group.category}</span>
                  <span className="inline-flex rounded-full bg-bg px-3 py-1 text-xs font-semibold text-text-muted">{group.track}</span>
                </div>
                <a className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" href={group.discordUrl} rel="noreferrer" target="_blank">
                  <MessageSquareText aria-hidden="true" className="size-4" />
                  Entrar no Discord
                </a>
              </article>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}

function BlogFlow(): JSX.Element {
  const articleResources = tutorialAndBlogResources.filter((resource) => resource.type === "Artigo");
  const transcriptResources = tutorialAndBlogResources.filter((resource) => resource.type === "Transcrição de live");

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Tutoriais e blog</p>
          <h1 className="mt-3 text-3xl font-semibold text-text">Materiais em texto e transcrições oficiais.</h1>
          <p className="mt-4 text-sm leading-6 text-text-soft">Selecione conteúdo por fonte para estudo rápido, sem depender de vídeo e sem poluição de feed.</p>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <FileText aria-hidden="true" className="size-4 text-accent" />
            Artigos
          </div>
          <div className="mt-4 space-y-3">
            {articleResources.map((resource) => (
              <a
                className="block rounded-2xl border bg-surface-soft px-4 py-3 text-sm text-text-soft transition hover:border-accent hover:text-text"
                href={resource.url}
                key={resource.title}
                rel="noreferrer"
                target="_blank"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-text">{resource.title}</p>
                  <span className="rounded-full bg-bg px-3 py-1 text-xs font-semibold text-text-muted">{resource.source}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-text-soft">{resource.summary}</p>
              </a>
            ))}
          </div>
        </article>
      </section>
      <section className="grid gap-4">
        <article className="rounded-2xl border bg-surface p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-text">
            <FileText aria-hidden="true" className="size-4 text-accent" />
            Transcrições em formato de blog
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {transcriptResources.map((resource) => (
              <a
                className="block rounded-2xl border bg-surface-soft p-5 text-sm text-text-soft transition hover:border-accent hover:text-text"
                href={resource.url}
                key={resource.title}
                rel="noreferrer"
                target="_blank"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-bg px-3 py-1 text-xs font-semibold text-text-muted">{resource.source}</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Post visual</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-text">{resource.title}</h3>
                <p className="mt-3 text-sm leading-6 text-text-soft">{resource.summary}</p>
                <div className="mt-5 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 rounded-2xl border bg-bg-elevated p-3">
                  <span className="rounded-xl bg-surface px-3 py-2 text-center text-xs font-semibold text-text-soft">Ideia</span>
                  <span className="text-center text-text-muted">→</span>
                  <span className="rounded-xl bg-surface px-3 py-2 text-center text-xs font-semibold text-text-soft">Decisão</span>
                  <span className="text-center text-text-muted">→</span>
                  <span className="rounded-xl bg-surface px-3 py-2 text-center text-xs font-semibold text-text-soft">Evidência</span>
                </div>
                <div className="mt-5 rounded-2xl border bg-bg-elevated p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Exemplo prático</p>
                  <p className="mt-2 text-sm leading-6 text-text-soft">Transforme um trecho da live em uma decisão pequena, teste com um caso real e registre a evidência no portfólio.</p>
                </div>
              </a>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}

function getDefenseQuestion(learningProfile: string): { prompt: string } {
  if (learningProfile === "Aprende por Conceito") {
    return { prompt: "Explique o modelo por trás do hook escolhido e o risco que ele reduz." };
  }
  if (learningProfile === "Aprende por Exemplo") {
    return { prompt: "Mostre um exemplo concreto de risco evitado pelo hook antes do commit." };
  }
  if (learningProfile === "Aprende por Explicação") {
    return { prompt: "Ensine para uma pessoa de equipe por que esse hook precisa rodar antes do commit." };
  }
  return { prompt: "Você escolheu um hook antes do commit. Que risco esse hook reduz?" };
}

function getDefenseTranscription(question: { prompt: string }, learningProfile: string): string {
  if (learningProfile === "Aprende por Explicação") {
    return `${question.prompt} Eu respondi que o hook reduz o risco de publicar código sem revisão e mantém o fluxo de mudança sob controle.`;
  }
  if (learningProfile === "Aprende por Conceito") {
    return `${question.prompt} O hook protege a base porque intercepta um erro frequente antes que ele entre no histórico.`;
  }
  return `${question.prompt} Expliquei que o hook reduz o risco de enviar código fraco para o repositório e força uma checagem rápida antes do commit.`;
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}): JSX.Element {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">{label}</span>
      <select
        className="min-h-11 w-full rounded-xl border bg-surface-soft px-3 text-sm text-text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option === "all" ? "Todos" : option}
          </option>
        ))}
      </select>
    </label>
  );
}

function MiniInfo({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface-soft p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">{label}</p>
      <p className="mt-2 text-2xl font-semibold tabular-nums text-text">{value}</p>
    </article>
  );
}

function HorizonCard({ name, summary, focus }: TrackPreview): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface-soft p-4">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-text">{name}</h3>
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{focus}</span>
      </div>
      <p className="mt-2 text-sm leading-6 text-text-soft">{summary}</p>
    </article>
  );
}

function ModuleCard({
  module,
  isSelected = false,
  onOpen,
}: {
  module: TrackModule;
  isSelected?: boolean;
  onOpen?: () => void;
}): JSX.Element {
  const cardContent = (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-text">{module.title}</p>
          <p className="mt-2 text-sm leading-6 text-text-soft">{module.objective}</p>
        </div>
        <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-text-soft">{module.state}</span>
      </div>
      <div className="mt-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Evidência</p>
          <p className="mt-1 text-sm text-text-soft">{module.evidenceType}</p>
        </div>
      </div>
      <div className="mt-4">
        <div className="h-2 rounded-full bg-surface">
          <div className="h-2 rounded-full bg-accent" style={{ width: module.progress }} />
        </div>
        <p className="mt-2 text-xs text-text-faint">{module.progress}</p>
      </div>
    </>
  );

  if (onOpen) {
    return (
      <button
        className={cn(
          "w-full rounded-2xl border p-4 text-left transition hover:border-accent",
          isSelected ? "border-accent bg-accent-soft/40" : module.highlighted ? "border-accent/40 bg-accent-soft/30" : "bg-surface-soft",
        )}
        type="button"
        onClick={onOpen}
      >
        {cardContent}
      </button>
    );
  }

  return (
    <article className={cn("rounded-2xl border p-4", module.highlighted ? "border-accent/40 bg-accent-soft/40" : "bg-surface-soft")}>
      {cardContent}
    </article>
  );
}

function CapabilityRow({
  label,
  levels,
  active,
  note,
}: {
  label: string;
  levels: string[];
  active: string;
  note: string;
}): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface-soft p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-medium text-text">{label}</p>
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{active}</span>
      </div>
      <p className="mt-2 text-sm text-text-soft">{note}</p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {levels.map((level) => (
          <span className={cn("rounded-lg px-3 py-2 text-center text-xs font-medium", level === active ? "bg-accent text-black" : "bg-surface text-text-muted")} key={level}>
            {level}
          </span>
        ))}
      </div>
    </article>
  );
}

function GapCard({
  origin,
  capability,
  resource,
  nextAction,
}: {
  origin: string;
  capability: string;
  resource: string;
  nextAction: string;
}): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface-soft p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">{origin}</p>
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{capability}</span>
      </div>
      <p className="mt-3 text-sm font-semibold text-text">{resource}</p>
      <p className="mt-2 text-sm leading-6 text-text-soft">{nextAction}</p>
    </article>
  );
}
