import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, ArrowRight, User } from 'lucide-react';
import { blogPosts } from '../mock';

const BlogPost = () => {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="min-h-screen py-20">
        <div className="container text-center">
          <h1 className="heading-2 mb-4">Post Not Found</h1>
          <p className="body-large text-[var(--text-secondary)] mb-8">
            The blog post you're looking for doesn't exist.
          </p>
          <Link to="/blog" className="btn-primary">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const otherPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 2);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <section className="py-8 bg-white border-b border-[var(--border-light)]">
        <div className="container">
          <Link 
            to="/blog" 
            className="inline-flex items-center space-x-2 text-[var(--accent-text)] hover:text-[var(--accent-strong)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="body-medium">Back to Blog</span>
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <section className="py-12 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-4 mb-6">
              <span className="px-3 py-1 bg-[var(--accent-wash)] text-[var(--accent-text)] text-sm font-medium rounded-full">
                {post.category}
              </span>
              <div className="flex items-center space-x-4 text-[var(--text-muted)]">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span className="body-small">{new Date(post.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span className="body-small">{post.readTime}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span className="body-small">{post.author}</span>
                </div>
              </div>
            </div>
            
            <h1 className="heading-1 mb-6">{post.title}</h1>
            
            <p className="body-large text-[var(--text-secondary)] mb-8">
              {post.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-12">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="relative">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-64 md:h-96 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <div className="body-large text-[var(--text-body)] leading-relaxed whitespace-pre-line">
                {post.content}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--bg-section)]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-2 mb-4">Ready to Experience LiveGood?</h2>
            <p className="body-large text-[var(--text-secondary)] mb-8">
              Start your wellness journey with premium supplements at wholesale prices.
            </p>
            <a
              href="https://www.LiveGoodTour.com/Maksvell134"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>Join LiveGood</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {otherPosts.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <h2 className="heading-2 text-center mb-12">More Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {otherPosts.map((relatedPost) => (
                  <article key={relatedPost.id} className="product-card group">
                    <div className="relative mb-4">
                      <img 
                        src={relatedPost.image} 
                        alt={relatedPost.title}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[var(--accent-text)] text-sm font-medium rounded-full">
                          {relatedPost.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-2 text-[var(--text-muted)]">
                        <Calendar className="w-4 h-4" />
                        <span className="body-small">{new Date(relatedPost.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[var(--text-muted)]">
                        <Clock className="w-4 h-4" />
                        <span className="body-small">{relatedPost.readTime}</span>
                      </div>
                    </div>
                    
                    <h3 className="heading-3 mb-3 group-hover:text-[var(--accent-text)] transition-colors">
                      {relatedPost.title}
                    </h3>
                    
                    <p className="body-medium text-[var(--text-secondary)] mb-4">
                      {relatedPost.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="body-small text-[var(--text-muted)]">By {relatedPost.author}</span>
                      <Link 
                        to={`/blog/${relatedPost.id}`}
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
      )}
    </div>
  );
};

export default BlogPost;