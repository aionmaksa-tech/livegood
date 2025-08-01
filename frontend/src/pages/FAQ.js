import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ArrowRight, MessageSquare } from 'lucide-react';
import { faqData } from '../mock';

const FAQ = () => {
  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (id) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-1 mb-6">
              Frequently Asked <span className="text-[var(--accent-text)]">Questions</span>
            </h1>
            <p className="body-large text-[var(--text-secondary)] mb-8">
              Get answers to the most common questions about LiveGood, our products, 
              and the income opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[var(--bg-section)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqData.map((faq) => (
                <div key={faq.id} className="product-card">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <h3 className="heading-3 pr-4">{faq.question}</h3>
                    {openItem === faq.id ? (
                      <ChevronUp className="w-5 h-5 text-[var(--accent-text)] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[var(--accent-text)] flex-shrink-0" />
                    )}
                  </button>
                  
                  {openItem === faq.id && (
                    <div className="mt-4 pt-4 border-t border-[var(--border-light)]">
                      <p className="body-medium text-[var(--text-body)] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Help Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="product-card text-center">
                <MessageSquare className="w-12 h-12 text-[var(--accent-text)] mx-auto mb-4" />
                <h3 className="heading-3 mb-4">Still Have Questions?</h3>
                <p className="body-medium text-[var(--text-secondary)] mb-6">
                  Our team is here to help. Reach out with any questions about 
                  LiveGood products, membership, or the income opportunity.
                </p>
                <Link to="/contact" className="btn-secondary">
                  Contact Us
                </Link>
              </div>
              
              <div className="product-card text-center">
                <div className="w-12 h-12 bg-[var(--accent-wash)] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[var(--accent-text)] font-bold">LG</span>
                </div>
                <h3 className="heading-3 mb-4">Ready to Join?</h3>
                <p className="body-medium text-[var(--text-secondary)] mb-6">
                  Start your LiveGood journey today. Get instant access to wholesale 
                  pricing and begin building your income opportunity.
                </p>
                <a
                  href="https://www.LiveGoodTour.com/Maksvell134"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center space-x-2 mx-auto"
                >
                  <span>Join Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="py-20 bg-[var(--bg-section)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-2 text-center mb-12">Quick Facts About LiveGood</h2>
            <div className="ai-grid">
              <div className="product-card">
                <h3 className="heading-3 mb-3">Membership Cost</h3>
                <p className="body-medium text-[var(--text-body)]">
                  Just $49.95 monthly or $499.95 annually for full access to wholesale pricing 
                  and income opportunities.
                </p>
              </div>
              
              <div className="product-card">
                <h3 className="heading-3 mb-3">Product Quality</h3>
                <p className="body-medium text-[var(--text-body)]">
                  All products are manufactured in GMP-certified facilities and 
                  third-party tested for purity and potency.
                </p>
              </div>
              
              <div className="product-card">
                <h3 className="heading-3 mb-3">No Auto-Ship</h3>
                <p className="body-medium text-[var(--text-body)]">
                  Unlike other MLM companies, there are no mandatory monthly product 
                  purchases or auto-ship requirements.
                </p>
              </div>
              
              <div className="product-card">
                <h3 className="heading-3 mb-3">Global Opportunity</h3>
                <p className="body-medium text-[var(--text-body)]">
                  LiveGood is expanding worldwide, with opportunities available 
                  in 25+ countries and growing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container text-center">
          <h2 className="heading-2 mb-4">Questions Answered? Ready to Start?</h2>
          <p className="body-large text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
            Join thousands of people who have already discovered the LiveGood advantage. 
            Start saving on premium supplements today.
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

export default FAQ;