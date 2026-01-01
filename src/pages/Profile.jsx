import { useUser } from '@clerk/clerk-react'
import Card from '../components/Card'
import { User, Mail, Shield, Calendar, CheckCircle } from 'lucide-react'

const Profile = () => {
  const { user } = useUser()
  const userRole = user?.publicMetadata?.role || 'user'

  const profileInfo = [
    {
      label: 'Full Name',
      value: `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'Not set',
      icon: User
    },
    {
      label: 'Email',
      value: user?.primaryEmailAddress?.emailAddress || 'Not set',
      icon: Mail
    },
    {
      label: 'Role',
      value: userRole.charAt(0).toUpperCase() + userRole.slice(1),
      icon: Shield
    },
    {
      label: 'Member Since',
      value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Not available',
      icon: Calendar
    }
  ]

  const rolePermissions = {
    admin: [
      'Full access to all features',
      'User management',
      'System administration',
      'View analytics',
      'Manage products and posts',
      'Access admin panel'
    ],
    moderator: [
      'Manage users (limited)',
      'Manage products',
      'Manage posts',
      'View analytics',
      'Content moderation'
    ],
    user: [
      'View dashboard',
      'Manage products',
      'Manage posts',
      'View own profile',
      'Basic access'
    ]
  }

  const permissions = rolePermissions[userRole] || rolePermissions.user

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-white">Profile</h1>
        <p className="text-gray-400 mt-1">Manage your account information and settings</p>
      </div>

      <Card className="p-8">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
            {user?.firstName?.[0] || 'U'}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">
              {user?.firstName || 'User'} {user?.lastName || ''}
            </h2>
            <p className="text-gray-400">{user?.primaryEmailAddress?.emailAddress}</p>
            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
              userRole === 'admin' ? 'bg-red-600 text-white' :
              userRole === 'moderator' ? 'bg-purple-600 text-white' :
              'bg-blue-600 text-white'
            }`}>
              {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profileInfo.map((info) => {
            const Icon = info.icon
            return (
              <div key={info.label} className="bg-slate-700 p-4 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Shield size={20} className="text-blue-400" />
          Your Permissions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {permissions.map((permission, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-slate-700 rounded-lg">
              <CheckCircle size={18} className="text-green-400 flex-shrink-0" />
              <span className="text-gray-300">{permission}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Account Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-slate-700 rounded-lg">
            <p className="text-3xl font-bold text-white mb-1">
              {Math.floor((Date.now() - new Date(user?.createdAt).getTime()) / (1000 * 60 * 60 * 24))}
            </p>
            <p className="text-gray-400 text-sm">Days Active</p>
          </div>
          <div className="text-center p-4 bg-slate-700 rounded-lg">
            <p className="text-3xl font-bold text-white mb-1">
              {user?.primaryEmailAddress?.verification?.status === 'verified' ? 'Yes' : 'No'}
            </p>
            <p className="text-gray-400 text-sm">Email Verified</p>
          </div>
          <div className="text-center p-4 bg-slate-700 rounded-lg">
            <p className="text-3xl font-bold text-white mb-1">Active</p>
            <p className="text-gray-400 text-sm">Account Status</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-blue-900 bg-opacity-20 border border-blue-700">
        <h2 className="text-lg font-semibold text-blue-400 mb-2">Need to update your information?</h2>
        <p className="text-gray-300 text-sm mb-4">
          Your account details are managed through Clerk. Click your profile picture in the sidebar to access account settings.
        </p>
      </Card>
    </div>
  )
}

export default Profile
