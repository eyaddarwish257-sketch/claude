import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'POST') {
    const { title, content, user_id } = req.body

    const { data, error } = await supabase
      .from('knowledge_documents')
      .insert({
        title,
        content,
        user_id
      })
      .select()
      .single()

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    return res.status(201).json(data)
  }

  if (req.method === 'GET') {
    const { user_id } = req.query

    const { data, error } = await supabase
      .from('knowledge_documents')
      .select('*')
      .eq('user_id', user_id)
      .order('created_at', { ascending: false })

    if (error) {
      return res.status(500).json({ error: error.message })
    }

    return res.status(200).json({ documents: data })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
