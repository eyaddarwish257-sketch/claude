import { motion } from 'framer-motion'
import { LayoutDashboard, MessageSquare, BookOpen, Settings, Users, BarChart3 } from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: MessageSquare, label: 'Conversations', href: '/conversations' },
  { icon: BookOpen, label: 'Knowledge Base', href: '/knowledge' },
  { icon: Users, label: 'Team', href: '/team' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: Settings, label: 'Settings', href: '/settings' },
]

interface SidebarProps {
  onNavigate?: (href: string) => void
}

export function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex flex-col"
    >
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-foreground">AI Support</h1>
        <p className="text-sm text-muted-foreground mt-1">Customer Support Platform</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-background rounded-lg transition-colors"
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </a>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
            U
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">User</p>
            <p className="text-xs text-muted-foreground">Free Plan</p>
          </div>
        </div>
      </div>
    </motion.aside>
  )
}
