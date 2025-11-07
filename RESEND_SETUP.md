# Resend Email Setup Guide

## Quick Setup (5 minutes)

### Step 1: Sign up for Resend
1. Go to [https://resend.com](https://resend.com)
2. Sign up for a free account (100 emails/day free)
3. Verify your email address

### Step 2: Get your API Key
1. After logging in, go to **API Keys** section
2. Click **Create API Key**
3. Give it a name (e.g., "RadAI Website")
4. Copy the API key (starts with `re_`)

### Step 3: Add API Key to your project
1. Create a file named `.env.local` in the root of your project
2. Add the following line:
   ```
   RESEND_API_KEY=re_your_actual_api_key_here
   ```
3. Replace `re_your_actual_api_key_here` with your actual API key

### Step 4: Verify your domain (Optional but Recommended)
For production, you should verify your domain:
1. Go to **Domains** in Resend dashboard
2. Add your domain (e.g., `radailabs.in`)
3. Add the DNS records they provide to your domain registrar
4. Once verified, update the `from` email in `app/api/demo/route.ts` to use your domain

### Step 5: Test the form
1. Start your development server: `npm run dev`
2. Go to `/demo` page
3. Fill out and submit the form
4. Check your email at `info@radailabs.in` for the demo request
5. The user will also receive a confirmation email

## What happens when someone submits the form?

1. **Email to you** (`info@radailabs.in`):
   - Contains all form details (name, email, institution, interest, message)
   - Subject: "New Demo Request from [Name]"

2. **Confirmation email to user**:
   - Thank you message
   - Confirmation that you'll respond within 24 hours
   - Information about your solutions

## Troubleshooting

- **Emails not sending?** Check that `RESEND_API_KEY` is set correctly in `.env.local`
- **Getting errors?** Make sure you've restarted your dev server after adding the API key
- **Domain verification?** For testing, you can use `onboarding@resend.dev` (already configured)
- **Production?** You must verify your domain to send from `info@radailabs.in`

## Free Tier Limits
- 100 emails per day
- 3,000 emails per month
- Perfect for most websites

For more information, visit [Resend Documentation](https://resend.com/docs)

