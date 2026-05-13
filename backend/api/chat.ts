import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'
import { streamOpenRouter, sendToOpenRouter } from '@/lib/openrouter'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { message, conversationId, apiKey } = req.body
    const authHeader = req.headers.authorization

    if (!message || !apiKey) {
      return res.status(400).json({ error: 'Message and API key required' })
    }

    let conversationIdToUse = conversationId

    if (!conversationId) {
      const { data: conv } = await supabase
        .from('conversations')
        .insert({
          platform: 'web',
          status: 'active'
        })
        .select()
        .single()

      conversationIdToUse = conv.id
    }

    const { data: messages } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationIdToUse)
      .order('created_at', { ascending: true })
      .limit(10)

    const contextMessages = [
      {
        role: 'system' as const,
        content: 'You are a helpful AI customer support agent. Be professional, empathetic, and provide clear solutions. Support Arabic and English.'
      }
    ]

    messages?.forEach((msg: any) => {
      contextMessages.push({
        role: msg.sender as 'user' | 'assistant',
        content: msg.content
      })
    })

    contextMessages.push({
      role: 'user' as const,
      content: message
    })

    if (req.body.stream) {
      res.setHeader('Content-Type', 'text/event-stream')
      res.setHeader('Cache-Control', 'no-cache')
      res.setHeader('Connection', 'keep-alive')

      let fullResponse = ''
      await streamOpenRouter(contextMessages, apiKey, (chunk) => {
        fullResponse += chunk
        res.write(`data: ${JSON.stringify({ content: chunk })}\n\n`)
      })

      await supabase.from('messages').insert({
        conversation_id: conversationIdToUse,
        sender: 'ai',
        content: fullResponse
      })

      res.write('data: [DONE]\n\n')
      res.end()
    } else {
      const response = await sendToOpenRouter(contextMessages, apiKey)

      await supabase.from('messages').insert({
        conversation_id: conversationIdToUse,
        sender: 'ai',
        content: response
      })

      return res.status(200).json({ response })
    }
  } catch (error: any) {
    return res.status(500).json({ error: error.message })
  }
}
