# Netlify Deployment Guide

This guide explains how to deploy your React SPA to Netlify with proper environment variable configuration.

## Prerequisites

- A Netlify account
- Your Supabase project URL and anon key
- Your project code pushed to a Git repository (GitHub, GitLab, or Bitbucket)

## Step 1: Deploy to Netlify

1. Go to [Netlify](https://www.netlify.com) and sign in
2. Click "Add new site" > "Import an existing project"
3. Connect your Git repository
4. Configure build settings:
   - **Build command**: `npm run build:client` (or `pnpm build:client`)
   - **Publish directory**: `dist/spa`
5. Click "Deploy site"

## Step 2: Configure Environment Variables

**IMPORTANT**: You must set environment variables BEFORE or immediately after the first deployment, then trigger a new build.

1. In Netlify Dashboard, go to **Site settings** > **Environment variables**
2. Click **Add a variable** and add the following:

### Required Variables

These are required for login and content management to work:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**How to find these values:**
- Go to your [Supabase Dashboard](https://app.supabase.com)
- Select your project
- Go to **Settings** > **API**
- Copy the **Project URL** → `VITE_SUPABASE_URL`
- Copy the **anon/public** key → `VITE_SUPABASE_ANON_KEY`

### Optional Variables

If you're using a separate Express backend (not Netlify Functions):

```
VITE_API_URL=https://your-backend-url.com
```

If your backend needs to know the frontend URL for CORS:

```
FRONTEND_URL=https://your-site.netlify.app
```

**Note**: The backend CORS configuration now automatically allows all `*.netlify.app` domains, so you typically don't need to set `FRONTEND_URL` unless using a custom domain.

## Step 3: Redeploy

After adding environment variables:

1. Go to **Deploys** tab
2. Click **Trigger deploy** > **Clear cache and deploy site**

**CRITICAL**: Environment variables only take effect after a new build. The app will not work correctly until you redeploy after setting the variables.

## Step 4: Verify Deployment

1. Visit your Netlify site URL
2. Navigate to `/admin` - the login page should load
3. Try logging in - it should work without "Failed to fetch" errors

## Troubleshooting

### "Failed to fetch" Error

If you see "Failed to fetch" when logging in or making API calls:

1. **Check environment variables**: 
   - Go to Netlify Dashboard > Site settings > Environment variables
   - Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set
   - Check that the values don't have extra spaces or quotes
   - The URL should start with `https://` and end with `.supabase.co`

2. **Redeploy after setting variables**:
   - Environment variables only take effect after a new build
   - Go to **Deploys** tab > **Trigger deploy** > **Clear cache and deploy site**
   - Wait for the deployment to complete

3. **Check browser console**:
   - Open browser DevTools (F12) > Console tab
   - Look for specific error messages
   - Check for "Supabase Configuration Error" messages
   - The console will show helpful error messages if variables are missing

4. **Verify Supabase URL**:
   - Test your Supabase URL directly: `https://your-project-id.supabase.co/rest/v1/`
   - Make sure your Supabase project is active (not paused)
   - Check that authentication is enabled in Supabase dashboard

5. **Verify API endpoints**:
   - If using Express API via Netlify Functions, check that requests go to `/api/*`
   - The app uses relative URLs by default, which work with Netlify Functions
   - If you have a separate backend, set `VITE_API_URL` environment variable

### CORS Issues

The backend now automatically allows all Netlify domains (`*.netlify.app`). If you're still getting CORS errors:

1. **Check the error message**: The API client now provides clearer error messages
2. **Verify backend deployment**: Make sure your Express backend (Netlify Functions) is deployed
3. **Check Netlify Functions logs**: Go to Netlify Dashboard > Functions to see backend logs
4. **Custom domains**: If using a custom domain, you may need to add it to `server/index.ts` or set `FRONTEND_URL` environment variable

### Routes Not Working

If direct navigation to routes like `/admin` shows 404:

- The `netlify.toml` file should already have the SPA redirect rule
- Verify the file is in your repository root
- Check that the redirect rule is present in the deployed site

## Environment Variable Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | Yes | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Yes | Your Supabase anonymous key |
| `VITE_API_URL` | No | Express backend URL (if separate) |
| `FRONTEND_URL` | No | Frontend URL (for backend CORS config) |

## Notes

- All `VITE_*` variables are exposed to the browser (this is expected for Supabase)
- Never commit `.env` files with real credentials to Git
- Use Netlify's environment variables for production secrets
- The `netlify.toml` file handles SPA routing automatically
