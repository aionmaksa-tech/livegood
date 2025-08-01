import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { blogPosts } from '../mock';

const Blog = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-1 mb-6">
              Wellness <span className="text-[var(--accent-text)]">Blog</span>
            </h1>
            <p className="body-large text-[var(--text-secondary)] mb-8">
              Expert insights on health, wellness, and building a sustainable income 
              with the LiveGood opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-[var(--bg-section)]">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Featured Article</h2>
            </div>
            
            {blogPosts.length > 0 && (
              <div className="product-card hover:shadow-lg transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="px-3 py-1 bg-[var(--accent-wash)] text-[var(--accent-text)] text-sm font-medium rounded-full">
                        {blogPosts[0].category}
                      </span>
                      <div className="flex items-center space-x-2 text-[var(--text-muted)]">
                        <Calendar className="w-4 h-4" />
                        <span className="body-small">{new Date(blogPosts[0].date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[var(--text-muted)]">
                        <Clock className="w-4 h-4" />
                        <span className="body-small">{blogPosts[0].readTime}</span>
                      </div>
                    </div>
                    <h3 className="heading-2 mb-4">{blogPosts[0].title}</h3>
                    <p className="body-medium text-[var(--text-secondary)] mb-6">
                      {blogPosts[0].excerpt}
                    </p>
                    <Link 
                      to={`/blog/${blogPosts[0].id}`}
                      className="btn-primary inline-flex items-center space-x-2"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="relative">
                    <img 
                      src={blogPosts[0].image} 
                      alt={blogPosts[0].title}
                      className="w-full h-64 lg:h-80 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="heading-2">Latest Articles</h2>
              <div className="flex items-center space-x-2 text-[var(--text-secondary)]">
                <BookOpen className="w-5 h-5" />
                <span className="body-medium">{blogPosts.length} articles</span>
              </div>
            </div>
            
            <div className="ai-grid">
              {blogPosts.map((post) => (
                <article key={post.id} className="product-card group">
                  <div className="relative mb-4">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[var(--accent-text)] text-sm font-medium rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-2 text-[var(--text-muted)]">
                      <Calendar className="w-4 h-4" />
                      <span className="body-small">{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-[var(--text-muted)]">
                      <Clock className="w-4 h-4" />
                      <span className="body-small">{post.readTime}</span>
                    </div>
                  </div>
                  
                  <h3 className="heading-3 mb-3 group-hover:text-[var(--accent-text)] transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="body-medium text-[var(--text-secondary)] mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="body-small text-[var(--text-muted)]">By {post.author}</span>
                    <Link 
                      to={`/blog/${post.id}`}
                      className="btn-secondary px-4 py-2 text-sm"
                    >
                      Read More
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-[var(--bg-section)]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-2 mb-4">Stay Updated</h2>
            <p className="body-large text-[var(--text-secondary)] mb-8">
              Get the latest wellness tips and LiveGood updates delivered to your inbox.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border border-[var(--border-light)] rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent"
                />
                <button className="btn-primary">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container text-center">
          <h2 className="heading-2 mb-4">Ready to Start Your Wellness Journey?</h2>
          <p className="body-large text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
            Join the LiveGood community and start saving on premium supplements 
            while exploring income opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://www.LiveGoodTour.com/Maksvell134"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center space-x-2"
            >
              <span>Join LiveGood</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link to="/about" className="btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;