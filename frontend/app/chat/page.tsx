import { ChatWidget } from '@/components/ChatWidget'

export default function ChatPage() {
  return (
    <div className="relative">
      <ChatWidget />
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">AI Chat Widget</h1>
          <p className="text-muted-foreground mb-4">Click the chat button to start a conversation</p>
          <ChatWidget />
        </div>
      </div>
    </div>
  )
}
