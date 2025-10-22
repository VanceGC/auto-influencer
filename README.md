# Auto Influencer

![Auto Influencer Logo](client/public/logo-with-text.png)

**Automate Your Social Media With AI-Powered Content**

Auto Influencer is a comprehensive social media automation platform designed for influencers and content creators. Generate stunning photos and videos, craft engaging captions, and schedule posts across all your social media platforms automatically.

## 🚀 Features

- **AI Image Generation**: Create professional-quality images with AI
- **AI Video Creation**: Generate engaging videos with AI avatars (HeyGen integration)
- **Smart Caption Writing**: AI-powered captions with hashtag suggestions
- **Smart Scheduling**: Post at optimal times for maximum engagement
- **Multi-Platform Support**: Instagram, Facebook, Twitter, TikTok, YouTube
- **Content Templates**: Save and reuse your best prompts
- **Subscription Management**: Stripe-powered billing with 14-day free trial
- **Admin Dashboard**: Manage users, subscriptions, and platform settings

## 💰 Pricing

- **Starter**: $29/month - 20 posts, 20 images, 2 videos, 3 accounts
- **Creator**: $79/month - 100 posts, 100 images, 10 videos, 10 accounts
- **Pro**: $199/month - 300 posts, 300 images, 30 videos, unlimited accounts

All plans include a 14-day free trial with no credit card required.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS 4, shadcn/ui
- **Backend**: Express, tRPC, Node.js
- **Database**: MySQL with Drizzle ORM
- **Authentication**: Manus OAuth
- **Payments**: Stripe
- **AI Services**: Manus Image Generation, LLM, HeyGen (video)
- **Social Media**: Ayrshare API (integration ready)

## 📦 Installation

### Development

```bash
# Install dependencies
pnpm install

# Set up environment variables
# Add your API keys for Stripe, Ayrshare, HeyGen, etc.

# Push database schema
pnpm db:push

# Start development server
pnpm dev
```

### Production Deployment

**For CyberPanel Users** (Recommended if you already have CyberPanel):
- See [CYBERPANEL_DEPLOYMENT.md](./CYBERPANEL_DEPLOYMENT.md) for step-by-step guide
- Works with existing public_html folder structure
- Includes OpenLiteSpeed reverse proxy configuration

**For Fresh Ubuntu 24.04 Server**:
- See [QUICKSTART.md](./QUICKSTART.md) for 15-minute setup
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions
- Includes Nginx, PM2, and SSL configuration

## 🔑 Required Environment Variables

```env
# Database
DATABASE_URL=mysql://user:password@host:port/database

# Stripe (for payments)
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Ayrshare (for social media posting)
AYRSHARE_API_KEY=AYRSHR-...

# App Configuration
VITE_APP_TITLE=Auto Influencer
VITE_APP_LOGO=/logo.png
VITE_APP_URL=https://autoinfluencer.app
```

## 🚧 Integration Status

### ✅ Fully Implemented
- User authentication and authorization
- Stripe subscription management
- AI image generation
- AI caption generation
- Usage tracking and limits
- Admin panel
- Beautiful UI/UX

### ⚠️ Ready for Integration
- **Ayrshare**: Social media posting (requires API key)
- **HeyGen**: AI video generation (requires API key)

See `ayrshare_integration_guide.md` for detailed integration instructions.

## 📝 License

MIT

## 🌐 Domain

Production: https://autoinfluencer.app

---

Built with ❤️ for influencers and content creators

