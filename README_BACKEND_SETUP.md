# Backend Setup Guide

## Overview
This guide provides instructions for setting up a backend API server for the ForexElite platform.

## Architecture Overview

The backend should handle:
- User authentication and authorization
- Deposit processing and validation
- Portfolio management
- Real-time forex price updates
- Investment calculations and returns tracking

## Technology Stack (Recommended)

### Option 1: Next.js API Routes (Recommended for this project)
Since you're using Next.js frontend, API routes are built-in.

**Setup:**
1. Create API route files in `app/api/` directory
2. Use middleware for authentication
3. Connect to database using your chosen solution

**Example API Routes:**

\`\`\`
app/api/
├── auth/
│   ├── signup/route.ts
│   ├── login/route.ts
│   └── logout/route.ts
├── deposits/
│   ├── route.ts (GET list, POST create)
│   └── [id]/route.ts (GET, UPDATE, DELETE)
├── portfolio/
│   ├── route.ts (GET positions, POST create)
│   └── [id]/route.ts (GET, UPDATE close position)
├── users/
│   ├── route.ts (GET current user)
│   └── [id]/route.ts (GET user profile, UPDATE)
└── returns/
    └── calculate/route.ts (POST calculate expected returns)
\`\`\`

### Option 2: Dedicated Node.js Server
Use Express.js for a separate backend service.

**Setup:**
\`\`\`bash
npm init -y
npm install express cors dotenv pg axios
npm install -D typescript ts-node @types/express @types/node
\`\`\`

**Structure:**
\`\`\`
backend/
├── src/
│   ├── server.ts
│   ├── config/
│   │   └── database.ts
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── deposits.ts
│   │   ├── portfolio.ts
│   │   └── users.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   └── errorHandler.ts
│   ├── controllers/
│   │   ├── authController.ts
│   │   ├── depositController.ts
│   │   └── portfolioController.ts
│   └── utils/
│       ├── validators.ts
│       └── calculations.ts
├── .env
└── package.json
\`\`\`

## Key API Endpoints

### Authentication
\`\`\`
POST /api/auth/signup
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
\`\`\`

### Deposits
\`\`\`
GET /api/deposits - List user deposits
POST /api/deposits - Create new deposit
GET /api/deposits/[id] - Get deposit details
PATCH /api/deposits/[id] - Update deposit status
\`\`\`

### Portfolio
\`\`\`
GET /api/portfolio - Get all positions
POST /api/portfolio - Create position
GET /api/portfolio/[id] - Get position details
PATCH /api/portfolio/[id] - Update position
DELETE /api/portfolio/[id] - Close position
GET /api/portfolio/calculations/returns - Calculate expected returns
\`\`\`

### Users
\`\`\`
GET /api/users/me - Get current user
PATCH /api/users/me - Update profile
GET /api/users/[id]/balance - Get user balance
GET /api/users/[id]/summary - Get portfolio summary
\`\`\`

### Portfolio Positions
\`\`\`
GET /api/portfolio/positions - Get all positions
\`\`\`

## Environment Variables

Create `.env.local`:
\`\`\`
# Database
DATABASE_URL=your_database_connection_string

# Authentication
JWT_SECRET=your_jwt_secret_key
NEXTAUTH_SECRET=your_nextauth_secret

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development

# Forex Data (optional - for real-time updates)
FOREX_API_KEY=your_api_key
\`\`\`

## Authentication Implementation

### JWT-based Authentication
\`\`\`typescript
// Example middleware
import { verify } from 'jsonwebtoken'

export function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  try {
    const decoded = verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
}
\`\`\`

## Deposit Processing

### Workflow
1. User initiates deposit via frontend
2. Backend creates deposit record with "pending" status
3. Payment processor (Stripe/PayPal) handles payment
4. Webhook confirms payment
5. Backend updates deposit status to "completed"
6. User balance updated

### Example Deposit Flow
\`\`\`typescript
// Create deposit
POST /api/deposits
{
  "amount": 5000,
  "paymentMethod": "card"
}

// Response
{
  "id": "dep_123",
  "amount": 5000,
  "status": "pending",
  "paymentUrl": "https://payment-processor.com/..."
}
\`\`\`

## Real-time Forex Updates

### Integration Options
1. **Alpha Vantage** - Free tier available
2. **Twelve Data** - Good coverage
3. **Forex API** - Specialized provider
4. **WebSocket** - Real-time updates

### Implementation
\`\`\`typescript
// Fetch forex rates
async function getForexRate(pair: string) {
  const response = await fetch(
    `https://api.example.com/rates?pair=${pair}`,
    {
      headers: {
        'Authorization': `Bearer ${process.env.FOREX_API_KEY}`
      }
    }
  )
  return response.json()
}
\`\`\`

## Returns Calculation

### Expected Returns Formula
\`\`\`
Monthly Return Rate = Annual Return Rate / 12
Expected Return = Deposit Amount × Monthly Return Rate × Number of Months
Total Value = Deposit Amount + Expected Return
\`\`\`

### Example
\`\`\`typescript
function calculateExpectedReturns(
  depositAmount: number,
  months: number,
  annualRate: number = 0.185
) {
  const monthlyRate = (annualRate / 12) * months
  const expectedReturn = depositAmount * monthlyRate
  const totalValue = depositAmount + expectedReturn
  
  return {
    expectedReturn: Math.round(expectedReturn * 100) / 100,
    totalValue: Math.round(totalValue * 100) / 100,
    returnPercentage: ((monthlyRate) * 100).toFixed(2)
  }
}
\`\`\`

## Error Handling

Implement consistent error responses:
\`\`\`typescript
{
  "error": {
    "code": "INVALID_AMOUNT",
    "message": "Deposit amount must be at least $100",
    "details": {}
  }
}
\`\`\`

## Testing

### Unit Tests
\`\`\`bash
npm install --save-dev jest @types/jest
\`\`\`

### Integration Tests
Test API endpoints with your database

### Load Testing
Use tools like k6 or Apache JMeter for stress testing

## Deployment

### For Next.js API Routes
Deploy to Vercel:
\`\`\`bash
vercel deploy
\`\`\`

### For Dedicated Backend
- **Vercel:** Node.js runtime
- **Railway:** Simple deployment
- **Render:** Free tier available
- **Heroku:** Traditional option

## Security Checklist

- [ ] Use HTTPS everywhere
- [ ] Validate all inputs
- [ ] Use parameterized queries
- [ ] Implement rate limiting
- [ ] Enable CORS properly
- [ ] Use strong JWT secrets
- [ ] Enable logging and monitoring
- [ ] Regular security audits
- [ ] Keep dependencies updated

## Next Steps

See `README_DASHBOARD_INTEGRATION.md` for linking frontend with backend.
