# Dashboard Integration Guide

## Overview
This guide explains how to integrate the frontend dashboard with your backend API and database.

## Frontend Structure

The dashboard frontend is located in:
\`\`\`
components/dashboard/
├── header.tsx - Dashboard header with user info
├── portfolio-overview.tsx - Summary cards
├── investment-positions.tsx - Active positions list
├── deposit-form.tsx - Deposit form
├── returns-calculator.tsx - Expected returns display
├── footer.tsx - Footer content pages
└── all-positions.tsx - All positions page
\`\`\`

## Integration Steps

### Step 1: Setup API Client

Create a utility for API calls:

\`\`\`typescript
// lib/api-client.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export const apiClient = {
  async get(endpoint: string) {
    const token = localStorage.getItem('authToken')
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })
    if (!response.ok) throw new Error('API error')
    return response.json()
  },

  async post(endpoint: string, data: any) {
    const token = localStorage.getItem('authToken')
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    if (!response.ok) throw new Error('API error')
    return response.json()
  }
}
\`\`\`

### Step 2: Create Data Fetching Hooks

\`\`\`typescript
// hooks/usePortfolio.ts
import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api-client'

export function usePortfolio() {
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    apiClient.get('/api/portfolio')
      .then(setPortfolio)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { portfolio, loading, error }
}

// hooks/useUser.ts
export function useUser() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiClient.get('/api/users/me')
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  return { user, loading }
}
\`\`\`

### Step 3: Update Dashboard Components

**portfolio-overview.tsx:**
\`\`\`typescript
'use client'

import { useUser } from '@/hooks/useUser'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function PortfolioOverview() {
  const { user, loading } = useUser()

  if (loading) return <div>Loading...</div>

  const totalValue = user?.balance + (user?.totalProfitLoss || 0)
  const returnPercentage = ((user?.totalProfitLoss || 0) / user?.balance) * 100

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            ${totalValue?.toLocaleString()}
          </div>
        </CardContent>
      </Card>
      {/* More cards... */}
    </div>
  )
}
\`\`\`

**deposit-form.tsx:**
\`\`\`typescript
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { apiClient } from '@/lib/api-client'
import { useToast } from '@/hooks/use-toast'

export function DepositForm() {
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleDeposit = async () => {
    setLoading(true)
    try {
      const result = await apiClient.post('/api/deposits', { amount: parseFloat(amount) })
      
      toast({
        title: 'Success',
        description: 'Deposit initiated. Redirecting to payment...'
      })

      // Redirect to payment URL
      window.location.href = result.paymentUrl
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create deposit',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    // Form JSX
  )
}
\`\`\`

**footer.tsx:**
\`\`\`typescript
'use client'

import { Link } from '@/components/ui/link'

export function Footer() {
  return (
    <div className="flex flex-row justify-center space-x-4">
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/terms">Terms of Service</Link>
      <Link href="/privacy">Privacy Policy</Link>
    </div>
  )
}
\`\`\`

**all-positions.tsx:**
\`\`\`typescript
'use client'

import { usePortfolio } from '@/hooks/usePortfolio'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function AllPositions() {
  const { portfolio, loading } = usePortfolio()

  if (loading) return <div>Loading...</div>

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Symbol</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {portfolio?.positions.map((position) => (
          <TableRow key={position.symbol}>
            <TableCell>{position.symbol}</TableCell>
            <TableCell>{position.quantity}</TableCell>
            <TableCell>${position.price.toLocaleString()}</TableCell>
            <TableCell>${(position.quantity * position.price).toLocaleString()}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
\`\`\`

### Step 4: Authentication Integration

\`\`\`typescript
// lib/auth.ts
export async function login(email: string, password: string) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })

  if (!response.ok) throw new Error('Login failed')

  const { token, user } = await response.json()
  localStorage.setItem('authToken', token)
  localStorage.setItem('user', JSON.stringify(user))

  return { token, user }
}

export async function signup(email: string, password: string, fullName: string) {
  const response = await fetch('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, fullName })
  })

  if (!response.ok) throw new Error('Signup failed')

  const { token, user } = await response.json()
  localStorage.setItem('authToken', token)
  localStorage.setItem('user', JSON.stringify(user))

  return { token, user }
}

export function logout() {
  localStorage.removeItem('authToken')
  localStorage.removeItem('user')
}
\`\`\`

### Step 5: Real-time Updates

Use SWR for automatic data refreshing:

\`\`\`typescript
// hooks/usePortfolioSWR.ts
import useSWR from 'swr'
import { apiClient } from '@/lib/api-client'

export function usePortfolioSWR() {
  const { data, error, isLoading, mutate } = useSWR(
    '/api/portfolio',
    (url) => apiClient.get(url),
    { refreshInterval: 5000 } // Refresh every 5 seconds
  )

  return {
    portfolio: data,
    loading: isLoading,
    error,
    refresh: mutate
  }
}
\`\`\`

### Step 6: Environment Configuration

Create `.env.local`:
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=ForexElite
\`\`\`

For production:
\`\`\`
NEXT_PUBLIC_API_URL=https://api.forexelite.com
\`\`\`

## Testing Integration

### Test Checklist
- [ ] Login/Signup flow works end-to-end
- [ ] Deposit form submits to API
- [ ] Portfolio data displays correctly
- [ ] Real-time updates work
- [ ] Error handling displays properly
- [ ] Loading states show correctly
- [ ] Authentication token is secured
- [ ] CORS is configured properly

## Troubleshooting

### Common Issues

**CORS Error:**
Add to backend CORS configuration:
\`\`\`typescript
const cors = require('cors')
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))
\`\`\`

**401 Unauthorized:**
- Check token is stored in localStorage
- Verify token is sent in Authorization header
- Check token expiration

**Portfolio not loading:**
- Verify API endpoint returns correct data structure
- Check network tab in browser devtools
- Ensure user is authenticated

## Performance Optimization

1. **Caching:** Use SWR with proper cache settings
2. **Lazy Loading:** Load portfolio data on demand
3. **Pagination:** Implement for large datasets
4. **Debouncing:** Debounce form inputs
5. **Code Splitting:** Split dashboard into chunks

## Security Best Practices

- [ ] Store JWT tokens securely
- [ ] Implement HTTPS everywhere
- [ ] Validate data on both client and server
- [ ] Use httpOnly cookies for sensitive data
- [ ] Implement rate limiting
- [ ] Sanitize user inputs
- [ ] Keep dependencies updated

## Deployment

### Frontend Deployment (Vercel)
\`\`\`bash
vercel deploy
\`\`\`

### Backend Deployment
Choose based on your backend setup:
- Vercel Functions (Next.js API routes)
- Railway.app
- Render.com
- Heroku

## Next Steps

Your forex investment platform is now ready to deploy! See deployment guides for your chosen hosting platform.
