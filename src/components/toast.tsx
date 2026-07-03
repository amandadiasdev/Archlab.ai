type ToastProps = {
  message: string;
};

export function Toast({ message }: ToastProps): JSX.Element {
  return <div className="fixed bottom-5 right-5 rounded-xl border bg-surface-raised px-4 py-3 text-sm text-text shadow-2xl">{message}</div>;
}
