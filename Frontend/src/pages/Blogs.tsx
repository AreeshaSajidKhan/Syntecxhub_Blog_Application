import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiGrid, FiList } from 'react-icons/fi';
import BlogCard from '../components/BlogCard';
import { blogAPI } from '../utils/api';

// Demo blogs - these ALWAYS show alongside your real blogs
var demoBlogs = [
  {
    _id: 'demo-1',
    title: 'Getting Started with React: A Comprehensive Guide',
    content: 'React is a powerful JavaScript library for building user interfaces. In this guide, we will explore the fundamentals of React, including components, state management, and hooks.',
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop&q=80',
    author: { name: 'Sarah Johnson' },
    createdAt: new Date().toISOString(),
    category: 'Technology',
    tags: ['React', 'JavaScript'],
    readTime: 8,
    isDemo: true,
  },
  {
    _id: 'demo-2',
    title: 'The Future of Web Development in 2024',
    content: 'Web development is constantly evolving. From AI-powered tools to new frameworks, the landscape is changing rapidly. Explore the trends shaping the future.',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop&q=80',
    author: { name: 'Mike Chen' },
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    category: 'Technology',
    tags: ['Web Dev', 'Trends'],
    readTime: 6,
    isDemo: true,
  },
  {
    _id: 'demo-3',
    title: 'Mastering CSS Grid and Flexbox',
    content: 'CSS Grid and Flexbox are essential tools for modern web layouts. Learn how to create responsive, flexible designs with these powerful CSS features.',
    coverImage: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=500&fit=crop&q=80',
    author: { name: 'Emily Davis' },
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    category: 'Lifestyle',
    tags: ['CSS', 'Design'],
    readTime: 5,
    isDemo: true,
  },
  {
    _id: 'demo-4',
    title: 'Building Scalable Node.js Applications',
    content: 'Node.js enables developers to build fast, scalable network applications. Dive into architecture patterns and best practices for production-ready apps.',
    coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop&q=80',
    author: { name: 'Alex Turner' },
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    category: 'Technology',
    tags: ['Node.js', 'Backend'],
    readTime: 10,
    isDemo: true,
  },
  {
    _id: 'demo-5',
    title: 'Introduction to TypeScript for React Developers',
    content: 'TypeScript adds static typing to JavaScript, making your React applications more robust. Learn how to integrate TypeScript into your projects.',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop&q=80',
    author: { name: 'Jessica Lee' },
    createdAt: new Date(Date.now() - 345600000).toISOString(),
    category: 'Technology',
    tags: ['TypeScript', 'React'],
    readTime: 7,
    isDemo: true,
  },
  {
    _id: 'demo-6',
    title: 'Designing Beautiful User Interfaces',
    content: 'Great UI design is about creating intuitive, accessible experiences. Explore design principles, color theory, and tips for stunning interfaces.',
    coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop&q=80',
    author: { name: 'Ryan Park' },
    createdAt: new Date(Date.now() - 432000000).toISOString(),
    category: 'Lifestyle',
    tags: ['Design', 'UI/UX'],
    readTime: 6,
    isDemo: true,
  },
  {
    _id: 'demo-7',
    title: 'API Development Best Practices',
    content: 'Learn how to design and build robust RESTful APIs. This guide covers authentication, versioning, error handling, and documentation.',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop&q=80',
    author: { name: 'David Kim' },
    createdAt: new Date(Date.now() - 518400000).toISOString(),
    category: 'Technology',
    tags: ['API', 'Backend'],
    readTime: 9,
    isDemo: true,
  },
  {
    _id: 'demo-8',
    title: 'State Management in React: Redux vs Context',
    content: 'Choosing the right state management solution is crucial. Compare Redux and Context API to find the best fit for your React application.',
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop&q=80',
    author: { name: 'Anna Wilson' },
    createdAt: new Date(Date.now() - 604800000).toISOString(),
    category: 'Technology',
    tags: ['React', 'State'],
    readTime: 8,
    isDemo: true,
  },
  {
    _id: 'demo-9',
    title: 'Deploying Applications with Docker',
    content: 'Docker simplifies application deployment. Learn containerization basics and how to deploy your applications anywhere with Docker.',
    coverImage: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&h=500&fit=crop&q=80',
    author: { name: 'Chris Martin' },
    createdAt: new Date(Date.now() - 691200000).toISOString(),
    category: 'Technology',
    tags: ['Docker', 'DevOps'],
    readTime: 7,
    isDemo: true,
  },
];

var categories = ['All', 'Technology', 'Lifestyle', 'Travel', 'Food', 'Health', 'Business', 'General'];

var Blogs = function() {
  var [allBlogs, setAllBlogs] = useState<any[]>(demoBlogs);
  var [filteredBlogs, setFilteredBlogs] = useState<any[]>(demoBlogs);
  var [searchQuery, setSearchQuery] = useState('');
  var [selectedCategory, setSelectedCategory] = useState('All');
  var [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  var [isLoading, setIsLoading] = useState(true);

  // Fetch real blogs from API and combine with demo blogs
  useEffect(function() {
    var fetchBlogs = async function() {
      try {
        setIsLoading(true);
        var data = await blogAPI.getAll();
        console.log('Fetched real blogs:', data);

        // YOUR real blogs FIRST, then demo blogs after
        if (data && data.length > 0) {
          var realBlogs = data.map(function(blog: any) {
            blog.isDemo = false;
            return blog;
          });
          var combined = [...realBlogs, ...demoBlogs];
          setAllBlogs(combined);
          setFilteredBlogs(combined);
        } else {
          setAllBlogs(demoBlogs);
          setFilteredBlogs(demoBlogs);
        }
      } catch (error) {
        console.error('Error fetching blogs:', error);
        // If API fails, still show demo blogs
        setAllBlogs(demoBlogs);
        setFilteredBlogs(demoBlogs);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Filter blogs based on search and category
  useEffect(function() {
    var result = allBlogs;

    if (searchQuery) {
      var query = searchQuery.toLowerCase();
      result = result.filter(function(blog: any) {
        var titleMatch = blog.title.toLowerCase().includes(query);
        var contentMatch = blog.content.toLowerCase().includes(query);
        var tagMatch = false;
        if (blog.tags) {
          tagMatch = blog.tags.some(function(tag: string) {
            return tag.toLowerCase().includes(query);
          });
        }
        var categoryMatch = blog.category && blog.category.toLowerCase().includes(query);
        return titleMatch || contentMatch || tagMatch || categoryMatch;
      });
    }

    if (selectedCategory !== 'All') {
      result = result.filter(function(blog: any) {
        // Check category
        var catMatch = blog.category && blog.category.toLowerCase() === selectedCategory.toLowerCase();
        // Also check tags for demo blogs
        var tagMatch = false;
        if (blog.tags) {
          tagMatch = blog.tags.some(function(tag: string) {
            return tag.toLowerCase() === selectedCategory.toLowerCase();
          });
        }
        return catMatch || tagMatch;
      });
    }

    setFilteredBlogs(result);
  }, [searchQuery, selectedCategory, allBlogs]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore <span className="gradient-text">Stories</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover inspiring stories, tutorials, and insights from our community of writers.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="glass-card rounded-2xl p-4 md:p-6 mb-8 shadow-lg">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={function(e) { setSearchQuery(e.target.value); }}
                placeholder="Search blogs..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-300 bg-white/50"
              />
            </div>

            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              <FiFilter className="w-5 h-5 text-gray-500 flex-shrink-0" />
              {categories.map(function(category) {
                return (
                  <button
                    key={category}
                    onClick={function() { setSelectedCategory(category); }}
                    className={"px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 " + (selectedCategory === category ? 'bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 border-l border-gray-200 pl-4">
              <button onClick={function() { setViewMode('grid'); }} className={"p-2 rounded-lg transition-colors " + (viewMode === 'grid' ? 'bg-pink-100 text-pink-600' : 'text-gray-400 hover:bg-gray-100')}>
                <FiGrid className="w-5 h-5" />
              </button>
              <button onClick={function() { setViewMode('list'); }} className={"p-2 rounded-lg transition-colors " + (viewMode === 'list' ? 'bg-pink-100 text-pink-600' : 'text-gray-400 hover:bg-gray-100')}>
                <FiList className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredBlogs.length}</span> blogs
            {searchQuery && (
              <span> for "<span className="font-semibold text-pink-500">{searchQuery}</span>"</span>
            )}
          </p>
        </div>

        {/* Blogs Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(function(n) {
              return (
                <div key={n} className="glass-card rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-52 bg-gray-200" />
                  <div className="p-6 space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                    <div className="h-6 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-5/6" />
                  </div>
                </div>
              );
            })}
          </div>
        ) : filteredBlogs.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
              <FiSearch className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No blogs found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filter to find what you are looking for.</p>
            <button onClick={function() { setSearchQuery(''); setSelectedCategory('All'); }} className="gradient-btn">
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <div className={"grid gap-8 " + (viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1')}>
            {filteredBlogs.map(function(blog: any, index: number) {
              return <BlogCard key={blog._id} blog={blog} index={index} />;
            })}
          </div>
        )}

        {/* Load More */}
        {filteredBlogs.length > 0 && filteredBlogs.length >= 9 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-center mt-12">
            <button className="px-8 py-3 rounded-full border-2 border-gray-300 text-gray-700 font-semibold hover:border-pink-500 hover:text-pink-500 transition-all duration-300">
              Load More
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
