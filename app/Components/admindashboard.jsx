"use client";
import React, { useState } from 'react';
import { 
  Heart, 
  LogOut, 
  FileText,
  TrendingUp,
  Plus,
  Save,
  X,
  Trash2,
  Users
} from 'lucide-react';

export default function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('create');
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState('post');
  const [formData, setFormData] = useState({
    author: '',
    authorAvatar: '',
    title: '',
    content: '',
    link: ''
  });

  const [existingPosts, setExistingPosts] = useState([
    {
      id: 1,
      type: 'post',
      author: 'Dr. Sarah Johnson',
      authorAvatar: '👩‍⚕️',
      title: 'Understanding Mental Health in Modern Healthcare',
      content: 'Mental health has become increasingly important...',
      date: '2 hours ago'
    },
    {
      id: 2,
      type: 'article',
      author: 'Medical Journal',
      authorAvatar: '📰',
      title: 'Breakthrough in Cancer Treatment Research',
      content: 'Researchers have discovered a new immunotherapy...',
      link: 'https://example.com/article',
      date: '5 hours ago'
    }
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    
    const newPost = {
      id: Date.now(),
      type: formType,
      author: formData.author,
      authorAvatar: formData.authorAvatar || '👤',
      title: formData.title,
      content: formData.content,
      ...(formType === 'article' && { link: formData.link }),
      date: 'Just now'
    };

    setExistingPosts([newPost, ...existingPosts]);
    
    setFormData({
      author: '',
      authorAvatar: '',
      title: '',
      content: '',
      link: ''
    });
    setShowForm(false);
    alert('Post created successfully!');
  };

  const handleDeletePost = (id) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setExistingPosts(existingPosts.filter(post => post.id !== id));
      alert('Post deleted successfully!');
    }
  };

  const openCreateForm = (type) => {
    setFormType(type);
    setShowForm(true);
    setFormData({
      author: '',
      authorAvatar: '',
      title: '',
      content: '',
      link: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Admin Navigation Bar */}
      <nav className="bg-slate-800/80 backdrop-blur-lg border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Heart className="h-8 w-8 text-teal-400" />
              <div>
                <span className="text-white font-bold text-xl">MediCare+ Admin</span>
                <span className="ml-2 px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full border border-red-500/30">
                  Admin Panel
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-slate-300">
                <Users className="h-5 w-5" />
                <span className="hidden sm:inline">Admin</span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-all"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Content Management</h1>
          <p className="text-slate-400">Create and manage posts and articles</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('create')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'create'
                ? 'bg-teal-400 text-slate-900'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
            }`}
          >
            Create Content
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'manage'
                ? 'bg-teal-400 text-slate-900'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
            }`}
          >
            Manage Content
          </button>
        </div>

        {/* Create Content Tab */}
        {activeTab === 'create' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Post Card */}
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-lg rounded-3xl border-2 border-slate-700 p-8 hover:border-teal-400 hover:shadow-2xl hover:shadow-teal-400/20 transition-all cursor-pointer group"
                 onClick={() => openCreateForm('post')}>
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-teal-400/30 to-teal-500/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <FileText className="h-10 w-10 text-teal-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Create Post</h3>
                <p className="text-slate-400 mb-6 text-lg">Share updates and insights with your community</p>
                <button className="flex items-center space-x-2 px-6 py-3 bg-teal-400 text-slate-900 rounded-xl font-bold hover:bg-teal-500 transition-all shadow-lg shadow-teal-400/30">
                  <Plus className="h-5 w-5" />
                  <span>New Post</span>
                </button>
              </div>
            </div>

            {/* Article Card */}
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-lg rounded-3xl border-2 border-slate-700 p-8 hover:border-teal-400 hover:shadow-2xl hover:shadow-teal-400/20 transition-all cursor-pointer group"
                 onClick={() => openCreateForm('article')}>
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-teal-400/30 to-teal-500/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-10 w-10 text-teal-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Share Article</h3>
                <p className="text-slate-400 mb-6 text-lg">Link to external articles and resources</p>
                <button className="flex items-center space-x-2 px-6 py-3 bg-teal-400 text-slate-900 rounded-xl font-bold hover:bg-teal-500 transition-all shadow-lg shadow-teal-400/30">
                  <Plus className="h-5 w-5" />
                  <span>New Article</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Manage Content Tab */}
        {activeTab === 'manage' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">All Posts ({existingPosts.length})</h2>
            </div>

            {existingPosts.map(post => (
              <div key={post.id} className="bg-slate-800/50 backdrop-blur-lg rounded-2xl border border-slate-700 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{post.authorAvatar}</div>
                    <div>
                      <h3 className="text-white font-semibold">{post.author}</h3>
                      <span className="text-slate-400 text-sm capitalize">{post.type} • {post.date}</span>
                    </div>
                  </div>
                  <button className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                          onClick={() => handleDeletePost(post.id)}>
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
                <h2 className="text-lg font-bold text-white mb-2">{post.title}</h2>
                <p className="text-slate-300 mb-3">{post.content}</p>
              </div>
            ))}

            {existingPosts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-bold text-white mb-2">No content yet</h3>
                <p className="text-slate-400">Create your first post to get started</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-slate-800 border-b border-slate-700 p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white capitalize">Create {formType}</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Form */}
            <div className="p-6 space-y-5">
              {/* Author Name */}
              <div>
                <label className="block text-slate-300 font-medium mb-2">Author Name *</label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  placeholder="e.g., Dr. John Smith"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                />
              </div>

              {/* Author Avatar (Emoji) */}
              <div>
                <label className="block text-slate-300 font-medium mb-2">Author Avatar (Emoji)</label>
                <input
                  type="text"
                  name="authorAvatar"
                  value={formData.authorAvatar}
                  onChange={handleInputChange}
                  placeholder="e.g., 👨‍⚕️ 👩‍⚕️ 📰"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                />
                <p className="text-slate-500 text-sm mt-1">Use an emoji to represent the author</p>
              </div>

              {/* Title */}
              <div>
                <label className="block text-slate-300 font-medium mb-2">Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter title"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-slate-300 font-medium mb-2">Content *</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder="Enter content"
                  rows="6"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 resize-none"
                />
              </div>

              {/* Article Link */}
              {formType === 'article' && (
                <div>
                  <label className="block text-slate-300 font-medium mb-2">Article Link *</label>
                  <input
                    type="url"
                    name="link"
                    value={formData.link}
                    onChange={handleInputChange}
                    placeholder="https://example.com/article"
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                  />
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={handleCreatePost}
                  className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-teal-400 text-slate-900 rounded-lg font-bold hover:bg-teal-500 transition-all"
                >
                  <Save className="h-5 w-5" />
                  <span>Publish</span>
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}