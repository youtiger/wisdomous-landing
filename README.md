# Wisdomous Waitlist

A standalone waitlist landing page for Wisdomous, built with Next.js, Clerk for authentication/waitlist management, and PostHog for analytics.

## Features

- 🚀 Next.js 15 with App Router
- 🔐 Clerk for waitlist management
- 📊 PostHog for analytics tracking
- 🎨 Tailwind CSS for styling
- 📱 Fully responsive design
- 🔍 SEO optimized
- ⚡ Ready for Vercel deployment

## Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd wisdomous-landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   
   Copy `.env.example` to `.env.local` and update with your keys:
   
   - **Clerk**: Get your keys from [Clerk Dashboard](https://dashboard.clerk.com)
   - **PostHog**: Get your key from [PostHog](https://app.posthog.com)

4. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to see your waitlist page.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

The site will be available at your custom domain (waitlist.wisdomous.io).

## Analytics Events

The following events are tracked in PostHog:

- `waitlist_form_submitted` - When user submits email
- `waitlist_signup_success` - When signup is successful
- `waitlist_signup_error` - When signup fails

## Customization

- **Branding**: Update the title, tagline, and benefits in `app/page.tsx`
- **Styling**: Modify colors and themes in `app/globals.css` and Tailwind config
- **Metadata**: Update SEO metadata in `app/layout.tsx`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

MIT