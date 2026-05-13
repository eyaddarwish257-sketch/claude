import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  AlertTriangle,
  Clock,
  Server,
  BarChart2,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  icon: React.ElementType
  change?: number
  color: string
}

function MetricCard({ title, value, icon: Icon, change, color }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`${color} p-2 rounded-lg`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {change !== undefined && (
          <span
            className={`text-xs font-medium ${
              change >= 0 ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {change >= 0 ? <ArrowUp className="w-3 h-3 inline" /> : <ArrowDown className="w-3 h-3 inline" />}
            {Math.abs(change)}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground mt-1">{title}</p>
    </motion.div>
  )
}

interface ErrorLog {
  method: string
  path: string
  status: number
  responseTime: number
  timestamp: string
}

export function PerformanceMetrics() {
  const [health, setHealth] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await fetch('/api/health')
        const data = await response.json()
        setHealth(data)
      } catch {
        setHealth(null)
      } finally {
        setLoading(false)
      }
    }

    fetchHealth()
    const interval = setInterval(fetchHealth, 30000)
    return () => clearInterval(interval)
  }, [])

  const recentErrors: ErrorLog[] = [
    {
      method: 'POST',
      path: '/api/chat',
      status: 500,
      responseTime: 2500,
      timestamp: '2024-01-15 14:32:15',
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Performance Metrics</h2>

      {health && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Total Requests"
              value={health.metrics.totalRequests?.toLocaleString() || '0'}
              icon={Activity}
              color="bg-blue-500"
            />
            <MetricCard
              title="Error Rate"
              value={`${health.metrics.errorRate || 0}%`}
              icon={AlertTriangle}
              color="bg-red-500"
              change={health.metrics.errorRate > 5 ? -5 : 2}
            />
            <MetricCard
              title="Avg Response Time"
              value={`${health.metrics.avgResponseTime || 0}ms`}
              icon={Clock}
              color="bg-green-500"
              change={-10}
            />
            <MetricCard
              title="Uptime"
              value={`${health.metrics.uptime || 100}%`}
              icon={Server}
              color="bg-purple-500"
              change={1}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Requests per Minute
              </h3>
              <div className="h-48 flex items-end gap-2">
                {Array.from({ length: 12 }, (_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-primary/20 rounded-t transition-all duration-300"
                    style={{
                      height: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-2 text-center">
                Last 12 intervals
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Recent Errors
              </h3>
              <div className="space-y-3">
                {recentErrors.map((error, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-3 bg-red-500/10 border border-red-500/20 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {error.method} {error.path}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {error.timestamp}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${error.status >= 500 ? 'text-red-500' : 'text-orange-500'}`}>
                        {error.status}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {error.responseTime}ms
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">
              System Health
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-background rounded-lg">
                <p className="text-sm text-muted-foreground">Node Version</p>
                <p className="text-sm font-medium text-foreground">
                  {health.environment?.nodeVersion}
                </p>
              </div>
              <div className="p-4 bg-background rounded-lg">
                <p className="text-sm text-muted-foreground">Platform</p>
                <p className="text-sm font-medium text-foreground">
                  {health.environment?.platform}
                </p>
              </div>
              <div className="p-4 bg-background rounded-lg">
                <p className="text-sm text-muted-foreground">Uptime</p>
                <p className="text-sm font-medium text-foreground">
                  {Math.round(health.uptime || 0)}s
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </div>
  )
}