import { motion } from 'framer-motion'
import { Check, Zap, Users, Crown } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    features: [
      '10 conversations/day',
      'Basic AI responses',
      'Community support',
    ],
    icon: Zap,
    cta: 'Current Plan',
  },
  {
    name: 'Pro',
    price: '$29.90',
    period: '/month',
    features: [
      'Unlimited conversations',
      'Advanced AI features',
      'Knowledge base',
      'Analytics dashboard',
      'Priority support',
    ],
    icon: Crown,
    cta: 'Upgrade to Pro',
    popular: true,
  },
  {
    name: 'Business',
    price: '$99.90',
    period: '/month',
    features: [
      'Everything in Pro',
      'Team management',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
    ],
    icon: Users,
    cta: 'Contact Sales',
  },
]

export function PricingPlans() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Choose Your Plan</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-card border rounded-xl p-6 ${
              plan.popular ? 'border-primary shadow-lg' : 'border-border'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <plan.icon className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
            </div>

            <div className="mb-6">
              <span className="text-3xl font-bold text-foreground">{plan.price}</span>
              <span className="text-muted-foreground">{plan.period}</span>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <button className={`w-full py-2 rounded-lg font-medium transition-colors ${
              plan.popular
                ? 'bg-primary text-primary-foreground hover:opacity-90'
                : 'bg-background border border-border text-foreground hover:bg-background'
            }`}>
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
