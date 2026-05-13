import type { NextApiRequest, NextApiResponse } from 'next'
import Stripe from 'stripe'
import { supabase } from '@/lib/supabase'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

// Create a checkout session
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { user_id, price_id, plan } = req.body

    if (!user_id || !price_id) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // Get user's Stripe customer ID from Supabase
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('stripe_customer_id')
      .eq('user_id', user_id)
      .single()

    let customerId = subscription?.stripe_customer_id

    // If no customer exists, create one via Stripe
    if (!customerId) {
      const { data: user } = await supabase
        .from('users')
        .select('email')
        .eq('id', user_id)
        .single()

      const customer = await stripe.customers.create({
        email: user?.email || 'customer@example.com',
        name: user?.email || 'Customer',
      })

      customerId = customer.id

      // Store Stripe customer ID
      await supabase.from('subscriptions').upsert({
        user_id,
        stripe_customer_id: customerId,
        plan: plan || 'pro',
        status: 'active',
      })
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [{
        price: price_id,
        quantity: 1,
      }],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings?canceled=true`,
      metadata: {
        user_id,
        subscription_id: subscription?.id || user_id,
      },
    })

    return res.status(200).json({ url: session.url })
  } catch (error: any) {
    return res.status(500).json({ error: error.message })
  }
}
