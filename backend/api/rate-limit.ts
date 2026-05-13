import type { NextApiRequest, NextApiResponse } from 'next'
import { rateLimit } from '@/lib/rate-limiter'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { user_id } = req.body

  if (!user_id) {
    return res.status(400).json({ error: 'user_id required' })
  }

  const result = rateLimit(user_id, {
    windowMs: 60000,
    maxRequests: 60,
  })

  return res.status(200).json(result)
}