import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { UserButton, useUser } from '@clerk/clerk-react'
import { Menu, X, LayoutDashboard, Users, Package, FileText, Shield, User } from 'lucide-react'

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()
  const { user } = useUser()

  const userRole = user?.publicMetadata?.role || 'user'

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['user', 'admin', 'moderator'] },
    { name: 'Users', href: '/users', icon: Users, roles: ['admin', 'moderator'] },
    { name: 'Products', href: '/products', icon: Package, roles: ['user', 'admin', 'moderator'] },
    { name: 'Posts', href: '/posts', icon: FileText, roles: ['user', 'admin', 'moderator'] },
    { name: 'Profile', href: '/profile', icon: User, roles: ['user', 'admin', 'moderator'] },
    { name: 'Admin Panel', href: '/admin', icon: Shield, roles: ['admin'] },
  ]

  const filteredNavigation = navigation.filter(item => item.roles.includes(userRole))

  return (
    <div className="min-h-screen bg-slate-900">
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 transform transition-transform duration-200 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between h-16 px-6 bg-slate-900">
          <span className="text-xl font-bold text-white">Dashboard</span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-400 hover:text-white lg:hidden"
          >
            <X size={24} />
          </button>
        </div>
        <nav className="px-4 py-6 space-y-2">
          {filteredNavigation.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon size={20} className="mr-3" />
                {item.name}
              </Link>
            )
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-slate-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <UserButton afterSignOutUrl="/" />
              <div className="text-sm">
                <p className="font-medium text-white">{user?.firstName || 'User'}</p>
                <p className="text-xs text-gray-400 capitalize">{userRole}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`transition-all duration-200 ${sidebarOpen ? 'lg:pl-64' : ''}`}>
        <div className="sticky top-0 z-40 flex items-center h-16 px-6 bg-slate-800 border-b border-slate-700">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-white"
          >
            <Menu size={24} />
          </button>
          <div className="ml-4 text-lg font-semibold text-white">
            {filteredNavigation.find(item => item.href === location.pathname)?.name || 'Dashboard'}
          </div>
        </div>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
