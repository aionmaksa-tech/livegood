import React, { useState } from 'react';
import { Mail, MessageSquare, Send, MapPin, Clock, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, we'll just show success message
    // In backend integration, this will submit to Formspree
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-1 mb-6">
              Get in <span className="text-[var(--accent-text)]">Touch</span>
            </h1>
            <p className="body-large text-[var(--text-secondary)] mb-8">
              Have questions about LiveGood? We're here to help you get started 
              on your wellness and income journey.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-[var(--bg-section)]">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="product-card">
                <h2 className="heading-2 mb-6">Send Us a Message</h2>
                
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-[var(--accent-text)] mx-auto mb-4" />
                    <h3 className="heading-3 mb-4 text-[var(--accent-text)]">Message Sent!</h3>
                    <p className="body-medium text-[var(--text-secondary)]">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block body-medium text-[var(--text-primary)] mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-[var(--border-light)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block body-medium text-[var(--text-primary)] mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-[var(--border-light)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block body-medium text-[var(--text-primary)] mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-[var(--border-light)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all"
                      >
                        <option value="">Select a topic</option>
                        <option value="general">General Questions</option>
                        <option value="products">Product Information</option>
                        <option value="income">Income Opportunity</option>
                        <option value="membership">Membership Questions</option>
                        <option value="support">Technical Support</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block body-medium text-[var(--text-primary)] mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-[var(--border-light)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all resize-y"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>
                    
                    <button type="submit" className="btn-primary w-full flex items-center justify-center space-x-2">
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="product-card">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[var(--accent-wash)] rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-[var(--accent-text)]" />
                    </div>
                    <div>
                      <h3 className="heading-3 mb-2">Email Support</h3>
                      <p className="body-medium text-[var(--text-secondary)] mb-2">
                        Get answers to your questions via email.
                      </p>
                      <a 
                        href="mailto:healthmaksims@gmail.com" 
                        className="link-text"
                      >
                        healthmaksims@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="product-card">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[var(--accent-wash)] rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-[var(--accent-text)]" />
                    </div>
                    <div>
                      <h3 className="heading-3 mb-2">Response Time</h3>
                      <p className="body-medium text-[var(--text-secondary)] mb-2">
                        We typically respond within 24 hours.
                      </p>
                      <span className="body-small text-[var(--text-muted)]">
                        Monday - Friday: 9 AM - 6 PM EST
                      </span>
                    </div>
                  </div>
                </div>

                <div className="product-card">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[var(--accent-wash)] rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-6 h-6 text-[var(--accent-text)]" />
                    </div>
                    <div>
                      <h3 className="heading-3 mb-2">Quick Questions?</h3>
                      <p className="body-medium text-[var(--text-secondary)] mb-4">
                        Check our FAQ section for instant answers to common questions.
                      </p>
                      <a href="/faq" className="btn-secondary">
                        View FAQ
                      </a>
                    </div>
                  </div>
                </div>

                <div className="product-card">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[var(--accent-wash)] rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[var(--accent-text)]" />
                    </div>
                    <div>
                      <h3 className="heading-3 mb-2">Global Community</h3>
                      <p className="body-medium text-[var(--text-secondary)]">
                        LiveGood serves members worldwide with products available in 25+ countries.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Common Questions</h2>
              <p className="body-large text-[var(--text-secondary)]">
                Quick answers to frequently asked questions about LiveGood.
              </p>
            </div>
            
            <div className="ai-grid">
              <div className="product-card">
                <h3 className="heading-3 mb-3">How much does membership cost?</h3>
                <p className="body-medium text-[var(--text-secondary)]">
                  Just $49.95 monthly or $499.95 annually for full access to wholesale pricing 
                  and income opportunities.
                </p>
              </div>
              
              <div className="product-card">
                <h3 className="heading-3 mb-3">Are there monthly requirements?</h3>
                <p className="body-medium text-[var(--text-secondary)]">
                  No! Unlike other MLM companies, there are no mandatory monthly product 
                  purchases or auto-ship requirements.
                </p>
              </div>
              
              <div className="product-card">
                <h3 className="heading-3 mb-3">How do I get started?</h3>
                <p className="body-medium text-[var(--text-secondary)]">
                  Simply click "Join Now" to visit the LiveGood enrollment page. 
                  Choose your membership and start saving immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container text-center">
          <h2 className="heading-2 mb-4">Ready to Join LiveGood?</h2>
          <p className="body-large text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
            Don't wait to start saving on premium supplements and building passive income. 
            Join thousands of satisfied members today.
          </p>
          <a
            href="https://www.LiveGoodTour.com/Maksvell134"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>Join LiveGood Now</span>
            <Send className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;