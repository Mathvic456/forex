# Authentication Setup Guide

This guide explains how to implement authentication for the ForexElite platform, including Google OAuth integration.

## Current Setup

The application currently uses **localStorage** for demo purposes. This stores user data locally in the browser and is suitable for development/testing only.

Demo credentials:
- Email: `demo@forex.com`
- Password: `demo123`

## Production Authentication Systems

### Option 1: Next.js with Supabase Auth (Recommended)

Supabase provides a complete authentication solution with built-in Google OAuth support.

#### Step 1: Set Up Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project or select existing one
3. Go to Settings → API → Copy your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Add these to your `.env.local`:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
\`\`\`

#### Step 2: Configure Google OAuth in Supabase

1. In Supabase Dashboard, go to Authentication → Providers
2. Select "Google" and enable it
3. Add your Google OAuth credentials:
   - Get them from [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project
   - Enable the Google+ API
   - Create OAuth 2.0 credentials (Web application)
   - Add `https://your-app.com/auth/callback` to authorized redirect URIs
4. Paste Client ID and Client Secret into Supabase

#### Step 3: Install Dependencies

\`\`\`bash
npm install @supabase/supabase-js @supabase/ssr
\`\`\`

#### Step 4: Create Supabase Client

Create `lib/supabase.ts`:

\`\`\`typescript
import { createBrowserClient } from '@supabase/ssr'

export const createClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
\`\`\`

#### Step 5: Implement Email/Password Auth

Update `components/auth/login-form.tsx`:

\`\`\`typescript
import { createClient } from '@/lib/supabase'

const supabase = createClient()

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email: formData.email,
    password: formData.password,
  })
  
  if (error) {
    toast({ title: "Error", description: error.message, variant: "destructive" })
  } else {
    router.push('/dashboard')
  }
}
\`\`\`

Update `components/auth/signup-form.tsx`:

\`\`\`typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  const { data, error } = await supabase.auth.signUp({
    email: formData.email,
    password: formData.password,
    options: {
      data: { full_name: formData.fullName },
      emailRedirectTo: `${window.location.origin}/auth/callback`
    }
  })
  
  if (error) {
    toast({ title: "Error", description: error.message, variant: "destructive" })
  } else {
    toast({ title: "Success", description: "Check your email for confirmation link" })
  }
}
\`\`\`

#### Step 6: Implement Google OAuth

Update both forms to use:

\`\`\`typescript
const handleGoogleSignIn = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/auth/callback`
    }
  })
  
  if (error) {
    toast({ title: "Error", description: error.message, variant: "destructive" })
  }
}
\`\`\`

#### Step 7: Create Auth Callback Route

Create `app/auth/callback/route.ts`:

\`\`\`typescript
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')

  if (code) {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          },
        },
      }
    )

    await supabase.auth.exchangeCodeForSession(code)
  }

  return NextResponse.redirect(`${request.headers.get('origin')}/dashboard`)
}
\`\`\`

#### Step 8: Protect Dashboard Routes

Create `middleware.ts`:

\`\`\`typescript
import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const requestUrl = new URL(request.url)
  
  const response = NextResponse.next()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  if (!user && requestUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return response
}

export const config = {
  matcher: ['/dashboard/:path*']
}
\`\`\`

### Option 2: Next.js with NextAuth.js

NextAuth.js provides a flexible authentication framework with multiple OAuth providers.

#### Step 1: Install NextAuth.js

\`\`\`bash
npm install next-auth @auth/core @auth/nextjs
\`\`\`

#### Step 2: Get Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web application)
5. Set authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Client Secret

#### Step 3: Create Auth Configuration

Create `lib/auth.ts`:

\`\`\`typescript
import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"

export const { handlers, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Credentials({
      async authorize(credentials) {
        // Verify credentials against your database
        // This is for email/password login
        if (credentials.email === "demo@forex.com" && credentials.password === "demo123") {
          return { id: "1", email: credentials.email, name: "Demo User" }
        }
        return null
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account) {
        token.provider = account.provider
      }
      return token
    },
    async session({ session, token }) {
      session.user.id = token.sub
      return session
    },
  },
})
\`\`\`

#### Step 4: Create Auth Routes

Create `app/api/auth/[...nextauth]/route.ts`:

\`\`\`typescript
import { handlers } from "@/lib/auth"
export const GET = handlers.GET
export const POST = handlers.POST
\`\`\`

#### Step 5: Environment Variables

Add to `.env.local`:

\`\`\`env
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
\`\`\`

#### Step 6: Update Login Component

\`\`\`typescript
import { signIn } from "@/lib/auth"

const handleGoogleSignIn = async () => {
  await signIn("google", { redirect: true, redirectTo: "/dashboard" })
}

const handleEmailSignIn = async (e: React.FormEvent) => {
  e.preventDefault()
  const result = await signIn("credentials", {
    email: formData.email,
    password: formData.password,
    redirect: true,
    redirectTo: "/dashboard"
  })
  
  if (!result?.ok) {
    toast({ title: "Error", description: "Invalid credentials", variant: "destructive" })
  }
}
\`\`\`

### Option 3: Custom Backend with JWT

For complete control, implement a custom backend with JWT authentication.

#### Key Components:

1. **Backend API** (Node.js/Python/Go):
   - `/api/auth/register` - User registration
   - `/api/auth/login` - Email/password login
   - `/api/auth/google` - Google OAuth callback
   - `/api/auth/refresh` - Refresh JWT tokens

2. **Database Schema**:
   \`\`\`sql
   CREATE TABLE users (
     id UUID PRIMARY KEY,
     email VARCHAR UNIQUE NOT NULL,
     password_hash VARCHAR,
     full_name VARCHAR,
     google_id VARCHAR UNIQUE,
     created_at TIMESTAMP DEFAULT NOW()
   )
   \`\`\`

3. **Frontend Integration**:
   \`\`\`typescript
   const handleLogin = async () => {
     const response = await fetch(`${API_URL}/auth/login`, {
       method: 'POST',
       body: JSON.stringify({ email, password })
     })
     const { token } = await response.json()
     localStorage.setItem('token', token)
     router.push('/dashboard')
   }
   \`\`\`

## Database Schema (Required for Production)

\`\`\`sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR,
  full_name VARCHAR,
  google_id VARCHAR UNIQUE,
  auth_provider VARCHAR,
  profile_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- User portfolios
CREATE TABLE portfolios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  balance DECIMAL(15,2) DEFAULT 0,
  total_invested DECIMAL(15,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Investment positions
CREATE TABLE positions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  currency_pair VARCHAR NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  entry_price DECIMAL(10,5) NOT NULL,
  current_price DECIMAL(10,5) NOT NULL,
  status VARCHAR DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Deposits tracking
CREATE TABLE deposits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount DECIMAL(15,2) NOT NULL,
  crypto_address VARCHAR,
  transaction_hash VARCHAR,
  status VARCHAR DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  confirmed_at TIMESTAMP
);

-- Session management (for JWT/token invalidation)
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token VARCHAR,
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);
\`\`\`

## Security Best Practices

1. **HTTPS Only**: Always use HTTPS in production
2. **Environment Variables**: Never commit secrets to version control
3. **CSRF Protection**: Use CSRF tokens for all state-changing operations
4. **Rate Limiting**: Implement rate limiting on auth endpoints
5. **Password Security**: Use bcrypt or Argon2 for password hashing
6. **Token Expiration**: Implement token expiration and refresh mechanisms
7. ** 2FA**: Consider adding two-factor authentication
8. **Session Management**: Clear sessions on logout
9. **Secure Headers**: Set proper security headers
10. **Input Validation**: Validate and sanitize all user inputs

## Deployment

### Vercel + Supabase (Recommended)

1. Push code to GitHub
2. Connect to Vercel at [vercel.com](https://vercel.com)
3. Add environment variables in Vercel Settings
4. Supabase will work automatically with your deployed app

### Environment Variables for Production

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Google OAuth
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret

# URLs
NEXT_PUBLIC_APP_URL=https://your-domain.com
\`\`\`

## Testing

Test authentication flows with demo credentials:
- Email: `demo@forex.com`
- Password: `demo123`

For Google OAuth testing, use a test Google account.

## Troubleshooting

### "Redirect URI mismatch" error
- Ensure your redirect URI in Google Console matches exactly
- Include protocol (http/https) and port if applicable

### "Invalid credentials" error
- Check that environment variables are set correctly
- Verify user exists in database
- Check password hashing is working

### Session not persisting
- Clear browser cookies and localStorage
- Check middleware is configured correctly
- Verify session storage is enabled

## Next Steps

1. Choose your authentication provider (Supabase recommended)
2. Set up OAuth credentials
3. Configure environment variables
4. Update frontend components with provider-specific code
5. Test authentication flows
6. Deploy to production

For more details, refer to:
- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [NextAuth.js Docs](https://next-auth.js.org/getting-started/introduction)
- [Google OAuth 2.0 Docs](https://developers.google.com/identity/protocols/oauth2)
