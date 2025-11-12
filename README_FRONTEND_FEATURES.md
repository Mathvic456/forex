# Frontend Features Guide

## Overview
This guide documents all the features implemented in the ForexElite frontend platform.

## Dashboard Features

### 1. Portfolio Overview
- **Total Balance Display**: Shows current account balance
- **Profit/Loss Tracking**: Real-time P&L calculation
- **Return Percentage**: Visual indicator of investment performance
- **Total Invested**: Shows total capital invested

### 2. Active Investment Positions
- **Quick View**: Displays first 3 active positions on dashboard
- **See All Button**: Navigate to `/dashboard/all-positions` for full position list
- **Position Details**:
  - Currency pair (e.g., EUR/USD, GBP/JPY)
  - Entry price
  - Current amount (total value)
  - Profit/Loss in dollars
  - Current price
  - Percentage change

### 3. All Positions Page
- **Full Investment List**: View all active investment positions
- **Pagination**: Navigate through positions (10 per page)
- **Detailed View**: Each position shows:
  - Currency pair
  - Entry price
  - Current price
  - Amount invested
  - Total profit/loss
  - Change percentage
- **Route**: `/dashboard/all-positions`

### 4. Deposit System
- **Deposit Form**: Multi-step deposit process
  1. Enter deposit amount
  2. View returns calculator showing expected returns
  3. Click "Confirm Deposit"
  4. See crypto payment address options (Bitcoin, Ethereum, USDT)
  5. Confirm deposit sent
  6. Receive confirmation modal with message about email confirmation

### 5. Expected Returns Calculator
- **Calculation**: Based on 18.5% annual return rate
- **Projections**: Shows 3-month, 6-month, and 12-month projections
- **Display Format**: Shows expected return amount and total value

## Authentication Pages

### Login Page
- **Route**: `/login`
- **Features**:
  - Email and password input
  - Form validation
  - Demo credentials: demo@forex.com / demo123
  - Link to signup page
  - Error handling

### Signup Page
- **Route**: `/signup`
- **Features**:
  - Full name, email, and password input
  - Form validation
  - Password confirmation
  - Link to login page
  - User account creation

## Landing Page Features

### Hero Section
- **Headline**: "Professional Forex Investment Management"
- **Subheading**: Clear value proposition
- **Call-to-Action**: Get Started button linking to signup

### Features Section
- **Feature Cards**: Highlights key platform benefits
- **Icons**: Visual representation of each feature
- **Descriptions**: Clear explanations of platform capabilities

### Statistics Section
- **Key Metrics**: Shows company achievements
- **Investor Count**: Total active investors
- **Assets Under Management**: Total AUM
- **Average Return**: Historical return rate

### Call-to-Action Section
- **Promotional Content**: Encourages user signup
- **Button**: Direct link to signup page

## Footer Content Pages

### About Page
- **Route**: `/footer/about`
- **Sections**:
  - Mission statement
  - Company background
  - Team expertise
  - Why choose ForexElite

### Terms of Service Page
- **Route**: `/footer/terms`
- **Sections**:
  - Agreement to terms
  - Use license
  - Disclaimer
  - Limitations
  - Accuracy of materials
  - Modifications

### Privacy Policy Page
- **Route**: `/footer/privacy`
- **Sections**:
  - Introduction
  - Information collection and use
  - Data security
  - Data protection rights
  - Policy changes
  - Contact information

### Contact Page
- **Route**: `/footer/contact`
- **Features**:
  - Contact information (email, phone, address, hours)
  - Contact form with validation
  - Email, name, subject, and message fields
  - Form submission handling

## Navigation

### Header Navigation
- **Logo**: Links to home page
- **Navigation Links**: Dashboard (authenticated), Login/Logout (unauthenticated)
- **User Display**: Shows welcome message when logged in

### Footer Navigation
- **Platform Links**: Dashboard, Portfolio, Deposit
- **Company Links**: About, Contact, Compliance
- **Legal Links**: Terms, Privacy, Disclaimer

## Responsive Design

- **Mobile**: Single column layout for all pages
- **Tablet**: Optimized 2-column layouts
- **Desktop**: Full 3+ column layouts with maximum width container

## Styling System

### Color Scheme
- **Primary Color**: Deep blue (#1F0FFF)
- **Secondary Color**: Gold (#D2AA50)
- **Background**: Light white
- **Text**: Dark foreground colors

### Typography
- **Headings**: Bold, larger sizes for hierarchy
- **Body Text**: Regular weight, readable sizes
- **Utility Text**: Smaller sizes for secondary information

## Data Persistence

### LocalStorage Usage
- **User Data**: Current logged-in user information
- **Session Data**: Temporary deposit form data
- **Authentication**: Token and user credentials

### Demo Data
- Sample portfolio with 5 active positions
- Pre-populated investment positions for demo purposes
- Mock returns calculations

## Deployment

### Environment Variables
- `NEXT_PUBLIC_API_URL`: Backend API URL (defaults to localhost:3000)

### Build & Deploy
1. Install dependencies: `npm install`
2. Build: `npm run build`
3. Deploy to Vercel or your hosting provider

## Future Enhancements

- Real-time price updates via WebSocket
- Advanced portfolio analytics
- Historical performance charts
- Withdrawal functionality
- Email notifications
- Two-factor authentication
- Admin dashboard
- Mobile app
