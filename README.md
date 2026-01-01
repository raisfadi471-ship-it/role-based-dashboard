# Role-Based Dashboard

A modern, production-ready React dashboard with role-based access control, authentication, and full CRUD operations.

## 🚀 Features

- **Authentication**: Powered by Clerk for secure user management
- **Role-Based Access Control**: Admin, Moderator, and User roles with different permissions
- **CRUD Operations**: Complete Create, Read, Update, Delete functionality for:
  - Users
  - Products
  - Posts
- **Search & Pagination**: Fast search across all data with smart pagination
- **Modern UI**: Built with React, TailwindCSS, and Lucide icons
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **State Management**: Context API for global state
- **Reusable Components**: Modular architecture with custom hooks

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Routing**: React Router v6
- **Authentication**: Clerk
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Vercel

## 📦 Installation

1. **Clone and install dependencies**:
```bash
npm install
```

2. **Set up Clerk Authentication**:
   - Go to [clerk.com](https://clerk.com) and create an account
   - Create a new application
   - Copy your Publishable Key
   - Create a `.env` file in the root directory:
   ```
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
   ```

3. **Configure User Roles** (Important):
   - In Clerk Dashboard, go to your application
   - Navigate to **Users** → Select a user → **Metadata**
   - Add to **Public Metadata**:
   ```json
   {
     "role": "admin"
   }
   ```
   - Available roles: `admin`, `moderator`, `user`

## 🚀 Running Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Card.jsx
│   ├── Layout.jsx
│   ├── Modal.jsx
│   ├── Pagination.jsx
│   ├── ProtectedRoute.jsx
│   └── SearchBar.jsx
├── context/            # Global state management
│   └── DataContext.jsx
├── hooks/              # Custom React hooks
│   └── usePagination.js
├── pages/              # Page components
│   ├── AdminPanel.jsx
│   ├── Dashboard.jsx
│   ├── Home.jsx
│   ├── Posts.jsx
│   ├── Products.jsx
│   ├── Profile.jsx
│   └── Users.jsx
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 👥 User Roles & Permissions

### Admin
- Full access to all features
- User management
- Access to Admin Panel
- System monitoring
- All CRUD operations

### Moderator
- Limited user management
- Product and post management
- Content moderation
- View analytics

### User
- View dashboard
- Manage products
- Manage posts
- View own profile

## 🔐 Authentication Flow

1. User lands on home page
2. Sign up or sign in via Clerk
3. After authentication, redirected to dashboard
4. Role-based routes protect admin-only pages
5. Sidebar shows role-appropriate navigation

## 📊 Features Breakdown

### Dashboard
- Overview statistics
- Recent products and posts
- User distribution (admin only)
- Role-based data visibility

### Users Management (Admin/Moderator)
- View all users in table format
- Search users by name, email, or role
- Add new users
- Edit user details
- Delete users
- Pagination support

### Products
- Grid view of products
- Search by name or category
- Add/Edit/Delete products
- Stock tracking
- Price management

### Posts
- Card-based post listing
- Create and publish posts
- Edit existing posts
- Category management
- Draft/Published status

### Admin Panel (Admin Only)
- System statistics
- User distribution charts
- Recent activity log
- System health monitoring

### Profile
- View user information
- Role and permissions display
- Account statistics
- Email verification status

## 🚀 Deployment to Vercel

### Option 1: Via Git
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variable:
   - `VITE_CLERK_PUBLISHABLE_KEY`
5. Deploy!

### Option 2: Via Vercel CLI
```bash
npm install -g vercel
vercel
```

## 🎨 Customization

### Adding a New Role
1. Update `DataContext.jsx` to include role logic
2. Modify `Layout.jsx` navigation filters
3. Update `ProtectedRoute.jsx` if needed
4. Add role in Clerk metadata

### Adding New CRUD Entity
1. Add state and CRUD functions in `DataContext.jsx`
2. Create new page component in `pages/`
3. Add route in `App.jsx`
4. Add navigation item in `Layout.jsx`

### Styling
- Modify `tailwind.config.js` for theme changes
- Update color schemes in components
- Customize `index.css` for global styles

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📝 Data Persistence

Currently uses **localStorage** for data persistence. For production:
- Replace with REST API calls
- Connect to backend (Node.js, Express, etc.)
- Use database (MongoDB, PostgreSQL, etc.)

## 🤝 Contributing

This is a portfolio/learning project. Feel free to fork and customize!

## 📄 License

MIT License - Feel free to use this project for learning and portfolio purposes.

## 🎯 Learning Outcomes

This project demonstrates:
- ✅ React fundamentals (hooks, state, props)
- ✅ Authentication & Authorization
- ✅ Role-based access control
- ✅ Context API for state management
- ✅ React Router for navigation
- ✅ CRUD operations
- ✅ Search & Pagination
- ✅ Reusable components
- ✅ Custom hooks
- ✅ Modern UI/UX patterns
- ✅ Production deployment

## 🐛 Common Issues

### Issue: "Missing Clerk Publishable Key"
**Solution**: Make sure you've created `.env` file with `VITE_CLERK_PUBLISHABLE_KEY`

### Issue: "Not authorized for admin panel"
**Solution**: Add `"role": "admin"` to user's public metadata in Clerk Dashboard

### Issue: Tailwind styles not working
**Solution**: Run `npm install` and restart dev server

## 📧 Support

For issues or questions:
- Check Clerk documentation: [clerk.com/docs](https://clerk.com/docs)
- Review React Router docs: [reactrouter.com](https://reactrouter.com)
- Check Vite docs: [vitejs.dev](https://vitejs.dev)

---

Built with ❤️ using React, Clerk, and TailwindCSS
