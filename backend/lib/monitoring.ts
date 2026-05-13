import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

interface Metrics {
  totalRequests: number
  totalErrors: number
  totalResponseTime: number
  avgResponseTime: number
  requestsPerMinute: number
  lastReset: Date
}

const metrics: Metrics = {
  totalRequests: 0,
  totalErrors: 0,
  totalResponseTime: 0,
  avgResponseTime: 0,
  requestsPerMinute: 0,
  lastReset: new Date(),
}

// Request log storage (in production, use a database)
const requestLogs: Array<{
  timestamp: Date
  method: string
  path: string
  status: number
  responseTime: number
  ip: string
}> = []

export function logRequest({
  method,
  path,
  status,
  responseTime,
  ip,
}: {
  method: string
  path: string
  status: number
  responseTime: number
  ip: string
}) {
  metrics.totalRequests++
  metrics.totalResponseTime += responseTime
  metrics.avgResponseTime = metrics.totalResponseTime / metrics.totalRequests

  if (status >= 400) {
    metrics.totalErrors++
  }

  requestLogs.push({
    timestamp: new Date(),
    method,
    path,
    status,
    responseTime,
    ip,
  })

  // Keep only last 10000 logs
  if (requestLogs.length > 10000) {
    requestLogs.splice(0, requestLogs.length - 10000)
  }

  // Reset per-minute counter every minute
  const now = new Date()
  if (now.getTime() - metrics.lastReset.getTime() > 60000) {
    metrics.requestsPerMinute = 0
    metrics.lastReset = now
  }
  metrics.requestsPerMinute++
}

export function getMetrics() {
  return {
    ...metrics,
    errorRate: metrics.totalRequests > 0
      ? (metrics.totalErrors / metrics.totalRequests) * 100
      : 0,
    uptime: 100 - (metrics.totalErrors / Math.max(metrics.totalRequests, 1)) * 100,
    recentLogs: requestLogs.slice(-50),
  }
}

export function getRecentErrors() {
  return requestLogs
    .filter((log) => log.status >= 400)
    .slice(-20)
    .reverse()
}

export function getRequestLogs() {
  return requestLogs.slice(-100).reverse()
}

export function resetMetrics() {
  metrics.totalRequests = 0
  metrics.totalErrors = 0
  metrics.totalResponseTime = 0
  metrics.avgResponseTime = 0
  metrics.requestsPerMinute = 0
  metrics.lastReset = new Date()
  requestLogs.length = 0
}