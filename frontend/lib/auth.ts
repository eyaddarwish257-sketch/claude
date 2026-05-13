import { supabase } from './supabase'
import { useRouter } from 'next/navigation'

export async function signUp(email: string, password: string, name: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } }
  })
  return { data, error }
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })
  return { data, error }
}

export async function signOut() {
  await supabase.auth.signOut()
}

export function useAuth() {
  const router = useRouter()

  const getSession = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      router.push('/auth')
      return null
    }
    return session
  }

  return { getSession }
}
