-- Supabase SQL initialization script
-- Create tables, relationships, and enable Row Level Security (RLS)

-- 1. Enable RLS for all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_memory ENABLE ROW LEVEL SECURITY;

-- 2. Users table
CREATE POLICY "Users can view own profile"
  ON users
  FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can edit own profile"
  ON users
  FOR UPDATE
  USING (auth.uid() = id);

-- 3. Teams table
CREATE POLICY "Team members can view team"
  ON teams
  FOR SELECT
  USING (auth.uid() IN (SELECT id FROM users WHERE team_id = teams.id));

-- 4. Conversations table
CREATE POLICY "Users can view own conversations"
  ON conversations
  FOR SELECT
  USING (auth.uid() IN (SELECT id FROM users WHERE conversation_id = conversations.id));

-- 5. Messages table
CREATE POLICY "Users can view own messages"
  ON messages
  FOR SELECT
  USING (auth.uid() IN (SELECT id FROM users WHERE message_id = messages.id));

-- 6. Knowledge documents
CREATE POLICY "Users can view own documents"
  ON knowledge_documents
  FOR SELECT
  USING (auth.uid() IN (SELECT id FROM users WHERE document_id = knowledge_documents.id));

-- 7. FAQs
CREATE POLICY "Users can view own FAQs"
  ON faqs
  FOR SELECT
  USING (auth.uid() IN (SELECT id FROM users WHERE faq_id = faqs.id));

-- 8. Analytics events
CREATE POLICY "Users can view own analytics"
  ON analytics_events
  FOR SELECT
  USING (auth.uid() IN (SELECT id FROM users WHERE analytics_event_id = analytics_events.id));

-- 9. Settings
CREATE POLICY "Users can view own settings"
  ON settings
  FOR SELECT
  USING (auth.uid() IN (SELECT id FROM users WHERE setting_id = settings.id));

-- 10. AI memory
CREATE POLICY "Users can view own AI memory"
  ON ai_memory
  FOR SELECT
  USING (auth.uid() IN (SELECT id FROM users WHERE memory_id = ai_memory.id));

-- 11. Functions for reusability (optional)
-- You can add custom functions here for common operations
