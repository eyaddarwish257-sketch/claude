import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'
import nodemailer from 'nodemailer'

// Setup email transporter (in production, use proper email service)
const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Get current context info
  const domain = process.env.NEXT_PUBLIC_APP_URL
  const endpoint = `${domain}/api/team`

  // Handle different HTTP methods
  switch (req.method) {
    case 'POST':
      return handleInvite(req, res)
    case 'GET':
      return handleGetTeamMembers(req, res)
    case 'PATCH':
      return handleUpdateRole(req, res)
    default:
      return res.status(405).json({ error: 'Method not allowed' })
  }
}

async function handleInvite(req: NextApiRequest, res: NextApiResponse) {
  const { team_id, email, role = 'member', invited_by } = req.body

  if (!team_id || !email) {
    return res.status(400).json({ error: 'team_id and email required' })
  }

  // Check if user exists in database
  const { data: existingUser, error: userError } = await supabase
    .from('users')
    .select('id', { count: 'exact' })
    .eq('email', email)
    .single()

  if (userError && existingUser === null) {
    // User doesn't exist, create a pending user record
    const { data: newUser, error: userCreateError } = await supabase
      .from('users')
      .upsert({ email }, { onConflict: 'email' })
      .select('id')
      .single()

    if (userCreateError) {
      return res.status(400).json({ error: userCreateError.message })
    }

    // Store team member invitation
    const { data: teamMember, error: memberError } = await supabase
      .from('team_members')
      .upsert({
        user_id: newUser.id,
        team_id,
        role
      })
      .select()
      .single()

    if (memberError) {
      return res.status(400).json({ error: memberError.message })
    }

    // Send invitation email
    const workUrl = `${process.env.FRONTEND_URL}/invite?token=${newUser.id}`
    const mailOptions = {
      from: `"AI Support" <noreply@${process.env.EMAIL_FROM}`,
      to: email,
      subject: 'Team Invitation',
      text: `Hi,\n\nYou've been invited to join a support team in our AI platform. Complete your registration by clicking the link:\n\n${workUrl}\n\nBest regards,\nAI Support Team`,
      html: `<p>Hi,</p><p>You've been invited to join a support team in our AI platform. Complete your registration by clicking the link:</p><p><a href="${workUrl}">Complete Registration</a></p><p>Best regards,<br>AI Support Team</p>`
    }

    try {
      await transporter.sendMail(mailOptions)
      console.log('Invitation email sent')
    } catch (mailError) {
      console.error('Invitation email error:', mailError)
    }

    return res.status(201).json({ success: true, user: { id: newUser.id } })
  }

  // User exists, proceed with invitation
  if (!existingUser) {
    return res.status(400).json({ error: 'User not found' })
  }

  const { data: teamMember, error: memberError } = await supabase
    .from('team_members')
    .upsert({
      user_id: existingUser.id,
      team_id,
      role,
      invited_by: invited_by
    })
    .select()
    .single()

  if (memberError) {
    return res.status(400).json({ error: memberError.message })
  }

  // Send invitation email
  const inviteUrl = `${process.env.FRONTEND_URL}/invite?token=${existingUser.id}`
  const mailOptions = {
    from: `"AI Support" <noreply@${process.env.EMAIL_FROM}`,
    to: email,
    subject: 'Team Invitation',
    text: `Hi,\n\nYou've been invited to join a support team in our AI platform. Complete your registration by clicking the link:\n\n${inviteUrl}\n\nBest regards,\nAI Support Team`,
    html: `<p>Hi,</p><p>You've been invited to join a support team in our AI platform. Complete your registration by clicking the link:</p><p><a href="${inviteUrl}">Complete Registration</a></p><p>Best regards,<br>AI Support Team</p>`
  }

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Email error:', error)
    } else {
      console.log('Invitation email sent:', info.messageId)
    }
  })

  return res.status(201).json({ success: true, member: data })
}

async function handleGetTeamMembers(req: NextApiRequest, res: NextApiResponse) {
  const { team_id, role = 'member' } = req.query

  if (!req.query.user_id) {
    return res.status(400).json({ error: 'user_id required' })
  }

  // Get team members
  const { data: members } = await supabase
    .from('team_members')
    .select('user_id, role, Teams(name), users(name}')
    .eq('team_id', team_id)
    .neq('role', 'guest')
    .order('role')

  // Map to nested structure for frontend
  if (members) {
    return res.status(200).json(members)
  }

  return res.status(200).json([])
}

async function handleUpdateRole(req: NextApiRequest, res: NextApiResponse) {
  const { team_member_id, status } = req.body

  if (!team_member_id || !status) {
    return res.status(400).json({ error: 'team_member_id and status required' })
  }

  const update: any = {
    accepted_at: status === 'accepted' ? new Date() : null,
    role: status === 'declined' ? 'declined' : role
  }

  const { error } = await supabase
    .from('team_members')
    .update(update)
    .eq('id', team_member_id)

  if (error) {
    return res.status(400).json({ error: error.message })
  }

  return res.status(200).json({ success: true })
}
