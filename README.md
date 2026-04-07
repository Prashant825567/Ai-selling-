# AI Store - Premium AI Assistants Website

A modern, futuristic e-commerce website for selling AI assistants built with React, TypeScript, Tailwind CSS, and Vite.

## 🤖 AI Products

### 1. **Jarvis AI** (Windows)
Your everyday AI companion with human-like conversations, daily automation, and smart reminders.

**Features:**
- Human-like Conversations
- Daily Life Automation
- Entertainment Control
- Smart Reminders
- News & Information
- Personalized Responses

### 2. **IRIS AI** (Windows)
The ultimate powerhouse for users who want deep ecosystem control and autonomous actions.

**Features:**
- **Mobile Link (Hardware Bridge)**
  - Android Hardware Control (Wi-Fi, Bluetooth, Flashlight)
  - Mobile Screen Execution (X/Y tap, swipe)
  - Device File Sync
  - Notification Intercept

- **Autonomous Research & RAG**
  - Deep Web Crawler with Llama 3
  - Codebase Oracle
  - Notion Integration

- **Premium Dev & Networks**
  - Live Web Forge (React/GSAP)
  - Network Wormholes
  - Macro Engine

- **Advanced AI Gen & Actions**
  - Autonomous Email Dispatch
  - WhatsApp Message Scheduling
  - HuggingFace Image Generation

- **Pro Security & OS Features**
  - Biometric Encryption
  - Ghost Coder
  - Screen OCR

### 3. **MJ AI** (Windows)
Advanced multilingual voice assistant with natural conversations.

**Features:**
- Multilingual Support (English, Arabic, French)
- Advanced Voice Recognition
- Google Gemini 2.0 Flash AI
- 3D Visualization with Three.js
- Browser Automation
- System Control
- 95% Accuracy Rate
- Progressive Web App

### 4. **Zara AI** (Android)
Full AI girlfriend experience with emotional intelligence.

**Features:**
- Voice + Chat Support
- Emotional Intelligence
- Multiple Voice Options
- Behavior Customization
- Phone & WhatsApp Calling
- App-to-App Integration
- 24/7 Availability
- Daily Conversations
- Private & Secure

## 🔐 Admin Panel

Access the admin dashboard to manage products and track sales.

**Login Credentials:**
- Username: `Prashant`
- Password: `Prashant`

**Admin Features:**
- View total products, sales, and revenue
- Update product prices
- Manage sales numbers
- Track individual product performance
- Data persists in browser localStorage

**Access URL:** `/admin`

## 🎨 Design Features

- **Futuristic/Sci-fi Design**: Dark theme with gradient accents
- **Premium/Luxury Feel**: Glassmorphism and smooth animations
- **Responsive**: Mobile-first design that works on all devices
- **Animated Background**: Mesh gradients with noise overlay
- **Smooth Navigation**: React Router with page transitions

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Tech Stack

- **React 19** - UI Framework
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Vite** - Build Tool
- **React Router** - Navigation

## 💳 Payment Integration

The website is prepared for Razorpay integration. Currently, the admin panel allows manual management of:
- Product prices
- Sales tracking
- Revenue calculation

To integrate Razorpay payment processing, contact the developer.

## 📱 Platform Compatibility

- **Jarvis AI**: Windows
- **IRIS AI**: Windows
- **MJ AI**: Windows
- **Zara AI**: Android

## 🌟 Features

- Multi-page website with dedicated pages for each AI
- Responsive navigation with mobile menu
- Feature-rich product pages
- Pricing plans with selection
- Admin dashboard with authentication
- Persistent data storage (localStorage)
- Beautiful UI/UX with smooth animations
- SEO-friendly structure

## 📄 Pages

- `/` - Home page with all AI products
- `/jarvis` - Jarvis AI details and pricing
- `/iris` - IRIS AI details and pricing
- `/mj` - MJ AI details and pricing
- `/zara` - Zara AI details and pricing
- `/admin` - Admin dashboard (protected)

## 🔧 Customization

### Changing Admin Credentials
Edit the credentials in `src/pages/AdminPage.tsx`:
```typescript
if (username === 'YourUsername' && password === 'YourPassword') {
  // ...
}
```

### Updating Prices
Use the admin panel at `/admin` to update prices dynamically, or edit the initial values in the product pages.

## 📝 License

This project is private and proprietary.

## 👨‍💻 Developer

Built with ❤️ using React, TypeScript, and Tailwind CSS
