'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Users, Bell, Trash } from 'lucide-react'
import Link from 'next/link'

export default function TeamPage() {
  const router = useRouter()
  const [members, setMembers] = useState<any[]>([])
  const [inviteEmail, setInviteEmail] = useState('')
  const [roleOption, setRoleOption] = useState('member')
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    fetch('/api/team', {
      method: 'GET',
      headers: { 'user_id': process.env.NEXT_PUBLIC_USER_ID }
    })
      .then(res => res.json())
      .then(data => setMembers(data))
      .catch(() => {})
  }, [isModalOpen])

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inviteEmail) return

    const response = await fetch('/api/team', {
      method: 'POST',
      body: JSON.stringify({
        team_id: process.env.NEXT_PUBLIC_TEAM_ID || '123',
        email: inviteEmail,
        role: roleOption
      })
    })

    const data = await response.json()
    if (response.ok) {
      alert('Invitation sent!')
      // Refresh team members
      fetch('/api/team')
        .then(res => res.json())
        .then(newData => setMembers(newData))
      setInviteEmail('')
    } else {
      alert('Failed to send invitation')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4"
      >
        <h1 className="text-2xl font-bold text-foreground mb-8">
          Team Management
        </h1>

        <div className="flex gap-6 mb-6">
          <Link href="/dashboard" className="text-primary hover:text-white transition-colors">
            ← Back to Dashboard
          </Link>
          <Link href="/team" className="text-primary hover:text-white transition-colors">
            <span className="text-sm bg-primary-200 px-3 py-1 rounded-lg">{members.length} members</span>
          </Link>
        </div>

        {/* Team Members List */}
        <div className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">Current Members</h2>

          {members.length === 0 ? (
            <div className="text-center text-muted-foreground py-12 rounded-xl bg-card">
              <p className="text-sm text-muted-foreground">
                No team members yet. You can invite collaborators to join your team.
              </p>
            </div>
          ) : (
            <div className=" space-y-4">
              {members.map((member: any) => (
                <motion.div
                  key={member.user_id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-4 bg-card border border-border rounded-xl p-4"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <p className="font-medium text-foreground">{member.user?.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {member.role.toUpperCase()}
                    </p>
                    {/*

                    If status = 'pending', display "Invited"

                    */}{member.status === 'pending' && (
                      <span className="inline-block ml-2 p-1 rounded bg-yellow-200 text-xs text-yellow-800">
                        Pending
                      </span>
                    )}

                    {/* Action buttons */}
                    <motion.div className="mt-2">
                      {member.status === 'guest' && member.role !== 'admin' && (
                        <motion.button
                          className="ml-2 px-2 py-1 bg-secondary-50 border border-secondary-200 rounded hover:bg-secondary-100 text-primary-foreground text-sm"
                          onClick={() => {
                            const confirmStatus = prompt(
                              `Are you sure you want to change status for ${member.user?.name}?\nEnter "accepted" or "declined"`
                            )
                            if (confirmStatus?.toLowerCase() === 'accepted' ||
                                confirmStatus?.toLowerCase() === 'declined') {
                              // Would normally send PATCH request
                              console.log(`Status changed to ${confirmStatus}`)
                            }
                          }}
                        >
                          Manage
                        </motion.button>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Invite Members Section */}
        <div className=" bg-card border border-border rounded-xl p-6 space-y-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Invite New Members
          </h2>
          <form onSubmit={handleInvite} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="email"
                placeholder="Invite email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                required
                className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent outline-none"
                minLength={5}
              />
              <select
                value={roleOption}
                onChange={(e) => setRoleOption(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent outline-none"
                disabled={!inviteEmail}
              >
                <option value="member">Member</option>
                <option value="admin">Admin</option>
              </select>
              {/* Message field */}
              <input
                type="text"
                placeholder="Optional message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent outline-none text-sm"
                disabled={!inviteEmail}
              />
            </div>
            <button
              type="submit"
              disabled={!inviteEmail || !roleOption}
              className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {inviteEmail && roleOption ? 'Invite Member' : 'Select email and role'}
              <motion.ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Keyboard Shortcut Hint */}
        <div className="text-xs text-muted-foreground mt-6">
          Press '<' to open team management
        </div>
      </motion.div>
    </div>
  )
}