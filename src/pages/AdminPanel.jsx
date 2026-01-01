import { useData } from '../context/DataContext'
import Card from '../components/Card'
import { Shield, Users, Activity, Database, TrendingUp, AlertTriangle } from 'lucide-react'

const AdminPanel = () => {
  const { users, products, posts } = useData()

  const adminStats = [
    {
      name: 'Total Users',
      value: users.length,
      icon: Users,
      color: 'bg-blue-500',
      description: 'Registered users'
    },
    {
      name: 'Active Users',
      value: users.filter(u => u.status === 'active').length,
      icon: Activity,
      color: 'bg-green-500',
      description: 'Currently active'
    },
    {
      name: 'Database Size',
      value: (users.length + products.length + posts.length),
      icon: Database,
      color: 'bg-purple-500',
      description: 'Total records'
    },
    {
      name: 'Admin Users',
      value: users.filter(u => u.role === 'admin').length,
      icon: Shield,
      color: 'bg-red-500',
      description: 'Admin accounts'
    }
  ]

  const recentActivity = [
    { action: 'User Registration', user: 'New User', time: '2 minutes ago', type: 'success' },
    { action: 'Product Updated', user: 'Admin', time: '15 minutes ago', type: 'info' },
    { action: 'Post Published', user: 'Editor', time: '1 hour ago', type: 'success' },
    { action: 'User Deleted', user: 'Admin', time: '2 hours ago', type: 'warning' },
    { action: 'Product Created', user: 'Manager', time: '3 hours ago', type: 'success' },
  ]

  const systemHealth = [
    { name: 'API Response Time', value: '45ms', status: 'good', color: 'text-green-400' },
    { name: 'Database Status', value: 'Healthy', status: 'good', color: 'text-green-400' },
    { name: 'Storage Used', value: '234 MB', status: 'good', color: 'text-green-400' },
    { name: 'Active Sessions', value: '127', status: 'good', color: 'text-green-400' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-red-600 p-3 rounded-lg">
          <Shield size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
          <p className="text-gray-400">System administration and monitoring</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminStats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.name} className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm font-medium text-gray-300 mb-1">{stat.name}</p>
              <p className="text-xs text-gray-500">{stat.description}</p>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-blue-400" />
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`}></div>
                  <div>
                    <p className="text-white font-medium text-sm">{activity.action}</p>
                    <p className="text-gray-400 text-xs">by {activity.user}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Activity size={20} className="text-green-400" />
            System Health
          </h2>
          <div className="space-y-4">
            {systemHealth.map((item) => (
              <div key={item.name} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                <span className="text-gray-300 font-medium">{item.name}</span>
                <span className={`font-semibold ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Users size={20} className="text-purple-400" />
          User Distribution
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-700 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-white mb-2">
              {users.filter(u => u.role === 'admin').length}
            </div>
            <div className="text-sm text-gray-400 mb-2">Administrators</div>
            <div className="w-full bg-slate-600 rounded-full h-2">
              <div 
                className="bg-red-500 h-2 rounded-full" 
                style={{ width: `${(users.filter(u => u.role === 'admin').length / users.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-slate-700 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-white mb-2">
              {users.filter(u => u.role === 'moderator').length}
            </div>
            <div className="text-sm text-gray-400 mb-2">Moderators</div>
            <div className="w-full bg-slate-600 rounded-full h-2">
              <div 
                className="bg-purple-500 h-2 rounded-full" 
                style={{ width: `${(users.filter(u => u.role === 'moderator').length / users.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-slate-700 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-white mb-2">
              {users.filter(u => u.role === 'user').length}
            </div>
            <div className="text-sm text-gray-400 mb-2">Regular Users</div>
            <div className="w-full bg-slate-600 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full" 
                style={{ width: `${(users.filter(u => u.role === 'user').length / users.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-yellow-900 bg-opacity-20 border border-yellow-700">
        <div className="flex items-start gap-3">
          <AlertTriangle size={24} className="text-yellow-500 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">Admin Access Notice</h3>
            <p className="text-gray-300 text-sm">
              You have full administrative access to this dashboard. All actions are logged and monitored. 
              Please use your privileges responsibly.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default AdminPanel
