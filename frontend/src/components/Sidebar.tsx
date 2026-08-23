import type { Conversation } from "../types";

interface SidebarProps {
  conversations: Conversation[];
  activeId: string | undefined;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  isOpen,
  onClose
}: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed z-30 flex h-full w-72 flex-col border-r border-base-border bg-base-panel transition-transform duration-200 md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-2 px-4 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
            S
          </div>
          <span className="text-lg font-semibold tracking-tight">Saber</span>
        </div>

        <div className="px-3">
          <button
            onClick={onNew}
            className="flex w-full items-center justify-center gap-2 rounded-xl2 border border-base-border bg-base-panelAlt px-3 py-2.5 text-sm font-medium text-base-text transition hover:border-accent/60 hover:bg-accent-soft"
          >
            <span className="text-base leading-none">+</span>
            Nova conversa
          </button>
        </div>

        <div className="mt-3 flex-1 overflow-y-auto px-2 pb-4">
          <p className="px-2 pb-2 pt-3 text-xs font-medium uppercase tracking-wide text-base-muted">
            Conversas
          </p>
          <ul className="flex flex-col gap-1">
            {conversations.map((conversation) => (
              <li key={conversation.id} className="group relative">
                <button
                  onClick={() => onSelect(conversation.id)}
                  className={`w-full truncate rounded-lg px-3 py-2 text-left text-sm transition ${
                    conversation.id === activeId
                      ? "bg-accent-soft text-base-text"
                      : "text-base-muted hover:bg-base-panelAlt hover:text-base-text"
                  }`}
                  title={conversation.title}
                >
                  {conversation.title}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(conversation.id);
                  }}
                  aria-label="Excluir conversa"
                  className="absolute right-1.5 top-1/2 hidden -translate-y-1/2 rounded-md px-1.5 py-1 text-xs text-base-muted hover:bg-base-border hover:text-base-text group-hover:block"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-base-border px-4 py-3 text-xs text-base-muted">
          Assistente de conhecimento geral — projeto escolar
        </div>
      </aside>
    </>
  );
}
