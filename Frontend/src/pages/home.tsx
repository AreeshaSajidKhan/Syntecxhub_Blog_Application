import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiEdit3, FiUsers, FiGlobe, FiZap, FiArrowRight, FiStar } from 'react-icons/fi';
import BlogCard from '../components/BlogCard';
import { blogAPI } from '../utils/api';

// Demo blogs - these ALWAYS show
var demoBlogs = [
  {
    _id: 'demo-1',
    title: 'Getting Started with React: A Comprehensive Guide',
    content: 'React is a powerful JavaScript library for building user interfaces. In this guide, we will explore the fundamentals of React, including components, state management, and hooks. Whether you are a beginner or looking to refresh your knowledge, this article will help you understand the core concepts.',
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop&q=80',
    author: { name: 'Sarah Johnson' },
    createdAt: new Date().toISOString(),
    tags: ['React', 'JavaScript'],
    readTime: 8,
    isDemo: true,
  },
  {
    _id: 'demo-2',
    title: 'The Future of Web Development in 2024',
    content: 'Web development is constantly evolving. From AI-powered tools to new frameworks, the landscape is changing rapidly. In this article, we explore the trends that are shaping the future of web development and how you can stay ahead of the curve.',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop&q=80',
    author: { name: 'Mike Chen' },
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    tags: ['Web Dev', 'Trends'],
    readTime: 6,
    isDemo: true,
  },
  {
    _id: 'demo-3',
    title: 'Mastering CSS Grid and Flexbox',
    content: 'CSS Grid and Flexbox are essential tools for modern web layouts. Learn how to create responsive, flexible designs with these powerful CSS features. We will cover practical examples and best practices for using Grid and Flexbox together.',
    coverImage: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=500&fit=crop&q=80',
    author: { name: 'Emily Davis' },
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    tags: ['CSS', 'Design'],
    readTime: 5,
    isDemo: true,
  },
  {
    _id: 'demo-4',
    title: 'Building Scalable Node.js Applications',
    content: 'Node.js enables developers to build fast, scalable network applications. In this article, we dive into architecture patterns, performance optimization, and best practices for building production-ready Node.js apps.',
    coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop&q=80',
    author: { name: 'Alex Turner' },
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    tags: ['Node.js', 'Backend'],
    readTime: 10,
    isDemo: true,
  },
  {
    _id: 'demo-5',
    title: 'Introduction to TypeScript for React Developers',
    content: 'TypeScript adds static typing to JavaScript, making your React applications more robust and maintainable. Learn how to integrate TypeScript into your React projects and leverage its powerful features for better development experience.',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop&q=80',
    author: { name: 'Jessica Lee' },
    createdAt: new Date(Date.now() - 345600000).toISOString(),
    tags: ['TypeScript', 'React'],
    readTime: 7,
    isDemo: true,
  },
  {
    _id: 'demo-6',
    title: 'Designing Beautiful User Interfaces',
    content: 'Great UI design is about more than just aesthetics. It is about creating intuitive, accessible experiences that delight users. Explore design principles, color theory, and practical tips for crafting stunning interfaces.',
    coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop&q=80',
    author: { name: 'Ryan Park' },
    createdAt: new Date(Date.now() - 432000000).toISOString(),
    tags: ['Design', 'UI/UX'],
    readTime: 6,
    isDemo: true,
  },
];

var features = [
  { icon: FiEdit3, title: 'Easy to Write', description: 'Beautiful editor with rich formatting options. Focus on your content, we handle the rest.' },
  { icon: FiUsers, title: 'Build Community', description: 'Connect with readers and fellow writers. Grow your audience organically.' },
  { icon: FiGlobe, title: 'Reach Everyone', description: 'Your blog is optimized for search engines and social sharing out of the box.' },
  { icon: FiZap, title: 'Lightning Fast', description: 'Optimized performance ensures your blog loads instantly on any device.' },
];

var stats = [
  { value: '10M+', label: 'Active Bloggers' },
  { value: '50M+', label: 'Monthly Readers' },
  { value: '100+', label: 'Countries' },
  { value: '99.9%', label: 'Uptime' },
];

var Home = function() {
  var [allBlogs, setAllBlogs] = useState<any[]>(demoBlogs);
  var [isLoading, setIsLoading] = useState(true);

  useEffect(function() {
    var fetchBlogs = async function() {
      try {
        var data = await blogAPI.getAll();
        // YOUR real blogs FIRST, then demo blogs after
        if (data && data.length > 0) {
          var realBlogs = data.map(function(blog: any) {
            blog.isDemo = false;
            return blog;
          });
          setAllBlogs([...realBlogs, ...demoBlogs]);
        } else {
          setAllBlogs(demoBlogs);
        }
      } catch (error) {
        console.error('Error fetching blogs:', error);
        // If API fails, still show demo blogs
        setAllBlogs(demoBlogs);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-pink-200 mb-8">
              <FiStar className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-gray-700">Trusted by millions of writers worldwide</span>
            </motion.div>

            <h1 className="hero-title text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Publish your passions,{' '}
              <span className="gradient-text">your way</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Create a beautiful blog that fits your style. Share your story, grow your audience, and build a community around what you love.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to="/register" className="gradient-btn text-lg px-8 py-4 flex items-center space-x-2">
                <span>Create Your Blog</span>
                <FiArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/blogs" className="px-8 py-4 rounded-full border-2 border-gray-300 text-gray-700 font-semibold hover:border-pink-500 hover:text-pink-500 transition-all duration-300">
                Explore Blogs
              </Link>
            </div>

            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="relative max-w-4xl mx-auto">
              <div className="glass-card rounded-3xl p-4 md:p-8 shadow-2xl">
                <div className="bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100 rounded-2xl p-6 md:p-10">
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="space-y-4">
                    <div className="h-8 bg-gradient-to-r from-orange-300 to-pink-300 rounded-lg w-2/3" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-5/6" />
                    <div className="h-4 bg-gray-200 rounded w-4/5" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-24 fill-white" viewBox="0 0 1440 74" preserveAspectRatio="none">
            <path d="M0,32L60,37.3C120,43,240,53,360,53.3C480,53,600,43,720,37.3C840,32,960,32,1080,37.3C1200,43,1320,53,1380,58.7L1440,64L1440,74L1380,74C1320,74,1200,74,1080,74C960,74,840,74,720,74C600,74,480,74,360,74C240,74,120,74,60,74L0,74Z" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(function(stat, index) {
              return (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Everything you need to <span className="gradient-text">succeed</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to help you write, publish, and grow your audience effortlessly.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map(function(feature, index) {
              return (
                <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }} className="glass-card rounded-2xl p-8 hover-lift">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Blogs - YOUR blogs + Demo blogs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Latest <span className="gradient-text">Stories</span>
              </h2>
              <p className="text-xl text-gray-600">Discover inspiring stories from our community of writers.</p>
            </div>
            <Link to="/blogs" className="mt-6 md:mt-0 inline-flex items-center space-x-2 text-pink-500 font-semibold hover:text-pink-600 transition-colors">
              <span>View All Blogs</span>
              <FiArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(function(n) {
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
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allBlogs.slice(0, 6).map(function(blog: any, index: number) {
                return <BlogCard key={blog._id} blog={blog} index={index} />;
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-orange-500/20 to-pink-500/20 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to start your <span className="gradient-text">blogging journey</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Join millions of writers who trust Blogger to share their stories with the world.
            </p>
            <Link to="/register" className="inline-flex items-center space-x-2 gradient-btn text-lg px-10 py-5">
              <span>Get Started Free</span>
              <FiArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
