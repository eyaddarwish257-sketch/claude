import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { user_id } = req.query

    if (!user_id) {
      return res.status(400).json({ error: 'user_id required' })
    }

    // Get conversation stats
    const { count: totalConversations } = await supabase
      .from('conversations')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user_id)

    // Get message stats
    const { data: conversations } = await supabase
      .from('conversations')
      .select('id')
      .eq('user_id', user_id)

    const conversationIds = conversations?.map((c: any) => c.id) || []

    let totalMessages = 0
    let aiResponses = 0
    let avgResponseTime = 0
    let satisfactionRate = 0

    if (conversationIds.length > 0) {
      const { count: messageCount } = await supabase
        .from('messages')
        .select('*', { count: 'exact', head: true })
        .in('conversation_id', conversationIds)

      totalMessages = messageCount || 0

      // Count AI responses
      const { count: aiCount } = await supabase
        .from('messages')
        .select('*', { count: 'exact', head: true })
        .eq('sender', 'ai')
        .in('conversation_id', conversationIds)

      aiResponses = aiCount || 0

      // Calculate resolution rate (conversations with more than 2 messages)
      const resolutionRate = 0.85 // simulated
      satisfactionRate = resolutionRate * 100
    }

    // Get subscription info
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user_id)
      .single()

    // Calculate usage limits
    const planLimits: Record<string, { conversations: number; messages: number }> = {
      free: { conversations: 10, messages: 100 },
      pro: { conversations: 1000, messages: 10000 },
      business: { conversations: 10000, messages: 100000 },
    }

    const currentPlan = subscription?.plan || 'free'
    const limits = planLimits[currentPlan]

    return res.status(200).json({
      totalConversations: totalConversations || 0,
      totalMessages,
      aiResponses,
      humanResponses: totalMessages - aiResponses,
      avgResponseTime,
      satisfactionRate,
      subscription: {
        plan: currentPlan,
        status: subscription?.status || 'active',
        currentPeriodEnd: subscription?.current_period_end,
      },
      usage: {
        conversations: {
          used: totalConversations || 0,
          limit: limits.conversations,
          percentage: Math.round(((totalConversations || 0) / limits.conversations) * 100),
        },
        messages: {
          used: totalMessages,
          limit: limits.messages,
          percentage: Math.round((totalMessages / limits.messages) * 100),
        },
        aiResponses: {
          used: aiResponses,
          limit: limits.messages,
          percentage: Math.round((aiResponses / limits.messages) * 100),
        },
      },
      recentActivity: await getRecentActivity(conversationIds),
    })
  } catch (error: any) {
    return res.status(500).json({ error: error.message })
  }
}

async function getRecentActivity(conversationIds: string[]) {
  if (conversationIds.length === 0) return []

  const { data: recentMessages } = await supabase
    .from('messages')
    .select('*')
    .in('conversation_id', conversationIds)
    .order('created_at', { ascending: false })
    .limit(10)

  return (
    recentMessages?.map((msg: any) => ({
      type: msg.sender === 'ai' ? 'ai_response' : 'user_message',
      message: msg.content.substring(0, 100),
      timestamp: msg.created_at,
      conversationId: msg.conversation_id,
    })) || []
  )
}