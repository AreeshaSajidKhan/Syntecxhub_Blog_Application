import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiCalendar, FiArrowRight } from 'react-icons/fi';

interface BlogProps {
  blog: {
    _id: string;
    title: string;
    content: string;
    coverImage?: string;
    category?: string;
    tags?: string[];
    author: any;
    createdAt: string;
    readTime?: number;
    isDemo?: boolean;
  };
  index: number;
}

function BlogCard(props: BlogProps) {
  var blog = props.blog;
  var index = props.index;

  var getAuthorName = function() {
    if (typeof blog.author === 'string') return blog.author;
    if (blog.author && blog.author.name) return blog.author.name;
    return 'Anonymous';
  };

  var getSnippet = function(content: string) {
    var text = content.replace(/<[^>]*>/g, '');
    if (text.length > 150) return text.substring(0, 150) + '...';
    return text;
  };

  var formatDate = function(dateString: string) {
    try {
      return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
      return 'Unknown date';
    }
  };

  var getReadTime = function() {
    if (blog.readTime) return blog.readTime;
    var text = blog.content.replace(/<[^>]*>/g, '');
    return Math.max(1, Math.ceil(text.split(/\s+/).length / 200));
  };

  var getTags = function() {
    if (blog.tags && blog.tags.length > 0) return blog.tags;
    if (blog.category) return [blog.category];
    return ['General'];
  };

  // Simple link - if demo blog use demo- prefix, otherwise use real id
  var linkUrl = '/blog/' + blog._id;

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
      <Link to={linkUrl} className="block group">
        <div className="glass-card rounded-2xl overflow-hidden hover-lift h-full">
          <div className="relative h-52 overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100">
            {blog.coverImage ? (
              <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl font-bold text-purple-300">{blog.title.charAt(0).toUpperCase()}</span>
              </div>
            )}
            <div className="absolute top-4 left-4 flex gap-2">
              {getTags().slice(0, 2).map(function(tag) {
                return <span key={tag} className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">{tag}</span>;
              })}
            </div>
            {blog.isDemo && (
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 bg-yellow-400 text-yellow-900 rounded-full text-xs font-bold">Featured</span>
              </div>
            )}
          </div>
          <div className="p-6">
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
              <div className="flex items-center gap-1"><FiCalendar className="w-3.5 h-3.5" /><span>{formatDate(blog.createdAt)}</span></div>
              <div className="flex items-center gap-1"><FiClock className="w-3.5 h-3.5" /><span>{getReadTime()} min read</span></div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-pink-500 transition-colors line-clamp-2">{blog.title}</h3>
            <p className="text-gray-600 mb-4 line-clamp-2">{getSnippet(blog.content)}</p>
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 flex items-center justify-center text-white text-sm font-bold">{getAuthorName().charAt(0).toUpperCase()}</div>
                <span className="text-sm font-medium text-gray-700">{getAuthorName()}</span>
              </div>
              <div className="flex items-center gap-1 text-pink-500 font-medium text-sm">
                <span>Read More</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default BlogCard;