import { type ComponentType, type FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, Lock, Mail, UserRound } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";

type Theme = "dark" | "light";
type AuthMode = "login" | "register";

type AuthExperienceProps = {
  mode: AuthMode;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onBackToPublic: () => void;
  onSubmit: () => void;
};

const copy = {
  login: {
    title: "Entrar na Archlab",
    description: "Acesse sua conta para continuar sua trilha, revisar evidências e retomar sua defesa.",
    action: "Entrar",
    hint: "Use o mesmo e-mail com que você assinou o Archlab.",
  },
  register: {
    title: "Criar conta na Archlab",
    description: "Abra sua conta para começar o diagnóstico, assinar o plano e entrar na experiência guiada.",
    action: "Criar conta",
    hint: "Você recebe acesso imediato ao ambiente público e ao fluxo guiado.",
  },
} as const;

export function AuthExperience({ mode, theme, onThemeChange, onBackToPublic, onSubmit }: AuthExperienceProps): JSX.Element {
  const [message, setMessage] = useState("");
  const content = copy[mode];

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (mode === "register") {
      onSubmit();
      return;
    }

    setMessage("Entrada simulada com sucesso.");
  }

  return (
    <main className="min-h-screen bg-bg text-text">
      <header className="border-b bg-bg/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[112rem] flex-wrap items-center justify-between gap-4 px-3 py-4 sm:px-4 lg:px-6">
          <BrandLogo />
          <div className="flex items-center gap-3">
            <button
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft transition hover:border-accent hover:text-text"
              type="button"
              onClick={onBackToPublic}
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Voltar ao início
            </button>
            <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
          </div>
        </div>
      </header>
      <section className="mx-auto grid w-full max-w-[112rem] gap-6 px-3 py-10 sm:px-4 lg:grid-cols-[1.05fr_0.95fr] lg:px-6">
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Archlab.ai</p>
          <h1 className="mt-4 text-4xl font-semibold text-text">{content.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-text-soft">{content.description}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <InfoCard
              icon={Mail}
              title="Fluxo de acesso"
              description="O login leva você para a área do aluno, com diagnóstico, trilhas e evidências."
            />
            <InfoCard
              icon={UserRound}
              title="Conta única"
              description="A conta concentra aprendizado, assinatura e histórico de progresso."
            />
            <InfoCard
              icon={Lock}
              title="Uso controlado"
              description="As ações continuam guiadas por evidência, revisão e defesa técnica."
            />
            <InfoCard
              icon={ArrowRight}
              title="Saída clara"
              description="A navegação volta ao início quando você quiser trocar de fluxo."
            />
          </div>
        </article>
        <article className="rounded-2xl border bg-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">{mode === "login" ? "Login" : "Cadastro"}</p>
          <h2 className="mt-4 text-3xl font-semibold text-text">{content.action}</h2>
          <p className="mt-3 text-sm leading-6 text-text-soft">{content.hint}</p>
          <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
            {mode === "register" ? (
              <label className="grid gap-2 text-sm font-medium text-text-soft">
                Nome completo
                <input className="min-h-11 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-text outline-none transition placeholder:text-text-muted focus:border-accent" placeholder="Seu nome" type="text" />
              </label>
            ) : null}
            <label className="grid gap-2 text-sm font-medium text-text-soft">
              E-mail
              <input className="min-h-11 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-text outline-none transition placeholder:text-text-muted focus:border-accent" placeholder="voce@exemplo.com" type="email" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-text-soft">
              Senha
              <input className="min-h-11 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-text outline-none transition placeholder:text-text-muted focus:border-accent" placeholder="••••••••" type="password" />
            </label>
            <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="submit">
              {content.action}
            </button>
          </form>
          {message ? <p className="mt-4 rounded-xl border bg-surface-soft px-4 py-3 text-sm text-text-soft">{message}</p> : null}
        </article>
      </section>
    </main>
  );
}

function InfoCard({
  icon: Icon,
  title,
  description,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface-soft p-4">
      <Icon className="size-5 text-accent" />
      <h3 className="mt-4 text-lg font-semibold text-text">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-text-soft">{description}</p>
    </article>
  );
}
