import { useData } from '../context/DataContext'
import { useUser } from '@clerk/clerk-react'
import Card from '../components/Card'
import { Users, Package, FileText, TrendingUp } from 'lucide-react'

const Dashboard = () => {
  const { users, products, posts } = useData()
  const { user } = useUser()
  const userRole = user?.publicMetadata?.role || 'user'

  const stats = [
    {
      name: 'Total Users',
      value: users.length,
      icon: Users,
      color: 'bg-blue-500',
      visible: ['admin', 'moderator']
    },
    {
      name: 'Products',
      value: products.length,
      icon: Package,
      color: 'bg-green-500',
      visible: ['user', 'admin', 'moderator']
    },
    {
      name: 'Posts',
      value: posts.length,
      icon: FileText,
      color: 'bg-purple-500',
      visible: ['user', 'admin', 'moderator']
    },
    {
      name: 'Active',
      value: users.filter(u => u.status === 'active').length,
      icon: TrendingUp,
      color: 'bg-orange-500',
      visible: ['admin', 'moderator']
    }
  ]

  const visibleStats = stats.filter(stat => stat.visible.includes(userRole))

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back, {user?.firstName || 'User'}!
        </h1>
        <p className="text-gray-400">Here's what's happening with your dashboard today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleStats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.name} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium">{stat.name}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Recent Products</h2>
          <div className="space-y-3">
            {products.slice(0, 5).map((product) => (
              <div key={product.id} className="flex items-center justify-between py-2 border-b border-slate-700">
                <div>
                  <p className="text-white font-medium">{product.name}</p>
                  <p className="text-sm text-gray-400">{product.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">${product.price}</p>
                  <p className="text-sm text-gray-400">Stock: {product.stock}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Recent Posts</h2>
          <div className="space-y-3">
            {posts.slice(0, 5).map((post) => (
              <div key={post.id} className="py-2 border-b border-slate-700">
                <p className="text-white font-medium">{post.title}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-sm text-gray-400">{post.author}</p>
                  <span className={`text-xs px-2 py-1 rounded ${
                    post.status === 'published' ? 'bg-green-600' : 'bg-yellow-600'
                  } text-white`}>
                    {post.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {userRole === 'admin' && (
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">User Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-slate-700 rounded-lg">
              <p className="text-2xl font-bold text-white">{users.filter(u => u.role === 'admin').length}</p>
              <p className="text-gray-400 mt-1">Admins</p>
            </div>
            <div className="text-center p-4 bg-slate-700 rounded-lg">
              <p className="text-2xl font-bold text-white">{users.filter(u => u.role === 'moderator').length}</p>
              <p className="text-gray-400 mt-1">Moderators</p>
            </div>
            <div className="text-center p-4 bg-slate-700 rounded-lg">
              <p className="text-2xl font-bold text-white">{users.filter(u => u.role === 'user').length}</p>
              <p className="text-gray-400 mt-1">Users</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Dashboard
