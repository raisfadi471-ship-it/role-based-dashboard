# Deploying to Netlify

## Method 1: Deploy via Netlify UI (Recommended)

### Step 1: Build the Project Locally (Optional Test)
```bash
npm run build
```

### Step 2: Push to GitHub
1. Create a new repository on GitHub
2. Initialize git and push your code:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Netlify
1. Go to [netlify.com](https://netlify.com) and sign in
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** and authorize Netlify
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click **"Show advanced"** → **"New variable"**
7. Add environment variable:
   - **Key**: `VITE_CLERK_PUBLISHABLE_KEY`
   - **Value**: `pk_test_anVzdC1ib2FyLTQuY2xlcmsuYWNjb3VudHMuZGV2JA`
8. Click **"Deploy site"**

### Step 4: Configure Clerk
After deployment, add your Netlify URL to Clerk:
1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Navigate to **Domains**
3. Add your Netlify domain (e.g., `your-app.netlify.app`)

---

## Method 2: Deploy via Netlify CLI

### Install Netlify CLI
```bash
npm install -g netlify-cli
```

### Login to Netlify
```bash
netlify login
```

### Initialize and Deploy
```bash
# Build the project
npm run build

# Deploy
netlify deploy --prod
```

Follow the prompts:
- Create & configure a new site: **Yes**
- Team: Choose your team
- Site name: Enter a unique name
- Publish directory: `dist`

### Add Environment Variable
```bash
netlify env:set VITE_CLERK_PUBLISHABLE_KEY pk_test_anVzdC1ib2FyLTQuY2xlcmsuYWNjb3VudHMuZGV2JA
```

---

## Method 3: Drag & Drop (Quick Test)

1. Build the project:
```bash
npm run build
```

2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)

3. Drag the `dist` folder to the drop zone

4. After deployment, go to **Site settings** → **Environment variables**

5. Add:
   - **Key**: `VITE_CLERK_PUBLISHABLE_KEY`
   - **Value**: `pk_test_anVzdC1ib2FyLTQuY2xlcmsuYWNjb3VudHMuZGV2JA`

6. Trigger a redeploy: **Deploys** → **Trigger deploy** → **Clear cache and deploy site**

---

## Important: Update Clerk Settings

After deploying to Netlify, you MUST add your Netlify URL to Clerk:

1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Select your application
3. Go to **Domains** in the sidebar
4. Click **Add domain**
5. Enter your Netlify URL: `https://your-app-name.netlify.app`
6. Save changes

---

## Troubleshooting

### Build Fails
- Ensure all dependencies are in `package.json`
- Check that build command is `npm run build`
- Verify Node version compatibility

### Blank Page After Deploy
- Check environment variables are set correctly
- Verify `netlify.toml` has correct redirects
- Check browser console for errors

### Authentication Not Working
- Ensure Netlify domain is added to Clerk
- Verify environment variable is set
- Check CORS settings in Clerk

### 404 on Page Refresh
- Ensure `netlify.toml` has the redirect rule
- Or use the `_redirects` file in `public` folder

---

## Continuous Deployment

Once connected to GitHub, Netlify will automatically:
- Deploy every push to `main` branch
- Create preview deployments for pull requests
- Run build checks before deploying

---

## Custom Domain (Optional)

1. Go to **Domain settings** in Netlify
2. Click **Add custom domain**
3. Follow DNS configuration instructions
4. Add the custom domain to Clerk as well

---

## Performance Tips

- Netlify automatically serves your site via CDN
- Enable **Asset Optimization** in Site settings
- Use **Split Testing** for A/B testing
- Enable **Analytics** to track visitors

---

Your app will be live at: `https://your-app-name.netlify.app`
