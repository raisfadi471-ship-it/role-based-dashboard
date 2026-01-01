import { SignInButton, SignUpButton, useUser } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { ArrowRight, Shield, Users, BarChart3 } from 'lucide-react'

const Home = () => {
  const { isSignedIn } = useUser()
  const navigate = useNavigate()

  useEffect(() => {
    if (isSignedIn) {
      navigate('/dashboard')
    }
  }, [isSignedIn, navigate])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">RoleDash</h1>
          <div className="flex gap-4">
            <SignInButton mode="modal">
              <button className="px-6 py-2 text-white hover:text-blue-300 transition-colors">
                Sign In
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Get Started
              </button>
            </SignUpButton>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Role-Based Dashboard
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            A modern, secure dashboard with role-based access control, CRUD operations, and beautiful UI
          </p>
          <SignUpButton mode="modal">
            <button className="inline-flex items-center px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2" size={20} />
            </button>
          </SignUpButton>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
            <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Shield size={24} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Secure Authentication</h3>
            <p className="text-gray-400">
              Powered by Clerk for enterprise-grade authentication and user management
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
            <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Users size={24} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Role-Based Access</h3>
            <p className="text-gray-400">
              Control access with admin, moderator, and user roles
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
            <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 size={24} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Full CRUD Operations</h3>
            <p className="text-gray-400">
              Manage users, products, and posts with complete data operations
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
