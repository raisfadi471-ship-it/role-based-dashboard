import { useState } from 'react'
import { useData } from '../context/DataContext'
import { usePagination } from '../hooks/usePagination'
import Card from '../components/Card'
import SearchBar from '../components/SearchBar'
import Pagination from '../components/Pagination'
import Modal from '../components/Modal'
import { Plus, Edit2, Trash2, FileText } from 'lucide-react'

const Posts = () => {
  const { posts, addPost, updatePost, deletePost } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    status: 'draft'
  })

  const {
    currentData,
    currentPage,
    totalPages,
    searchQuery,
    goToPage,
    handleSearch,
    totalItems,
    startIndex,
    endIndex
  } = usePagination(posts, 6)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingPost) {
      updatePost(editingPost.id, formData)
    } else {
      addPost(formData)
    }
    setIsModalOpen(false)
    resetForm()
  }

  const handleEdit = (post) => {
    setEditingPost(post)
    setFormData({
      title: post.title,
      author: post.author,
      category: post.category,
      status: post.status
    })
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(id)
    }
  }

  const resetForm = () => {
    setFormData({ title: '', author: '', category: '', status: 'draft' })
    setEditingPost(null)
  }

  const openAddModal = () => {
    resetForm()
    setIsModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Posts</h1>
          <p className="text-gray-400 mt-1">Manage your blog posts and articles</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} className="mr-2" />
          Add Post
        </button>
      </div>

      <Card className="p-6">
        <div className="mb-4">
          <SearchBar
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search posts by title, author, category..."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {currentData.map((post) => (
            <div key={post.id} className="bg-slate-700 rounded-lg p-5 hover:bg-slate-600 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className="bg-purple-600 p-2 rounded-lg mt-1">
                    <FileText size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-lg mb-1">{post.title}</h3>
                    <p className="text-sm text-gray-400">by {post.author}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ml-2 ${
                  post.status === 'published' ? 'bg-green-600 text-white' : 'bg-yellow-600 text-white'
                }`}>
                  {post.status}
                </span>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Category</span>
                  <span className="text-white font-medium">{post.category}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Date</span>
                  <span className="text-white font-medium">{post.date}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-3 border-t border-slate-600">
                <button
                  onClick={() => handleEdit(post)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  <Edit2 size={16} />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
          startIndex={startIndex}
          endIndex={endIndex}
          totalItems={totalItems}
        />
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          resetForm()
        }}
        title={editingPost ? 'Edit Post' : 'Add New Post'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Author</label>
            <input
              type="text"
              required
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
            <input
              type="text"
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {editingPost ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false)
                resetForm()
              }}
              className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Posts
