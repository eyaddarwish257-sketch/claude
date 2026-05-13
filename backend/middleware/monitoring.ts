import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { logRequest, getMetrics } from '@/lib/monitoring'

// Ignore these paths from monitoring
const IGNORED_PATHS = [
  '/_next/static',
  '/_next/image',
  '/favicon.ico',
  '/api/health',
  '/api/analytics',
]

export async function monitoringMiddleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip monitoring for ignored paths
  if (IGNORED_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next()
  }

  const startTime = Date.now()
  const ip = request.headers.get('x-forwarded-for') || request.ip || 'unknown'

  try {
    const response = await NextResponse.next()

    const responseTime = Date.now() - startTime

    logRequest({
      method: request.method,
      path: pathname,
      status: response.status,
      responseTime,
      ip,
    })

    // Add monitoring headers
    response.headers.set('X-Response-Time', `${responseTime}ms`)
    response.headers.set('X-Request-Id', crypto.randomUUID())

    // Log slow requests (> 1 second)
    if (responseTime > 1000) {
      console.warn(`Slow request: ${request.method} ${pathname} - ${responseTime}ms`)
    }

    // Log errors
    if (response.status >= 400) {
      console.error(`Request error: ${request.method} ${pathname} - Status: ${response.status}`)
    }

    return response
  } catch (error) {
    const responseTime = Date.now() - startTime

    logRequest({
      method: request.method,
      path: pathname,
      status: 500,
      responseTime,
      ip,
    })

    console.error(`Middleware error for ${request.method} ${pathname}:`, error)

    return new NextResponse(
      JSON.stringify({ error: 'Internal server error', requestId: crypto.randomUUID() }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'X-Request-Id': crypto.randomUUID(),
        },
      }
    )
  }
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}