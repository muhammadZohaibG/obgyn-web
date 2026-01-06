"use client";
import React, { useState } from 'react';
import { 
  Heart, 
  Search, 
  Bell, 
  User, 
  LogOut, 
  Home,
  FileText,
  TrendingUp,
  Calendar,
  ExternalLink,
  Filter,
  Menu,
  X
} from 'lucide-react';

export default function UserDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sample data - replace with actual data from your backend
  const posts = [
    {
      id: 1,
      type: 'post',
      author: 'Dr. Sarah Johnson',
      authorAvatar: '👩‍⚕️',
      title: 'Understanding Mental Health in Modern Healthcare',
      content: 'Mental health has become increasingly important in our healthcare system. Studies show that early intervention can significantly improve patient outcomes...',
      date: '2 hours ago'
    },
    {
      id: 2,
      type: 'article',
      author: 'Medical Journal',
      authorAvatar: '📰',
      title: 'Breakthrough in Cancer Treatment Research',
      content: 'Researchers have discovered a new immunotherapy approach that shows promising results in treating aggressive forms of cancer...',
      link: 'https://example.com/article',
      date: '5 hours ago'
    },
    {
      id: 4,
      type: 'post',
      author: 'Dr. Michael Chen',
      authorAvatar: '👨‍⚕️',
      title: 'Tips for Maintaining Work-Life Balance in Healthcare',
      content: 'Working in healthcare can be demanding. Here are some strategies that have helped me maintain balance and prevent burnout over the years...',
      date: '2 days ago'
    },
    {
      id: 5,
      type: 'article',
      author: 'Health Today',
      authorAvatar: '📰',
      title: 'The Future of Telemedicine: Trends and Predictions',
      content: 'Telemedicine has grown exponentially. We explore what the future holds for remote healthcare delivery and patient care...',
      link: 'https://example.com/article2',
      date: '3 days ago'
    }
  ];

  const filteredPosts = posts.filter(post => {
    if (activeTab === 'all') return true;
    return post.type === activeTab;
  }).filter(post => {
    if (!searchQuery) return true;
    return post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           post.content.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getTypeIcon = (type) => {
    switch(type) {
      case 'post': return <FileText className="h-4 w-4" />;
      case 'article': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Top Navigation Bar */}
      <nav className="bg-slate-800/80 backdrop-blur-lg border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden text-slate-300 hover:text-teal-400"
              >
                {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <Heart className="h-8 w-8 text-teal-400" />
              <span className="text-white font-bold text-xl">MediCare+</span>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search posts, articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                />
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              <button className="relative text-slate-300 hover:text-teal-400 transition-colors">
                <Bell className="h-6 w-6" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-teal-400 rounded-full text-xs flex items-center justify-center text-slate-900 font-bold">
                  3
                </span>
              </button>
              <button className="text-slate-300 hover:text-teal-400 transition-colors">
                <User className="h-6 w-6" />
              </button>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-all"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className={`
            ${sidebarOpen ? 'block' : 'hidden'} 
            lg:block lg:w-64 
            bg-slate-800/50 backdrop-blur-lg rounded-2xl border border-slate-700 p-6 h-fit sticky top-24
          `}>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center">
              <Filter className="h-5 w-5 mr-2 text-teal-400" />
              Filter Content
            </h3>
            
            <div className="space-y-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === 'all' 
                    ? 'bg-teal-400 text-slate-900 font-semibold' 
                    : 'text-slate-300 hover:bg-slate-700/50'
                }`}
              >
                <Home className="h-5 w-5" />
                <span>All Content</span>
              </button>
              
              <button
                onClick={() => setActiveTab('post')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === 'post' 
                    ? 'bg-teal-400 text-slate-900 font-semibold' 
                    : 'text-slate-300 hover:bg-slate-700/50'
                }`}
              >
                <FileText className="h-5 w-5" />
                <span>Posts</span>
              </button>
              
              <button
                onClick={() => setActiveTab('article')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === 'article' 
                    ? 'bg-teal-400 text-slate-900 font-semibold' 
                    : 'text-slate-300 hover:bg-slate-700/50'
                }`}
              >
                <TrendingUp className="h-5 w-5" />
                <span>Articles</span>
              </button>
            </div>

            {/* Trending Topics */}
            <div className="mt-8 pt-6 border-t border-slate-700">
              <h4 className="text-slate-400 font-semibold text-sm mb-3">Trending Topics</h4>
              <div className="space-y-2">
                <div className="text-teal-400 text-sm hover:text-teal-300 cursor-pointer">#MentalHealth</div>
                <div className="text-teal-400 text-sm hover:text-teal-300 cursor-pointer">#AIinHealthcare</div>
                <div className="text-teal-400 text-sm hover:text-teal-300 cursor-pointer">#Telemedicine</div>
                <div className="text-teal-400 text-sm hover:text-teal-300 cursor-pointer">#CancerResearch</div>
              </div>
            </div>
          </aside>

          {/* Posts Feed */}
          <main className="flex-1">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Your Feed</h2>
              <p className="text-slate-400">
                Showing {filteredPosts.length} {activeTab === 'all' ? 'items' : activeTab + 's'}
              </p>
            </div>

            <div className="space-y-6">
              {filteredPosts.map(post => (
                <article
                  key={post.id}
                  className="bg-slate-800/50 backdrop-blur-lg rounded-2xl border border-slate-700 p-6 hover:border-slate-600 transition-all"
                >
                  {/* Post Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-2xl">
                        {post.authorAvatar}
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">{post.author}</h3>
                        <div className="flex items-center space-x-2 text-slate-400 text-sm">
                          <Calendar className="h-3 w-3" />
                          <span>{post.date}</span>
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            {getTypeIcon(post.type)}
                            <span className="capitalize">{post.type}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <h2 className="text-xl font-bold text-white mb-3">{post.title}</h2>
                  <p className="text-slate-300 mb-4 leading-relaxed">{post.content}</p>

                  {/* External Link */}
                  {post.link && (
                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-teal-400 hover:text-teal-300 transition-colors"
                    >
                      <span>Read full article</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </article>
              ))}
            </div>

            {/* No Results */}
            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
                <p className="text-slate-400">Try adjusting your filters or search query</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}