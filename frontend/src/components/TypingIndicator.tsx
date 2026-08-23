export function TypingIndicator() {
  return (
    <div className="flex justify-start gap-3 px-4 py-2">
      <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-accent-soft text-xs font-bold text-accent">
        S
      </div>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-base-border bg-base-panel px-4 py-3">
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-base-muted" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-base-muted" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-base-muted" />
      </div>
    </div>
  );
}
