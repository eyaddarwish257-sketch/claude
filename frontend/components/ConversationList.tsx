import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Clock } from 'lucide-react'

interface Conversation {
  id: string
  user_name: string
  messages_count: number
  last_message: string
  created_at: string
}

export function ConversationList() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      user_name: 'Ahmed Hassan',
      messages_count: 5,
      last_message: 'How do I reset my password?',
      created_at: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      user_name: 'Sarah Johnson',
      messages_count: 3,
      last_message: 'Thank you for your help!',
      created_at: '2024-01-15T09:15:00Z'
    }
  ])

  useEffect(() => {
    fetch('/api/conversations')
      .then(res => res.json())
      .then(data => setConversations(data.conversations || []))
      .catch(() => {})
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Conversations</h2>

      <div className="space-y-4">
        {conversations.map((conv, index) => (
          <motion.div
            key={conv.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-card border border-border rounded-xl p-6 hover:bg-background transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{conv.user_name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{conv.last_message}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <span>{conv.messages_count} messages</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(conv.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
