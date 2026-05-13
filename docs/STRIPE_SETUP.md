# Stripe Integration Guide

## Prerequisites
- Stripe account
- Node.js with Stripe CLI installed

## Setup Steps

### 1. Install Stripe CLI
```bash
npm install -g stripe
```

### 2. Login to Stripe
```bash
stripe login
```

### 3. Create Products and Prices
```bash
# Create a product
stripe products create --name "AI Support Pro" --type "service"

# Get the product ID from the response, then create a price
stripe prices create --product=<PRODUCT_ID> --unit-amount=29900 --currency=usd --recurring interval=month
```

### 4. Set up Webhook Endpoint
```bash
stripe listen --forward-to localhost:3000/api/stripe-webhook
```

This will give you the webhook secret. Add it to `.env.local`:
```
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 5. Configure Webhook Events
In Stripe Dashboard:
- Go to Developers > Webhooks
- Add endpoint: `https://your-domain.com/api/stripe-webhook`
- Subscribe to events:
  - `checkout.session.completed`
  - `customer.subscription.created`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
  - `invoice.payment_succeeded`
  - `invoice.payment_failed`

### 6. Environment Variables
Add to `.env.local`:
```
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## Testing

### Create Test Checkout Session
```bash
curl -X POST http://localhost:3000/api/stripe \
  -H "Content-Type: application/json" \
  -d '{"user_id":"<USER_ID>","price_id":"<PRICE_ID>"}'
```

### Simulate Events
```bash
stripe trigger checkout.session.completed
```

## Plans

### Free
- Limited conversations (10/day)
- Basic AI responses

### Pro ($29.90/month)
- Unlimited conversations
- Advanced AI features
- Knowledge base
- Analytics

### Business ($99.90/month)
- Everything in Pro
- Team management
- Priority support
- Custom integrations
