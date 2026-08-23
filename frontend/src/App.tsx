import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { ChatWindow } from "./components/ChatWindow";
import { useConversations } from "./hooks/useConversations";

export default function App() {
  const {
    conversations,
    activeConversation,
    isSending,
    error,
    startNewConversation,
    selectConversation,
    deleteConversation,
    sendMessage
  } = useConversations();

  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-base-bg text-base-text">
      <Sidebar
        conversations={conversations}
        activeId={activeConversation?.id}
        onSelect={(id) => {
          selectConversation(id);
          setSidebarOpen(false);
        }}
        onNew={() => {
          startNewConversation();
          setSidebarOpen(false);
        }}
        onDelete={deleteConversation}
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <ChatWindow
        conversation={activeConversation}
        isSending={isSending}
        error={error}
        onSend={sendMessage}
        onOpenSidebar={() => setSidebarOpen(true)}
      />
    </div>
  );
}
