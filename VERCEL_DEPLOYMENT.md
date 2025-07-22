# Vercel Deployment Guide

This document provides instructions for deploying the XLabsGH Classroom Chronicles application to Vercel.

## Prerequisites

1. A [Vercel](https://vercel.com) account
2. Git installed on your local machine
3. Node.js and npm installed on your local machine

## Deployment Steps

### 1. Prepare Your Project

The project has already been configured for Vercel deployment with:
- A `vercel.json` configuration file
- SPA routing support
- Proper favicon and branding
- Build optimization

### 2. Deploy to Vercel

#### Option 1: Deploy via Vercel Dashboard

1. Log in to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Configure the project:
   - Framework Preset: Vite
   - Build Command: `npm run build:vercel`
   - Output Directory: `dist`
5. Click "Deploy"

#### Option 2: Deploy via Vercel CLI

1. Install the Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Log in to Vercel:
   ```bash
   vercel login
   ```

3. Deploy from the project directory:
   ```bash
   vercel
   ```

4. Follow the prompts to configure your deployment.

### 3. Environment Variables

If your application requires any environment variables, you can set them in the Vercel dashboard:

1. Go to your project in the Vercel dashboard
2. Navigate to "Settings" > "Environment Variables"
3. Add the required variables

Refer to the `.env.example` file for the list of environment variables used by the application.

### 4. Custom Domain (Optional)

1. Go to your project in the Vercel dashboard
2. Navigate to "Settings" > "Domains"
3. Add your custom domain and follow the verification steps

### 5. Continuous Deployment

Vercel automatically sets up continuous deployment from your Git repository. Any changes pushed to the main branch will trigger a new deployment.

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Check the build logs in the Vercel dashboard
   - Ensure all dependencies are properly installed
   - Verify that the build command is correct

2. **Routing Issues**
   - Ensure the `vercel.json` file is properly configured
   - Check that the `_redirects` file is being generated in the build output

3. **Environment Variable Issues**
   - Verify that all required environment variables are set in the Vercel dashboard
   - Check that the environment variables are being properly accessed in the code

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Router with Vercel](https://vercel.com/guides/using-react-router-with-vercel)