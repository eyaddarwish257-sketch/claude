import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { user_id } = req.query

  const { count: totalConversations } = await supabase
    .from('conversations')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user_id)

  const { count: totalMessages } = await supabase
    .from('messages')
    .select('*', { count: 'exact', head: true })

  const { data: recentConversations } = await supabase
    .from('conversations')
    .select('created_at')
    .eq('user_id', user_id)
    .order('created_at', { ascending: false })
    .limit(10)

  return res.status(200).json({
    totalConversations: totalConversations || 0,
    totalMessages: totalMessages || 0,
    recentConversations
  })
}
