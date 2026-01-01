# Quick Setup Guide

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Set Up Clerk Authentication

### 2.1 Create Clerk Account
1. Go to https://clerk.com
2. Sign up for a free account
3. Create a new application

### 2.2 Get Your Publishable Key
1. In Clerk Dashboard, go to **API Keys**
2. Copy your **Publishable Key**

### 2.3 Create Environment File
Create a file named `.env` in the project root:
```
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
```

## Step 3: Configure User Roles

### For Admin Access:
1. In Clerk Dashboard, go to **Users**
2. Click on a user (or sign up first to create one)
3. Go to the **Metadata** tab
4. In **Public metadata**, add:
```json
{
  "role": "admin"
}
```
5. Click **Save**

### Available Roles:
- `admin` - Full access including Admin Panel
- `moderator` - User and content management
- `user` - Basic access (default if no role set)

## Step 4: Run the Application
```bash
npm run dev
```

Open http://localhost:5173 in your browser

## Step 5: First Login
1. Click **Get Started** or **Sign In**
2. Create an account through Clerk
3. After signing in, you'll be redirected to the dashboard

## Step 6: Test Different Roles

### To test as Admin:
- Add `"role": "admin"` to your user's public metadata
- Refresh the page
- You should now see "Admin Panel" in the sidebar

### To test as Regular User:
- Remove the role metadata or set it to `"role": "user"`
- Refresh the page
- Admin Panel will be hidden

## Troubleshooting

### "Missing Clerk Publishable Key" Error
- Check that `.env` file exists in project root
- Verify the key starts with `pk_test_` or `pk_live_`
- Restart the dev server after creating `.env`

### Not seeing Admin Panel
- Verify you added the role to **Public metadata** (not Private)
- Check the role value is exactly `"admin"` (lowercase)
- Refresh the page after changing metadata
- Clear browser cache if needed

### Styles not loading
- Run `npm install` to ensure all dependencies are installed
- Check that Tailwind CSS is properly configured
- Restart the dev server

## Deploy to Vercel

### Quick Deploy:
1. Push code to GitHub
2. Go to https://vercel.com
3. Click **Import Project**
4. Select your repository
5. Add environment variable:
   - Name: `VITE_CLERK_PUBLISHABLE_KEY`
   - Value: Your Clerk publishable key
6. Click **Deploy**

### Using Vercel CLI:
```bash
npm install -g vercel
vercel
```

Follow the prompts and add your environment variable when asked.

## Next Steps

Once everything is running:
1. ✅ Explore the dashboard
2. ✅ Test CRUD operations (add/edit/delete users, products, posts)
3. ✅ Try the search functionality
4. ✅ Test pagination
5. ✅ Switch between different roles to see access differences
6. ✅ Customize the design to make it your own!

## Need Help?

- Clerk Docs: https://clerk.com/docs
- React Docs: https://react.dev
- TailwindCSS Docs: https://tailwindcss.com
- Vite Docs: https://vitejs.dev

Happy coding! 🚀
