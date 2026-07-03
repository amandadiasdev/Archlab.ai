import { type ComponentType, type ReactNode, useEffect, useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, CircleDot, LayoutDashboard, ListChecks, LogIn, Play, Sparkles, Shield, Users } from "lucide-react";
import { motion } from "motion/react";

import videoThumbnail1 from "@/assets/1.png";
import { BrandLogo } from "@/components/brand-logo";
import { ResourceCard } from "@/components/resource-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Toast } from "@/components/toast";
import { cn } from "@/lib/utils";

type Theme = "dark" | "light";
type PublicPage = "inicio" | "precos" | "sobre";

type PublicExperienceProps = {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onOpenLogin: () => void;
  onOpenRegister: () => void;
  onSubscribe: () => void;
};

type Plan = {
  name: string;
  price: string;
  description: string;
  action: string;
  recommended?: boolean;
};

const navigation = [
  { key: "inicio", label: "Início" },
  { key: "precos", label: "Preços" },
  { key: "sobre", label: "Sobre Nós" },
] as const;

const plans: readonly Plan[] = [
  {
    name: "Básico mensal",
    price: "R$ 89/mês",
    description: "Trilhas, assistente socrático, comunidade e boletim semanal.",
    action: "Começar no básico",
  },
  {
    name: "Básico anual",
    price: "R$ 690/ano",
    description: "Equivalente a cerca de R$ 57/mês, com 36% de desconto.",
    action: "Economizar no anual",
  },
  {
    name: "Avançado mensal",
    price: "R$ 169/mês",
    description: "Plano recomendado com 4 revisões mensais com profissional sênior.",
    action: "Escolher recomendado",
    recommended: true,
  },
  {
    name: "Avançado anual",
    price: "R$ 1.390/ano",
    description: "Equivalente a cerca de R$ 116/mês, com 31% de desconto.",
    action: "Assinar avançado anual",
  },
  {
    name: "Pagamento por módulo",
    price: "R$ 49 a R$ 129",
    description: "Acesso permanente a um módulo específico sem assinatura.",
    action: "Ver módulos avulsos",
  },
] as const;

const howItWorks = [
  {
    icon: LayoutDashboard,
    title: "Diagnóstico adaptativo",
    description: "O plano inicial parte do momento real do aluno, não de um catálogo genérico.",
  },
  {
    icon: Sparkles,
    title: "Ambiente de Engenharia com IA",
    description: "Contexto, hooks, skills, plugins, prompts, testes e segurança formam a base.",
  },
  {
    icon: Shield,
    title: "Defesa Socrática",
    description: "A plataforma pede explicação, evidência e defesa, não só consumo de conteúdo.",
  },
  {
    icon: CircleDot,
    title: "Perfil de Evidências",
    description: "A evolução fica visível como portfólio vivo, com lacunas e domínios demonstrados.",
  },
] as const;

const aboutPoints = [
  "A IA já escreve código, então o diferencial está em saber o que pedir, como validar a entrega, como explicar compensações e como construir sistemas de qualidade.",
  "A Archlab.ai existe para formar profissionais que dirigem a IA como ferramenta de engenharia e depois provam seu entendimento com evidências.",
  "O produto favorece diagnóstico, prática, defesa e evidência, em vez de consumo passivo ou progressão genérica de curso.",
] as const;

export function PublicExperience({ theme, onThemeChange, onOpenLogin, onOpenRegister, onSubscribe }: PublicExperienceProps): JSX.Element {
  const [toast, setToast] = useState<string>("");

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  return (
    <main className="min-h-screen bg-bg text-text">
      <Header theme={theme} onOpenLogin={onOpenLogin} onOpenRegister={onOpenRegister} onThemeChange={onThemeChange} />
      <section className="mx-auto w-full max-w-[112rem] px-3 py-10 sm:px-4 lg:px-6">
        <HomePage onSubscribe={onSubscribe} onToast={setToast} />
      </section>
      {toast ? <Toast message={toast} /> : null}
    </main>
  );
}

function Header({
  theme,
  onThemeChange,
  onOpenLogin,
  onOpenRegister,
}: {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onOpenLogin: () => void;
  onOpenRegister: () => void;
}): JSX.Element {
  return (
    <header className="sticky top-0 z-20 border-b bg-bg/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[112rem] flex-wrap items-center justify-between gap-4 px-3 py-4 sm:px-4 lg:px-6">
        <BrandLogo />
        <div className="flex items-center gap-3">
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft transition hover:border-accent hover:text-text"
            type="button"
            onClick={onOpenLogin}
          >
            <LogIn aria-hidden="true" className="size-4" />
            Entrar
          </button>
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black transition hover:bg-accent-hover"
            type="button"
            onClick={onOpenRegister}
          >
            <ArrowRight aria-hidden="true" className="size-4" />
            Assinar
          </button>
          <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
        </div>
      </div>
    </header>
  );
}

function NavButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}): JSX.Element {
  return (
    <button
      className={cn(
        "inline-flex min-h-10 items-center rounded-lg px-4 text-sm font-medium transition",
        active ? "bg-surface text-text" : "text-text-muted hover:bg-surface-soft hover:text-text",
      )}
      type="button"
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function HomePage({ onSubscribe, onToast }: { onSubscribe: () => void; onToast: (message: string) => void }): JSX.Element {
  const recurringPlans = [plans[0], plans[2], plans[1], plans[3]];
  const modulePlan = plans[4];

  return (
    <div className="mx-auto max-w-7xl space-y-20">
      <section className="grid gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
        <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 12 }} transition={{ duration: 0.35 }}>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Archlab.ai</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight text-text">
            Domine desenvolvimento com IA entregando projetos reais.
          </h1>
          <div className="mt-6 grid max-w-4xl gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border bg-surface-soft p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-text-muted">Para dev experiente</p>
              <p className="mt-3 text-base leading-7 text-text-soft">
                Aprenda a programar usando IA no ciclo de desenvolvimento e criando projetos reais com entregas que viram portfólio.
              </p>
            </div>
            <div className="rounded-2xl border bg-surface-soft p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-text-muted">Para dev iniciante</p>
              <p className="mt-3 text-base leading-7 text-text-soft">
                Domine o desenvolvimento de software com IA e mude a forma como você trabalha, entregando muito mais rápido e com qualidade.
              </p>
            </div>
          </div>
          <div className="mt-8">
            <button
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-black hover:bg-accent-hover"
              type="button"
              onClick={() => {
                onToast("Assinatura do Archlab iniciada.");
                onSubscribe();
              }}
            >
              Assinar Archlab
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border bg-surface-soft px-4 py-2 text-sm font-medium text-text-soft">Diagnóstico adaptativo</span>
            <span className="rounded-full border bg-surface-soft px-4 py-2 text-sm font-medium text-text-soft">Defesa socrática</span>
            <span className="rounded-full border bg-surface-soft px-4 py-2 text-sm font-medium text-text-soft">Portfólio verificável</span>
          </div>
        </motion.div>
        <div className="overflow-hidden rounded-[2rem] border bg-surface p-4">
          <div className="rounded-[1.5rem] border bg-[linear-gradient(180deg,hsl(var(--surface-raised)),hsl(var(--surface-inset)))] p-4">
            <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
              <span>Visão geral do produto</span>
              <span>Ao vivo</span>
            </div>
            <div className="mt-4 grid gap-4">
              <div className="rounded-2xl border bg-bg p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-text">Diagnóstico</p>
                    <p className="mt-1 text-sm text-text-soft">Perfil, lacunas e próximo passo</p>
                  </div>
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">Adaptativo</span>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[1.75rem] border bg-surface">
                <div className="grid gap-4 p-4 sm:grid-cols-2">
                  <PreviewTile title="Ambiente de engenharia" description="Contexto, hooks, skills, plugins e testes como base." />
                  <PreviewTile title="Defesa socrática" description="A explicação precisa sustentar decisão e evidência." />
                  <PreviewTile title="Perfil de evidências" description="Cada avanço vira portfólio visível e verificável." />
                  <PreviewTile title="Trilha guiada" description="O próximo passo aparece com clareza antes do avanço." />
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="flex size-20 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white shadow-2xl">
                    <Play aria-hidden="true" className="size-9" />
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <HeroMetric label="Pilares" value="4" detail="Diagnóstico, prática, defesa e evidência." />
                <HeroMetric label="Fluxo" value="1" detail="Da assinatura até o portfólio." />
                <HeroMetric label="Entrega" value="Visível" detail="Progresso com prova e contexto." />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="space-y-4">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">O que você encontra</p>
          <h2 className="mt-4 text-3xl font-semibold text-text">Tudo em uma sequência curta, com leitura rápida e progressão clara.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {howItWorks.map((item) => (
            <HowItWorksCard description={item.description} icon={item.icon} key={item.title} title={item.title} />
          ))}
        </div>
      </section>
      <section className="space-y-8 rounded-[2rem] border bg-surface p-6 lg:p-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent-strong">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            Investimento
          </span>
          <h2 className="mt-5 text-4xl font-semibold text-text">Assinatura recorrente ou pagamento por módulo.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-text-soft">
            Escolha o plano ideal e comece sua jornada para dominar IA, software e arquitetura com o acompanhamento certo.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-4">
          {recurringPlans.map((plan, index) => (
            <article
              className={cn(
                "rounded-[2rem] border p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]",
                plan.recommended ? "border-accent/60 bg-[linear-gradient(180deg,hsl(var(--surface-raised)),hsl(var(--surface-inset)))]" : "bg-bg",
              )}
              key={plan.name}
            >
              {plan.recommended ? (
                <span className="inline-flex rounded-full bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-black">
                  Mais popular
                </span>
              ) : (
                <span className="inline-flex rounded-full border border-stroke-strong bg-surface-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
                  Assinatura recorrente
                </span>
              )}
              <h3 className="mt-5 text-2xl font-semibold text-text">{plan.name}</h3>
              <p className="mt-3 text-3xl font-semibold text-text">{plan.price}</p>
              <p className="mt-3 text-sm leading-6 text-text-soft">{plan.description}</p>
              <div className="mt-6 space-y-3">
                {index === 0 ? (
                  <>
                    <PlanBenefit text="Trilhas" />
                    <PlanBenefit text="Assistente socrático" />
                    <PlanBenefit text="Comunidade" />
                    <PlanBenefit text="Boletim semanal" />
                  </>
                ) : index === 1 ? (
                  <>
                    <PlanBenefit text="Tudo do mensal" />
                    <PlanBenefit text="Equivale a cerca de R$ 57 por mês" />
                    <PlanBenefit text="Desconto de 36%" />
                    <PlanBenefit text="Pagamento antecipado simplificado" />
                  </>
                ) : index === 2 ? (
                  <>
                    <PlanBenefit text="4 revisões por mês" />
                    <PlanBenefit text="Acompanhamento com profissional sênior" />
                    <PlanBenefit text="Prioridade nas defesas" />
                    <PlanBenefit text="Retorno focado em progresso" />
                  </>
                ) : (
                  <>
                    <PlanBenefit text="Tudo do avançado mensal" />
                    <PlanBenefit text="Equivale a cerca de R$ 116 por mês" />
                    <PlanBenefit text="Desconto de 31%" />
                    <PlanBenefit text="Planejamento de longo prazo" />
                  </>
                )}
              </div>
              <button
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-black hover:bg-accent-hover"
                type="button"
                onClick={() => {
                  onToast(`${plan.name}: assinatura iniciada.`);
                  onSubscribe();
                }}
              >
                Assinar agora
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
            </article>
          ))}
        </div>
        <div className="rounded-[1.5rem] border bg-bg-elevated p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Pagamento por módulo</p>
          <div className="mt-4 flex items-start gap-4">
            <div className="flex size-12 items-center justify-center rounded-2xl border bg-surface-soft">
              <BookOpen aria-hidden="true" className="size-5 text-accent" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-text">{modulePlan.name}</h3>
              <p className="mt-2 text-sm font-semibold text-accent-strong">{modulePlan.price}</p>
              <p className="mt-3 text-sm leading-6 text-text-soft">{modulePlan.description}</p>
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-text-soft">Se quiser um formato mais simples, também existe acesso por módulo avulso dentro da plataforma.</p>
      </section>
      <section className="grid gap-4">
        {aboutPoints.map((point) => (
          <p className="rounded-2xl border bg-surface p-4 text-sm leading-6 text-text-soft" key={point}>
            {point}
          </p>
        ))}
      </section>
    </div>
  );
}

function PricingPage({ onToast }: { onToast: (message: string) => void }): JSX.Element {
  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Preços</p>
          <h2 className="mt-4 text-4xl font-semibold text-text">Planos claros, sem checkout real.</h2>
        </div>
        <p className="max-w-xl text-sm text-text-soft">
          O objetivo aqui é comunicar a estrutura comercial do produto, não iniciar pagamento de verdade.
        </p>
      </div>
      <div className="mt-8 grid gap-4 xl:grid-cols-5">
        {plans.map((plan) => (
          <PlanCard
            action={plan.action}
            description={plan.description}
            key={plan.name}
            name={plan.name}
            onClick={() => onToast(`${plan.action}: retorno simulado.`)}
            price={plan.price}
            recommended={Boolean(plan.recommended)}
          />
        ))}
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <ResourceCard
          duration="12 min"
          imageAlt="Aula em vídeo sobre como montar contexto para agentes"
          imageSrc={videoThumbnail1}
          relatedGap="Entender a proposta do produto"
          title="Como montar contexto para agentes"
          type="Vídeo"
        />
        <ResourceCard duration="8 min" relatedGap="Registrar uso de IA com responsabilidade" title="Registro de uso de IA sem burocracia" type="Guia" />
      </div>
    </section>
  );
}

function AboutPage({ onNavigate }: { onNavigate: (page: PublicPage) => void }): JSX.Element {
  return (
    <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Sobre Nós</p>
        <h2 className="mt-4 max-w-xl text-4xl font-semibold text-text">Formamos profissionais que sabem dirigir IA para entregar software real.</h2>
        <div className="mt-6 space-y-4">
          {aboutPoints.map((point) => (
            <p className="rounded-2xl border bg-surface p-4 text-sm leading-6 text-text-soft" key={point}>
              {point}
            </p>
          ))}
        </div>
        <button
          className="mt-8 inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-black hover:bg-accent-hover"
          type="button"
          onClick={() => onNavigate("inicio")}
        >
          Voltar ao início
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
      <div className="grid gap-4">
        <AboutPanel title="O que defendemos" icon={CheckCircle2}>
          A IA já escreve código. O diferencial está em saber o que pedir, como validar a entrega, como explicar compensações e como sustentar decisões técnicas.
        </AboutPanel>
        <AboutPanel title="Como ensinamos" icon={ListChecks}>
          Diagnóstico, ambiente de engenharia com IA, defesa socrática e perfil de evidências formam o ciclo principal do produto.
        </AboutPanel>
        <AboutPanel title="Quem servimos" icon={Users}>
          Pessoas em formação e em atualização que querem usar IA de forma responsável, com evidência e sem perder controle técnico.
        </AboutPanel>
      </div>
    </section>
  );
}

function HeroMetric({ label, value, detail }: { label: string; value: string; detail: string }): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-text-muted">{label}</p>
      <p className="mt-4 text-2xl font-semibold text-text">{value}</p>
      <p className="mt-2 text-sm text-text-soft">{detail}</p>
    </article>
  );
}

function PreviewTile({ title, description }: { title: string; description: string }): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface p-4">
      <p className="text-sm font-semibold text-text">{title}</p>
      <p className="mt-2 text-sm text-text-soft">{description}</p>
    </article>
  );
}

function MiniStat({ value, label }: { value: string; label: string }): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface-soft p-4">
      <p className="text-2xl font-semibold tabular-nums text-text">{value}</p>
      <p className="mt-2 text-sm text-text-muted">{label}</p>
    </article>
  );
}

function PlanBenefit({ text }: { text: string }): JSX.Element {
  return (
    <div className="flex items-start gap-3 rounded-2xl border bg-surface-soft px-4 py-3">
      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 text-accent" />
      <p className="text-sm leading-6 text-text-soft">{text}</p>
    </div>
  );
}

function HowItWorksCard({
  icon: Icon,
  title,
  description,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface p-5">
      <Icon className="size-5 text-accent" />
      <h3 className="mt-4 text-lg font-semibold text-text">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-text-soft">{description}</p>
    </article>
  );
}

function PlanCard({
  name,
  price,
  description,
  action,
  recommended,
  onClick,
}: {
  name: string;
  price: string;
  description: string;
  action: string;
  recommended: boolean;
  onClick: () => void;
}): JSX.Element {
  return (
    <article className={cn("flex h-full flex-col rounded-2xl border bg-surface p-5", recommended ? "border-accent/60" : "")}>
      {recommended ? <span className="inline-flex w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">Recomendado</span> : null}
      <h3 className="mt-4 text-lg font-semibold text-text">{name}</h3>
      <p className="mt-3 text-3xl font-semibold tabular-nums text-text">{price}</p>
      <p className="mt-3 flex-1 text-sm leading-6 text-text-soft">{description}</p>
      <div className="mt-5 flex flex-1 flex-col gap-3">
        <button
          className={cn(
            "mt-auto inline-flex min-h-10 items-center justify-center rounded-lg px-4 text-sm font-semibold transition",
            recommended ? "bg-accent text-black hover:bg-accent-hover" : "border border-stroke-strong bg-surface-soft text-text-soft hover:text-text",
          )}
          type="button"
          onClick={onClick}
        >
          {action}
        </button>
      </div>
    </article>
  );
}

function AboutPanel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: ComponentType<{ className?: string }>;
  children: ReactNode;
}): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface p-5">
      <div className="flex items-center gap-3">
        <Icon className="size-5 text-accent" />
        <h3 className="text-lg font-semibold text-text">{title}</h3>
      </div>
      <p className="mt-3 text-sm leading-6 text-text-soft">{children}</p>
    </article>
  );
}
