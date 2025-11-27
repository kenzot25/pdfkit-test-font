# Deploy to Vercel

This guide will help you deploy the PDFKit Font Tester to Vercel with `test-font.html` as the default page.

## Prerequisites

1. Install Vercel CLI (if deploying via CLI):
   ```bash
   npm i -g vercel
   ```

2. Make sure you have a Vercel account at [vercel.com](https://vercel.com)

## Deployment Steps

### Option 1: Deploy via Vercel CLI

1. **Build the project first** (required):
   ```bash
   yarn install
   yarn build
   ```

2. **Deploy to Vercel**:
   ```bash
   vercel
   ```

3. **For production deployment**:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Go to [vercel.com](https://vercel.com) and:**
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect the settings from `vercel.json`
   - Click "Deploy"

3. **Vercel will automatically:**
   - Run `yarn install`
   - Run `yarn build` (via `vercel-build` script)
   - Deploy the site with `test-font.html` as the default page

## Configuration Files

- **`vercel.json`**: Configures routing to serve `test-font.html` as the default page
- **`.vercelignore`**: Excludes unnecessary files from deployment
- **`package.json`**: Includes `vercel-build` script that runs the build

## What Gets Deployed

- `test-font.html` - The main font tester page
- `js/pdfkit.standalone.js` - The built PDFKit library (created by `yarn build`)
- All other static files in the root directory

## After Deployment

Once deployed, your site will be available at:
- `https://your-project-name.vercel.app`
- The root URL (`/`) will automatically serve `test-font.html`

## Troubleshooting

### Build fails
- Make sure `yarn build` works locally first
- Check that all dependencies are in `package.json`

### PDFKit not loading
- Verify that `js/pdfkit.standalone.js` exists after build
- Check browser console for 404 errors

### Font upload not working
- This is expected - file uploads work in browser but files are stored in memory only
- For persistent storage, you'd need a backend API

## Environment Variables

No environment variables are required for this deployment.

## Custom Domain

After deployment, you can add a custom domain in the Vercel dashboard:
1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain

