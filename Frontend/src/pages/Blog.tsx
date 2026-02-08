import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiHeart, FiBookmark, FiShare2, FiMessageCircle, FiCalendar, FiClock, FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { blogAPI, commentAPI } from '../utils/api';

var demoBlogs: any = {
  'demo-1': {
    _id: 'demo-1',
    title: 'Getting Started with React: A Comprehensive Guide',
    content: '<h2>Introduction to React</h2><p>React is a powerful JavaScript library for building user interfaces. Developed and maintained by Facebook, React has become one of the most popular front-end libraries in the world.</p><h2>Why Choose React?</h2><p>React offers several advantages:</p><ul><li><strong>Component-Based Architecture:</strong> Build encapsulated components that manage their own state, then compose them to make complex UIs.</li><li><strong>Virtual DOM:</strong> React creates an in-memory data structure cache, computes the resulting differences, and then updates the browser displayed DOM efficiently.</li><li><strong>One-Way Data Flow:</strong> React implements one-way reactive data flow which reduces boilerplate and is easier to reason about than traditional data binding.</li><li><strong>JSX:</strong> JSX is a syntax extension for JavaScript that looks similar to XML or HTML. It makes writing React components more intuitive.</li></ul><h2>Getting Started</h2><p>To create a new React application, you can use Create React App or Vite:</p><p><code>npx create-react-app my-app</code></p><p>or with Vite:</p><p><code>npm create vite@latest my-app -- --template react</code></p><h2>Components</h2><p>Components are the building blocks of any React application. A component is a self-contained module that renders some output. We can write interface elements as components and reuse them throughout our application.</p><h2>State and Props</h2><p>Props are read-only data that are passed to a component. State is data that is managed within a component and can change over time. Understanding the difference between props and state is fundamental to building React applications.</p><h2>Hooks</h2><p>Hooks are a feature introduced in React 16.8 that allow you to use state and other React features without writing a class. The most commonly used hooks are useState, useEffect, and useContext.</p><h2>Conclusion</h2><p>React is an excellent choice for building modern web applications. Its component-based architecture, virtual DOM, and rich ecosystem make it a powerful tool for developers of all skill levels.</p>',
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop&q=80',
    category: 'Technology',
    tags: ['React', 'JavaScript', 'Frontend', 'Web Development'],
    author: { _id: 'demo-author-1', name: 'Sarah Johnson', email: 'sarah@example.com', profileImage: '' },
    comments: [
      { _id: 'c1', user: { _id: 'u1', name: 'John Doe' }, name: 'John Doe', text: 'Great article! Really helped me understand React better.', createdAt: new Date(Date.now() - 86400000).toISOString() },
      { _id: 'c2', user: { _id: 'u2', name: 'Jane Smith' }, name: 'Jane Smith', text: 'The hooks section was especially helpful. Thanks for sharing!', createdAt: new Date(Date.now() - 172800000).toISOString() },
      { _id: 'c3', user: { _id: 'u3', name: 'Bob Wilson' }, name: 'Bob Wilson', text: 'I wish I had this guide when I started learning React. Bookmarked!', createdAt: new Date(Date.now() - 259200000).toISOString() },
    ],
    likes: ['u1', 'u2', 'u3', 'u4', 'u5'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  'demo-2': {
    _id: 'demo-2',
    title: 'The Future of Web Development in 2024',
    content: '<h2>The Changing Landscape</h2><p>Web development is constantly evolving. From AI-powered tools to new frameworks, the landscape is changing rapidly. In this article, we explore the trends that are shaping the future of web development.</p><h2>AI-Powered Development</h2><p>Artificial Intelligence is revolutionizing how we write code. Tools like GitHub Copilot, ChatGPT, and Claude are helping developers write code faster and more efficiently. AI is not replacing developers but augmenting their capabilities.</p><h2>Edge Computing</h2><p>Edge computing brings computation closer to the user, resulting in faster load times and better user experiences. Frameworks like Next.js and Remix are embracing edge computing with their deployment strategies.</p><h2>WebAssembly</h2><p>WebAssembly (Wasm) continues to gain traction, allowing developers to run high-performance code in the browser. Languages like Rust and C++ can now be compiled to run in web browsers at near-native speed.</p><h2>Server Components</h2><p>React Server Components and similar patterns are blurring the line between server and client rendering, offering the best of both worlds in terms of performance and interactivity.</p><h2>Conclusion</h2><p>The future of web development is exciting. With AI tools, edge computing, and new architectural patterns, developers have more powerful tools than ever before.</p>',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop&q=80',
    category: 'Technology',
    tags: ['Web Dev', 'Trends', 'AI', 'Future'],
    author: { _id: 'demo-author-2', name: 'Mike Chen', email: 'mike@example.com', profileImage: '' },
    comments: [
      { _id: 'c4', user: { _id: 'u4', name: 'Alice Brown' }, name: 'Alice Brown', text: 'AI is definitely changing everything in web dev!', createdAt: new Date(Date.now() - 86400000).toISOString() },
      { _id: 'c5', user: { _id: 'u5', name: 'Charlie Green' }, name: 'Charlie Green', text: 'Great overview of the trends. Edge computing is fascinating.', createdAt: new Date(Date.now() - 172800000).toISOString() },
    ],
    likes: ['u1', 'u2', 'u3'],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  'demo-3': {
    _id: 'demo-3',
    title: 'Mastering CSS Grid and Flexbox',
    content: '<h2>Modern CSS Layouts</h2><p>CSS Grid and Flexbox are essential tools for modern web layouts. Together, they provide powerful ways to create responsive, flexible designs.</p><h2>Flexbox</h2><p>Flexbox is designed for one-dimensional layouts. It excels at distributing space among items in a container and handling alignment.</p><p>Key properties include: display: flex, justify-content, align-items, flex-direction, and flex-wrap.</p><h2>CSS Grid</h2><p>CSS Grid is designed for two-dimensional layouts. It lets you work with rows and columns simultaneously.</p><p>Key properties include: display: grid, grid-template-columns, grid-template-rows, gap, and grid-area.</p><h2>When to Use Which?</h2><p>Use Flexbox for components and small-scale layouts. Use Grid for page-level layouts and complex two-dimensional designs. Often, the best approach is to use both together.</p><h2>Conclusion</h2><p>Mastering both CSS Grid and Flexbox will make you a more effective frontend developer. Practice with real projects to solidify your understanding.</p>',
    coverImage: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=1200&h=600&fit=crop&q=80',
    category: 'Design',
    tags: ['CSS', 'Design', 'Frontend', 'Layout'],
    author: { _id: 'demo-author-3', name: 'Emily Davis', email: 'emily@example.com', profileImage: '' },
    comments: [
      { _id: 'c6', user: { _id: 'u6', name: 'Tom Hardy' }, name: 'Tom Hardy', text: 'Finally a clear explanation of Grid vs Flexbox!', createdAt: new Date(Date.now() - 86400000).toISOString() },
    ],
    likes: ['u1', 'u2'],
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
  },
  'demo-4': {
    _id: 'demo-4',
    title: 'Building Scalable Node.js Applications',
    content: '<h2>Scaling Node.js</h2><p>Node.js enables developers to build fast, scalable network applications. In this article, we dive into architecture patterns and best practices.</p><h2>Architecture Patterns</h2><p>Choose the right architecture for your application: monolithic, microservices, or serverless. Each has its trade-offs in terms of complexity, scalability, and maintainability.</p><h2>Performance Optimization</h2><p>Key strategies include: caching with Redis, database query optimization, load balancing, and using worker threads for CPU-intensive tasks.</p><h2>Error Handling</h2><p>Implement comprehensive error handling with try-catch blocks, error middleware, and proper logging. Never let unhandled errors crash your production server.</p><h2>Conclusion</h2><p>Building scalable Node.js applications requires careful planning and adherence to best practices. Start simple and scale as needed.</p>',
    coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=1200&h=600&fit=crop&q=80',
    category: 'Technology',
    tags: ['Node.js', 'Backend', 'JavaScript', 'Scalability'],
    author: { _id: 'demo-author-4', name: 'Alex Turner', email: 'alex@example.com', profileImage: '' },
    comments: [
      { _id: 'c7', user: { _id: 'u7', name: 'Lisa Wang' }, name: 'Lisa Wang', text: 'Very practical advice. The caching section was gold!', createdAt: new Date(Date.now() - 86400000).toISOString() },
      { _id: 'c8', user: { _id: 'u8', name: 'Mark Johnson' }, name: 'Mark Johnson', text: 'This helped me optimize my Express.js API. Thanks!', createdAt: new Date(Date.now() - 172800000).toISOString() },
    ],
    likes: ['u1', 'u2', 'u3', 'u4'],
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    updatedAt: new Date(Date.now() - 259200000).toISOString(),
  },
  'demo-5': {
    _id: 'demo-5',
    title: 'Introduction to TypeScript for React Developers',
    content: '<h2>Why TypeScript?</h2><p>TypeScript adds static typing to JavaScript, making your React applications more robust and maintainable. It catches errors at compile time rather than runtime.</p><h2>Setting Up TypeScript with React</h2><p>Create a new TypeScript React project with Vite: <code>npm create vite@latest my-app -- --template react-ts</code></p><h2>Basic Types</h2><p>TypeScript provides several basic types: string, number, boolean, array, object, and more. You can also create custom types and interfaces.</p><h2>Props and State Typing</h2><p>Define interfaces for your component props and state to get better autocomplete and error checking in your IDE.</p><h2>Conclusion</h2><p>TypeScript is a valuable addition to any React project. Start with basic types and gradually add more complex typing as you become comfortable.</p>',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=600&fit=crop&q=80',
    category: 'Technology',
    tags: ['TypeScript', 'React', 'JavaScript'],
    author: { _id: 'demo-author-5', name: 'Jessica Lee', email: 'jessica@example.com', profileImage: '' },
    comments: [
      { _id: 'c9', user: { _id: 'u9', name: 'Kevin Park' }, name: 'Kevin Park', text: 'Clear and concise intro to TypeScript with React!', createdAt: new Date(Date.now() - 86400000).toISOString() },
    ],
    likes: ['u1', 'u2', 'u3'],
    createdAt: new Date(Date.now() - 345600000).toISOString(),
    updatedAt: new Date(Date.now() - 345600000).toISOString(),
  },
  'demo-6': {
    _id: 'demo-6',
    title: 'Designing Beautiful User Interfaces',
    content: '<h2>Design Principles</h2><p>Great UI design is about creating intuitive, accessible experiences that delight users. It goes beyond aesthetics to focus on usability and functionality.</p><h2>Color Theory</h2><p>Understanding color theory helps you create visually harmonious designs. Use complementary colors for contrast and analogous colors for harmony.</p><h2>Typography</h2><p>Choose fonts that are readable and match your brand personality. Limit yourself to 2-3 font families and establish a clear hierarchy.</p><h2>Spacing and Layout</h2><p>Consistent spacing creates visual rhythm. Use a spacing system (like 4px or 8px increments) for consistency throughout your design.</p><h2>Accessibility</h2><p>Design for everyone. Ensure sufficient color contrast, provide alternative text for images, and make your interface keyboard-navigable.</p><h2>Conclusion</h2><p>Beautiful UI design combines aesthetics with functionality. Follow these principles and practice regularly to improve your design skills.</p>',
    coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=600&fit=crop&q=80',
    category: 'Design',
    tags: ['Design', 'UI/UX', 'Frontend'],
    author: { _id: 'demo-author-6', name: 'Ryan Park', email: 'ryan@example.com', profileImage: '' },
    comments: [
      { _id: 'c10', user: { _id: 'u10', name: 'Sophie Turner' }, name: 'Sophie Turner', text: 'The color theory section was really insightful!', createdAt: new Date(Date.now() - 86400000).toISOString() },
      { _id: 'c11', user: { _id: 'u11', name: 'David Lee' }, name: 'David Lee', text: 'Accessibility is so important. Thanks for including that section.', createdAt: new Date(Date.now() - 172800000).toISOString() },
    ],
    likes: ['u1', 'u2', 'u3', 'u4', 'u5', 'u6'],
    createdAt: new Date(Date.now() - 432000000).toISOString(),
    updatedAt: new Date(Date.now() - 432000000).toISOString(),
  },
};

var Blog = function() {
  var params = useParams<{ id: string }>();
  var id = params.id || '';
  var navigate = useNavigate();
  var auth = useAuth();
  var user = auth.user;
  var isAuthenticated = auth.isAuthenticated;

  var [blog, setBlog] = useState<any>(null);
  var [loading, setLoading] = useState(true);
  var [liked, setLiked] = useState(false);
  var [likeCount, setLikeCount] = useState(0);
  var [bookmarked, setBookmarked] = useState(false);
  var [commentText, setCommentText] = useState('');
  var [submittingComment, setSubmittingComment] = useState(false);
  var [comments, setComments] = useState<any[]>([]);

  var isDemo = id.startsWith('demo-');

  useEffect(function() {
    var fetchBlog = async function() {
      try {
        setLoading(true);

        if (isDemo) {
          var demoBlog = demoBlogs[id];
          if (demoBlog) {
            setBlog(demoBlog);
            setComments(demoBlog.comments || []);
            setLikeCount(demoBlog.likes ? demoBlog.likes.length : 0);
          } else {
            toast.error('Blog not found');
            navigate('/blogs');
          }
        } else {
          var data = await blogAPI.getById(id);
          setBlog(data);
          setComments(data.comments || []);
          setLikeCount(data.likes ? data.likes.length : 0);
          if (user && data.likes) {
            setLiked(data.likes.includes(user._id));
          }
        }
      } catch (error) {
        console.error('Error fetching blog:', error);
        toast.error('Failed to load blog');
        navigate('/blogs');
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id, user, navigate, isDemo]);

  var handleLike = function() {
    if (!isAuthenticated) {
      toast.error('Please login to like');
      return;
    }
    if (liked) {
      setLiked(false);
      setLikeCount(likeCount - 1);
      toast.success('Removed like');
    } else {
      setLiked(true);
      setLikeCount(likeCount + 1);
      toast.success('Liked!');
    }
  };

  var handleBookmark = function() {
    if (!isAuthenticated) {
      toast.error('Please login to bookmark');
      return;
    }
    setBookmarked(!bookmarked);
    toast.success(bookmarked ? 'Removed from bookmarks' : 'Bookmarked!');
  };

  var handleShare = async function() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied!');
    } catch (e) {
      toast.error('Failed to copy link');
    }
  };

  var handleCommentSubmit = async function(e: React.FormEvent) {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to comment');
      return;
    }
    if (!commentText.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    setSubmittingComment(true);
    try {
      if (isDemo) {
        var newComment = {
          _id: 'c-new-' + Date.now(),
          user: { _id: user?._id || 'me', name: user?.name || 'You' },
          name: user?.name || 'You',
          text: commentText,
          createdAt: new Date().toISOString(),
        };
        setComments([...comments, newComment]);
        setCommentText('');
        toast.success('Comment added!');
      } else {
        var updatedComments = await commentAPI.create(id, { text: commentText });
        setComments(updatedComments);
        setCommentText('');
        toast.success('Comment added!');
      }
    } catch (error) {
      console.error('Comment error:', error);
      toast.error('Failed to add comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  var formatDate = function(dateString: string) {
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  var getReadTime = function(content: string) {
    var words = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 200));
  };

  var getAuthorName = function() {
    if (!blog) return 'Anonymous';
    if (typeof blog.author === 'string') return blog.author;
    if (blog.author && blog.author.name) return blog.author.name;
    return 'Anonymous';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Blog not found</h2>
        <Link to="/blogs" className="text-purple-600 hover:underline">Back to blogs</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="blob w-96 h-96 bg-purple-200 top-20 -right-48 opacity-30"></div>
        <div className="blob w-80 h-80 bg-blue-200 bottom-20 -left-40 opacity-30"></div>
      </div>

      <div className="relative z-10">
        <div className="max-w-4xl mx-auto px-4 pt-8">
          <motion.button initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} onClick={function() { navigate(-1); }} className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors mb-6">
            <FiArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </motion.button>
        </div>

        {blog.coverImage && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl mx-auto px-4 mb-8">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src={blog.coverImage} alt={blog.title} className="w-full h-64 md:h-96 object-cover" />
            </div>
          </motion.div>
        )}

        <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="max-w-4xl mx-auto px-4 pb-16">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-4 py-1 bg-purple-100 text-purple-600 rounded-full text-sm font-medium">{blog.category || 'General'}</span>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <FiClock className="w-4 h-4" />
              <span>{getReadTime(blog.content)} min read</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <FiCalendar className="w-4 h-4" />
              <span>{formatDate(blog.createdAt)}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">{blog.title}</h1>

          <div className="flex items-center justify-between flex-wrap gap-4 mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                {getAuthorName().charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{getAuthorName()}</h3>
                <p className="text-sm text-gray-500">{blog.author?.email || ''}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={handleLike} className={"p-3 rounded-full transition-colors " + (liked ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500')}>
                <FiHeart className={"w-5 h-5 " + (liked ? 'fill-current' : '')} />
              </motion.button>
              <span className="text-sm text-gray-500">{likeCount}</span>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={handleBookmark} className={"p-3 rounded-full transition-colors " + (bookmarked ? 'bg-purple-100 text-purple-500' : 'bg-gray-100 text-gray-600 hover:bg-purple-50 hover:text-purple-500')}>
                <FiBookmark className={"w-5 h-5 " + (bookmarked ? 'fill-current' : '')} />
              </motion.button>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={handleShare} className="p-3 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-500 transition-colors">
                <FiShare2 className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          <div className="prose prose-lg max-w-none mb-12" dangerouslySetInnerHTML={{ __html: blog.content }} />

          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-12">
              {blog.tags.map(function(tag: string, index: number) {
                return (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-purple-100 hover:text-purple-600 transition-colors cursor-pointer">#{tag}</span>
                );
              })}
            </div>
          )}

          <div className="glass-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <FiMessageCircle className="w-6 h-6 text-purple-600" />
              <h2 className="text-2xl font-bold text-gray-900">Comments ({comments.length})</h2>
            </div>

            {isAuthenticated ? (
              <form onSubmit={handleCommentSubmit} className="mb-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="flex-1">
                    <textarea value={commentText} onChange={function(e) { setCommentText(e.target.value); }} placeholder="Write a comment..." className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none" rows={3} />
                    <div className="mt-3 flex justify-end">
                      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={submittingComment || !commentText.trim()} className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed">
                        <FiSend className="w-4 h-4" />
                        {submittingComment ? 'Posting...' : 'Post Comment'}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </form>
            ) : (
              <div className="mb-8 p-4 bg-gray-50 rounded-xl text-center">
                <p className="text-gray-600 mb-3">Please login to leave a comment</p>
                <Link to="/login" className="inline-block px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium hover:shadow-lg transition-shadow">Login</Link>
              </div>
            )}

            <div className="space-y-6">
              {comments.length > 0 ? (
                comments.map(function(comment: any) {
                  return (
                    <motion.div key={comment._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                        {(comment.user?.name || comment.name || 'U').charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{comment.user?.name || comment.name || 'Anonymous'}</h4>
                          <span className="text-sm text-gray-500">{formatDate(comment.createdAt)}</span>
                        </div>
                        <p className="text-gray-700">{comment.text}</p>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="text-center py-8">
                  <FiMessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No comments yet. Be the first!</p>
                </div>
              )}
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default Blog;