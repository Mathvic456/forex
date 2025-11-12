# Database Setup Guide

## Overview
This guide provides instructions for setting up the database for the ForexElite forex investment platform.

## Supported Databases

### Option 1: Supabase (Recommended)
PostgreSQL-based solution with built-in authentication and real-time capabilities.

**Setup Steps:**
1. Create a Supabase account at https://supabase.com
2. Create a new project
3. Get your API keys and database URL from Project Settings > API
4. Add to environment variables:
   \`\`\`
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_KEY=your_service_key
   \`\`\`

**Database Schema:**

\`\`\`sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  balance DECIMAL(20, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Deposits table
CREATE TABLE deposits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount DECIMAL(20, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(100),
  transaction_id VARCHAR(255) UNIQUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Portfolio Positions table
CREATE TABLE portfolio_positions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  currency_pair VARCHAR(10) NOT NULL,
  amount DECIMAL(20, 2) NOT NULL,
  entry_price DECIMAL(10, 6) NOT NULL,
  current_price DECIMAL(10, 6) NOT NULL,
  profit_loss DECIMAL(20, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  opened_at TIMESTAMP DEFAULT NOW(),
  closed_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Investment History table
CREATE TABLE investment_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  investment_amount DECIMAL(20, 2) NOT NULL,
  returns DECIMAL(20, 2),
  period_start TIMESTAMP NOT NULL,
  period_end TIMESTAMP NOT NULL,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);
\`\`\`

### Option 2: Neon (PostgreSQL)
Serverless PostgreSQL with auto-scaling.

**Setup Steps:**
1. Create account at https://neon.tech
2. Create a new project
3. Get connection string from Connection Details
4. Add to environment variables:
   \`\`\`
   DATABASE_URL=your_neon_connection_string
   \`\`\`

### Option 3: PlanetScale (MySQL)
MySQL-compatible serverless database.

**Setup Steps:**
1. Create account at https://planetscale.com
2. Create new database
3. Get credentials and connection string
4. Add to environment variables:
   \`\`\`
   DATABASE_URL=your_planetscale_connection_string
   \`\`\`

## Row Level Security (RLS)

For Supabase, enable RLS on all tables:

\`\`\`sql
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE deposits ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_positions ENABLE ROW LEVEL SECURITY;
ALTER TABLE investment_history ENABLE ROW LEVEL SECURITY;

-- Users can only see their own data
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Deposits are user-specific
CREATE POLICY "Users can view own deposits" ON deposits
  FOR SELECT USING (auth.uid() = user_id);

-- Portfolio positions are user-specific
CREATE POLICY "Users can view own positions" ON portfolio_positions
  FOR SELECT USING (auth.uid() = user_id);

-- Investment history is user-specific
CREATE POLICY "Users can view own history" ON investment_history
  FOR SELECT USING (auth.uid() = user_id);
\`\`\`

## Migration Strategy

1. **Development:** Use local development database
2. **Staging:** Use staging environment database
3. **Production:** Use production database with backups enabled

## Backup & Recovery

- Enable automatic backups in your database settings
- Test recovery procedures regularly
- Maintain backups for at least 30 days

## New Features

### Positions Page Pagination
To implement pagination on the positions page, consider the following SQL query structure:

\`\`\`sql
SELECT * FROM portfolio_positions
WHERE user_id = auth.uid()
ORDER BY opened_at DESC
LIMIT 10 OFFSET 0;
\`\`\`

This query retrieves the first 10 positions for a user, ordered by the date they were opened. The `OFFSET` parameter can be adjusted to fetch subsequent pages.

## Next Steps

See `README_BACKEND_SETUP.md` for backend API implementation.
