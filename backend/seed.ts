import { createClient } from '@supabase/supabase-js'
import { faker } from '@faker-js/faker'

// Initialize Supabase admin client with service role key
const supabaseUrl = process.env.SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function seed() {
  console.log('Starting database seeding...')

  // Create a demo team
  const { data: team, error: teamError } = await supabase
    .from('teams')
    .insert({ name: faker.company.name() })
    .select()
    .single()

  if (teamError) {
    console.error('Error creating team:', teamError)
    return
  }
  console.log('Created team:', team)

  // Create a demo user
  const { data: user, error: userError } = await supabase
    .from('users')
    .insert({
      email: faker.internet.email(),
      name: faker.person.fullName(),
      role: 'admin',
      team_id: team.id
    })
    .select()
    .single()

  if (userError) {
    console.error('Error creating user:', userError)
    return
  }
  console.log('Created user:', user)

  // Create a conversation
  const { data: conversation, error: convError } = await supabase
    .from('conversations')
    .insert({
      user_id: user.id,
      team_id: team.id,
      platform: 'web',
      status: 'active'
    })
    .select()
    .single()

  if (convError) {
    console.error('Error creating conversation:', convError)
    return
  }
  console.log('Created conversation:', conversation)

  // Create sample messages
  const messages = [
    { sender: 'user', content: 'Hello, I need help with my account.' },
    { sender: 'ai', content: 'Hello! How can I assist you today?' },
    { sender: 'user', content: 'I forgot my password. How can I reset it?' },
    { sender: 'ai', content: 'You can reset your password by clicking the "Forgot Password" link on the login page.' },
  ]

  for (const msg of messages) {
    const { error: msgError } = await supabase
      .from('messages')
      .insert({
        conversation_id: conversation.id,
        sender: msg.sender,
        content: msg.content,
        metadata: {}
      })

    if (msgError) {
      console.error('Error inserting message:', msgError)
    }
  }
  console.log('Inserted sample messages')

  // Create sample FAQ
  const { data: faq, error: faqError } = await supabase
    .from('faqs')
    .insert({
      user_id: user.id,
      question: 'How do I reset my password?',
      answer: 'Click the "Forgot Password" link on the login page and follow the instructions.',
      category: 'Account'
    })
    .select()
    .single()

  if (faqError) {
    console.error('Error creating FAQ:', faqError)
  } else {
    console.log('Created FAQ:', faq)
  }

  console.log('Seeding completed successfully!')
}

seed().catch(err => {
  console.error('Seeding failed:', err)
  process.exit(1)
})
