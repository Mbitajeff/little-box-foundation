# Deployment Guide for Vercel

## Quick Deploy Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Commit your changes:**
   ```bash
   git add .
   git commit -m "Ready for deployment - Little Box Foundation website"
   git push origin main
   ```

2. **Go to Vercel:**
   - Visit https://vercel.com
   - Sign in with your GitHub account (or create an account)

3. **Import your project:**
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

4. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)
   - Your site will be live!

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **For production:**
   ```bash
   vercel --prod
   ```

## Important Notes

- ✅ Build script is configured correctly
- ✅ All routes are set up (`/about`, `/what-we-do`, `/get-involved`, `/contact`)
- ✅ Images are in the `public/` folder
- ✅ No environment variables needed for basic deployment

## After Deployment

Your site will be available at: `https://your-project-name.vercel.app`

You can also add a custom domain later in Vercel settings.

