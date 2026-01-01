import { createContext, useContext, useState, useEffect } from 'react'
import { useUser } from '@clerk/clerk-react'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const { user } = useUser()
  const [users, setUsers] = useState([])
  const [products, setProducts] = useState([])
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const storedUsers = localStorage.getItem('dashboard_users')
    const storedProducts = localStorage.getItem('dashboard_products')
    const storedPosts = localStorage.getItem('dashboard_posts')

    if (storedUsers) {
      setUsers(JSON.parse(storedUsers))
    } else {
      const mockUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active', createdAt: '2024-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'admin', status: 'active', createdAt: '2024-02-20' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user', status: 'inactive', createdAt: '2024-03-10' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'user', status: 'active', createdAt: '2024-04-05' },
        { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'moderator', status: 'active', createdAt: '2024-05-12' },
      ]
      setUsers(mockUsers)
      localStorage.setItem('dashboard_users', JSON.stringify(mockUsers))
    }

    if (storedProducts) {
      setProducts(JSON.parse(storedProducts))
    } else {
      const mockProducts = [
        { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299.99, stock: 45, status: 'active' },
        { id: 2, name: 'Wireless Mouse', category: 'Accessories', price: 29.99, stock: 120, status: 'active' },
        { id: 3, name: 'Mechanical Keyboard', category: 'Accessories', price: 149.99, stock: 67, status: 'active' },
        { id: 4, name: '4K Monitor', category: 'Electronics', price: 599.99, stock: 23, status: 'active' },
        { id: 5, name: 'USB-C Hub', category: 'Accessories', price: 49.99, stock: 89, status: 'active' },
        { id: 6, name: 'Webcam HD', category: 'Electronics', price: 79.99, stock: 34, status: 'inactive' },
        { id: 7, name: 'Desk Lamp', category: 'Office', price: 39.99, stock: 56, status: 'active' },
        { id: 8, name: 'Ergonomic Chair', category: 'Furniture', price: 399.99, stock: 12, status: 'active' },
      ]
      setProducts(mockProducts)
      localStorage.setItem('dashboard_products', JSON.stringify(mockProducts))
    }

    if (storedPosts) {
      setPosts(JSON.parse(storedPosts))
    } else {
      const mockPosts = [
        { id: 1, title: 'Getting Started with React', author: 'John Doe', category: 'Tutorial', status: 'published', date: '2024-06-01' },
        { id: 2, title: 'Advanced State Management', author: 'Jane Smith', category: 'Guide', status: 'published', date: '2024-06-15' },
        { id: 3, title: 'Building REST APIs', author: 'Bob Johnson', category: 'Tutorial', status: 'draft', date: '2024-07-01' },
        { id: 4, title: 'Authentication Best Practices', author: 'Alice Brown', category: 'Security', status: 'published', date: '2024-07-20' },
        { id: 5, title: 'Deployment Strategies', author: 'Charlie Wilson', category: 'DevOps', status: 'published', date: '2024-08-05' },
      ]
      setPosts(mockPosts)
      localStorage.setItem('dashboard_posts', JSON.stringify(mockPosts))
    }
  }, [])

  const getUserRole = () => {
    return user?.publicMetadata?.role || 'user'
  }

  const addUser = (userData) => {
    const newUser = {
      id: Math.max(0, ...users.map(u => u.id)) + 1,
      ...userData,
      createdAt: new Date().toISOString().split('T')[0]
    }
    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem('dashboard_users', JSON.stringify(updatedUsers))
    return newUser
  }

  const updateUser = (id, userData) => {
    const updatedUsers = users.map(u => u.id === id ? { ...u, ...userData } : u)
    setUsers(updatedUsers)
    localStorage.setItem('dashboard_users', JSON.stringify(updatedUsers))
  }

  const deleteUser = (id) => {
    const updatedUsers = users.filter(u => u.id !== id)
    setUsers(updatedUsers)
    localStorage.setItem('dashboard_users', JSON.stringify(updatedUsers))
  }

  const addProduct = (productData) => {
    const newProduct = {
      id: Math.max(0, ...products.map(p => p.id)) + 1,
      ...productData
    }
    const updatedProducts = [...products, newProduct]
    setProducts(updatedProducts)
    localStorage.setItem('dashboard_products', JSON.stringify(updatedProducts))
    return newProduct
  }

  const updateProduct = (id, productData) => {
    const updatedProducts = products.map(p => p.id === id ? { ...p, ...productData } : p)
    setProducts(updatedProducts)
    localStorage.setItem('dashboard_products', JSON.stringify(updatedProducts))
  }

  const deleteProduct = (id) => {
    const updatedProducts = products.filter(p => p.id !== id)
    setProducts(updatedProducts)
    localStorage.setItem('dashboard_products', JSON.stringify(updatedProducts))
  }

  const addPost = (postData) => {
    const newPost = {
      id: Math.max(0, ...posts.map(p => p.id)) + 1,
      ...postData,
      date: new Date().toISOString().split('T')[0]
    }
    const updatedPosts = [...posts, newPost]
    setPosts(updatedPosts)
    localStorage.setItem('dashboard_posts', JSON.stringify(updatedPosts))
    return newPost
  }

  const updatePost = (id, postData) => {
    const updatedPosts = posts.map(p => p.id === id ? { ...p, ...postData } : p)
    setPosts(updatedPosts)
    localStorage.setItem('dashboard_posts', JSON.stringify(updatedPosts))
  }

  const deletePost = (id) => {
    const updatedPosts = posts.filter(p => p.id !== id)
    setPosts(updatedPosts)
    localStorage.setItem('dashboard_posts', JSON.stringify(updatedPosts))
  }

  const value = {
    users,
    products,
    posts,
    getUserRole,
    addUser,
    updateUser,
    deleteUser,
    addProduct,
    updateProduct,
    deleteProduct,
    addPost,
    updatePost,
    deletePost,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}
