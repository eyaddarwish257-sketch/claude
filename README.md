# AI Customer Support Agent SaaS Platform

A production-ready AI-powered customer support platform with modern SaaS architecture.

## Tech Stack
- Frontend: Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Shadcn/UI
- Backend: Next.js API Routes, Supabase, PostgreSQL
- AI: OpenRouter API, Long-term Memory, Context Awareness
- Deployment: Vercel, Docker

## Features
- Authentication (JWT/Supabase Auth)
- Real-time AI Chat with streaming
- Knowledge Base (documents, FAQs)
- Multi-language support (Arabic/English)
- Analytics Dashboard
- Team Management
- Subscription System
- Multi-platform ready (WhatsApp, Telegram, etc.)

## Setup

### Prerequisites
- Node.js 18+
- PostgreSQL (via Supabase)
- OpenRouter API key

### Installation
```bash
npm install
npm run dev
```

### Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENROUTER_API_KEY=your_openrouter_key
STRIPE_SECRET_KEY=your_stripe_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Project Structure
```
/ai-customer-support
  /frontend - Next.js app with UI components
  /backend - API routes and utilities
  /docs - Documentation
  /deploy - Docker and deployment configs
```

## Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
```

## Deployment
Deploy to Vercel or use Docker:
```bash
docker-compose up
```

## API Endpoints
- POST /api/auth/signup - Register new user
- POST /api/auth/login - Login
- GET /api/conversations - Get conversations
- POST /api/chat/send - Send message
- GET /api/chat/stream - Streaming chat
- POST /api/knowledge/upload - Upload document
- GET /api/dashboard/analytics - Dashboard data

## Database Schema
See /backend/database/schema.sql for full schema.
