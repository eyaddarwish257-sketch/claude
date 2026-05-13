# Setup Guide

## Prerequisites
- Node.js 18+
- PostgreSQL (or Supabase)
- OpenRouter API key

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create .env.local from .env.example

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:3000

## Supabase Setup

1. Create project at supabase.com
2. Run schema.sql in SQL editor
3. Get project URL and anon key
4. Add to .env.local

## OpenRouter Setup

1. Sign up at openrouter.ai
2. Get API key
3. Add to .env.local

## Deploy to Vercel

```bash
vercel --prod
```

## Docker Deployment

```bash
docker-compose up -d
```
