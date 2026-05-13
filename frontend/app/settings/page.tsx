import { DashboardLayout } from '@/components/DashboardLayout'
import { PricingPlans } from '@/app/settings/pricing'
import { motion } from 'framer-motion'
import { Settings as SettingsIcon, Bell, Palette, Key } from 'lucide-react'

export default function Settings() {
  return (
    <DashboardLayout>
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Settings</h2>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Key className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">API Keys</h3>
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-foreground">OpenRouter API Key</label>
              <input
                type="password"
                placeholder="sk-or-..."
                className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent outline-none"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Bell className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
            </div>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-foreground">Email notifications</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-foreground">Slack integration</span>
              </label>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Appearance</h3>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm">Light</button>
              <button className="px-4 py-2 bg-background border border-border text-foreground rounded-lg text-sm">Dark</button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <SettingsIcon className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">General</h3>
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-foreground">AI Model</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent outline-none">
                <option>Claude 3.5 Sonnet</option>
                <option>GPT-4</option>
                <option>Custom</option>
              </select>
            </div>
          </motion.div>
        </div>

        <div className="mt-8">
          <PricingPlans />
        </div>
      </div>
    </DashboardLayout>
  )
}
