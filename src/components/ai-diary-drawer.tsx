import { useEffect, useState } from "react";

import * as Dialog from "@radix-ui/react-dialog";
import { BadgeCheck, BookOpen, CheckCircle2, FileText, ShieldCheck, X } from "lucide-react";

import { cn } from "@/lib/utils";

export type DiaryState = "Incompleto" | "Pronto para defesa" | "Usado na defesa" | "Aceito como evidência";

type AiDiaryDrawerProps = {
  open: boolean;
  status: DiaryState;
  onStatusChange: (status: DiaryState) => void;
  onOpenChange: (open: boolean) => void;
};

const fields = [
  "O que pedi à IA",
  "Por que pedi",
  "O que aceitei",
  "O que rejeitei ou corrigi",
  "Como validei",
  "O que aprendi",
];

export function AiDiaryDrawer({ open, status, onStatusChange, onOpenChange }: AiDiaryDrawerProps): JSX.Element {
  const [entries, setEntries] = useState<Record<string, string>>({});
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [waveTick, setWaveTick] = useState(0);
  const [audioTranscription, setAudioTranscription] = useState("");

  function updateEntry(field: string, value: string): void {
    setEntries((current) => ({ ...current, [field]: value }));
  }

  function saveDraft(): void {
    onStatusChange("Incompleto");
  }

  function markReady(): void {
    onStatusChange("Pronto para defesa");
  }

  function useInDefense(): void {
    onStatusChange("Usado na defesa");
  }

  function acceptAsEvidence(): void {
    onStatusChange("Aceito como evidência");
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
    const filledFields = fields.filter((field) => (entries[field] ?? "").trim().length > 0).length;
    const baseText = filledFields > 0 ? "Registro no diário de IA:" : "Diário sem campos preenchidos.";
    setAudioTranscription(
      `${baseText} ${fields
        .map((field) => `${field}: ${entries[field] ?? ""}`)
        .join(" | ")}`.trim(),
    );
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
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <Dialog.Content className="fixed left-0 top-0 z-50 h-full w-full max-w-md overflow-y-auto border-r bg-bg-elevated p-6 shadow-2xl lg:left-64">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-xl font-semibold text-text">Diário de IA</Dialog.Title>
              <Dialog.Description className="mt-2 text-sm text-text-soft">
                O Diário de IA não avalia se você usou IA. Avalia se você manteve responsabilidade técnica.
              </Dialog.Description>
            </div>
            <Dialog.Close className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border bg-surface-soft text-text-soft hover:text-text">
              <X aria-hidden="true" className="size-4" />
              <span className="sr-only">Fechar Diário de IA</span>
            </Dialog.Close>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {(["Incompleto", "Pronto para defesa", "Usado na defesa", "Aceito como evidência"] as DiaryState[]).map((item) => (
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
                  status === item ? "bg-accent-soft text-accent-strong" : "bg-surface-soft text-text-muted",
                )}
                key={item}
              >
                {status === item ? <CheckCircle2 aria-hidden="true" className="size-3.5" /> : <FileText aria-hidden="true" className="size-3.5" />}
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 space-y-4">
            {fields.map((field) => (
              <label className="block" key={field}>
                <span className="text-sm font-medium text-text-soft">{field}</span>
                <textarea
                  className="mt-2 min-h-20 w-full resize-none rounded-xl border bg-surface-inset p-3 text-sm text-text"
                  value={entries[field] ?? ""}
                  onChange={(event) => updateEntry(field, event.target.value)}
                />
              </label>
            ))}
          </div>
          <section className="mt-6 rounded-2xl border bg-surface p-4">
            <p className="text-sm font-semibold text-text">Entrada por áudio</p>
            <div className="mt-4 flex items-center justify-between gap-2 text-sm text-text-soft">
              <span>Tempo: {recordingSeconds}s</span>
              <span className={isRecording ? "text-accent" : "text-text-muted"}>{isRecording ? "Gravando..." : "Parado"}</span>
            </div>
            <div className="mt-3 flex h-16 items-end gap-1 rounded-xl border bg-surface px-3 py-3">
              {bars.map((height, index) => (
                <span
                  className={cn("w-2 rounded-full transition-all", isRecording ? "bg-accent" : "bg-surface-raised")}
                  key={index}
                  style={{ height: `${height}px` }}
                />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                className="inline-flex min-h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover"
                type="button"
                onClick={isRecording ? stopRecording : startRecording}
              >
                {isRecording ? "Parar gravação" : "Iniciar gravação"}
              </button>
              <button
                className="inline-flex min-h-10 items-center rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text"
                type="button"
                onClick={generateTranscription}
              >
                Gerar transcrição
              </button>
            </div>
            <label className="mt-4 block">
              <span className="text-sm font-medium text-text-soft">Transcrição de áudio</span>
              <textarea
                className="mt-2 min-h-24 w-full rounded-xl border bg-surface-inset p-3 text-sm text-text"
                readOnly
                value={audioTranscription}
              />
            </label>
          </section>
          <div className="mt-6 grid gap-3">
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black hover:bg-accent-hover" type="button" onClick={saveDraft}>
              <BookOpen aria-hidden="true" className="size-4" />
              Salvar rascunho
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={markReady}>
              <ShieldCheck aria-hidden="true" className="size-4" />
              Marcar como pronto
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={useInDefense}>
              <CheckCircle2 aria-hidden="true" className="size-4" />
              Usar na defesa
            </button>
            <button className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stroke-strong bg-surface-soft px-4 text-sm font-semibold text-text-soft hover:text-text" type="button" onClick={acceptAsEvidence}>
              <BadgeCheck aria-hidden="true" className="size-4" />
              Aceitar como evidência
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
