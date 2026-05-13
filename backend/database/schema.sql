-- Update teams table to add team members tracking
ALTER TABLE teams ADD COLUMN members JSONB DEFAULT '[]';

-- Create team_members table
CREATE TABLE IF NOT EXISTS team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('admin', 'member', 'guest')) NOT NULL DEFAULT 'member',
  invited_at TIMESTAMPTZ DEFAULT NOW(),
  accepted_at TIMESTAMPTZ
);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_team_members_team ON team_members(team_id);
CREATE INDEX IF NOT EXISTS idx_team_members_user ON team_members(user_id);

-- Enable RLS
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Admin can manage team members"
  ON team_members
  FOR ALL
  USING (auth.role = 'admin' OR auth.id IN (SELECT id FROM team_members WHERE team_id = team_members.team_id AND role = 'admin'));

-- Update API routes in backend/api/team.ts to use this new schema