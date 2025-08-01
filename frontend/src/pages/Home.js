import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Users, TrendingUp, Heart, Star, CheckCircle } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { testimonialAPI, siteAPI } from '../services/api';
import LoadingSpinner, { LoadingCard } from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

// Mock product categories - can be moved to API later if needed
const productCategories = [
  {
    name: "Daily Wellness",
    description: "Complete nutrition for everyday health",
    products: ["Multi-Vitamin", "Omega-3", "Vitamin D3"]
  },
  {
    name: "Energy & Performance", 
    description: "Natural energy and workout support",
    products: ["Pre-Workout", "Protein Powder", "BCAAs"]
  },
  {
    name: "Digestive Health",
    description: "Support your gut health naturally",
    products: ["Probiotics", "Digestive Enzymes", "Fiber Blend"]
  },
  {
    name: "Sleep & Recovery",
    description: "Rest better, recover faster",
    products: ["Sleep Support", "Magnesium", "Melatonin"]
  }
];

const Home = () => {
  // Fetch testimonials and site stats
  const { 
    data: testimonials, 
    loading: testimonialsLoading, 
    error: testimonialsError,
    refetch: refetchTestimonials 
  } = useApi(() => testimonialAPI.getTestimonials());

  const { 
    data: siteStats, 
    loading: statsLoading, 
    error: statsError,
    refetch: refetchStats 
  } = useApi(() => siteAPI.getStats());

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="max-width-4xl mx-auto text-center">
            <h1 className="heading-1 mb-6">
              Premium Wellness Products at 
              <span className="text-[var(--accent-text)]"> Wholesale Prices</span>
            </h1>
            <p className="body-large text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
              Save up to 75% on high-quality supplements while building passive income. 
              Join thousands worldwide who've discovered the LiveGood difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href="https://www.LiveGoodTour.com/Maksvell134"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center space-x-2"
              >
                <span>Start Saving Today</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link to="/about" className="btn-secondary">
                Learn More
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              {statsLoading ? (
                <>
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="text-center">
                      <div className="h-8 bg-[var(--border-light)] rounded mb-2 animate-pulse"></div>
                      <div className="h-4 bg-[var(--border-light)] rounded animate-pulse"></div>
                    </div>
                  ))}
                </>
              ) : statsError ? (
                <div className="col-span-full">
                  <ErrorMessage 
                    error="Failed to load statistics" 
                    onRetry={refetchStats}
                    showIcon={false}
                  />
                </div>
              ) : siteStats ? (
                <>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--text-primary)]">{siteStats.members_saved}</div>
                    <div className="body-small text-[var(--text-secondary)]">Member Savings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--text-primary)]">{siteStats.countries}</div>
                    <div className="body-small text-[var(--text-secondary)]">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--text-primary)]">{siteStats.products_offered}</div>
                    <div className="body-small text-[var(--text-secondary)]">Premium Products</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--text-primary)]">{siteStats.avg_savings}</div>
                    <div className="body-small text-[var(--text-secondary)]">Average Savings</div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Why Choose LiveGood?</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              We're revolutionizing the wellness industry with transparent pricing, 
              premium quality, and fair income opportunities.
            </p>
          </div>
          
          <div className="ai-grid">
            <div className="product-card text-center">
              <div className="w-12 h-12 bg-[var(--accent-wash)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-[var(--accent-text)]" />
              </div>
              <h3 className="heading-3 mb-3">Premium Quality</h3>
              <p className="body-medium text-[var(--text-secondary)]">
                GMP-certified manufacturing, third-party testing, and premium ingredients 
                ensure you get pharmaceutical-grade supplements.
              </p>
            </div>
            
            <div className="product-card text-center">
              <div className="w-12 h-12 bg-[var(--accent-wash)] rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-[var(--accent-text)]" />
              </div>
              <h3 className="heading-3 mb-3">Massive Savings</h3>
              <p className="body-medium text-[var(--text-secondary)]">
                Cut out retail markups and save up to 75% on the same quality 
                supplements you'd pay premium prices for elsewhere.
              </p>
            </div>
            
            <div className="product-card text-center">
              <div className="w-12 h-12 bg-[var(--accent-wash)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-[var(--accent-text)]" />
              </div>
              <h3 className="heading-3 mb-3">Income Opportunity</h3>
              <p className="body-medium text-[var(--text-secondary)]">
                Build passive income with our fair 2x15 matrix system. 
                No expensive auto-ship requirements or recruitment pressure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-[var(--bg-section)]">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Product Categories</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              Comprehensive wellness solutions for every aspect of your health journey.
            </p>
          </div>
          
          <div className="ai-grid">
            {productCategories.map((category, index) => (
              <div key={index} className="product-card">
                <h3 className="heading-3 mb-3">{category.name}</h3>
                <p className="body-medium text-[var(--text-secondary)] mb-4">
                  {category.description}
                </p>
                <ul className="space-y-2">
                  {category.products.map((product, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-[var(--accent-text)]" />
                      <span className="body-small text-[var(--text-body)]">{product}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">What Our Members Say</h2>
            <p className="body-large text-[var(--text-secondary)]">
              Real results from real people in the LiveGood community.
            </p>
          </div>
          
          {testimonialsLoading ? (
            <div className="ai-grid">
              {[1, 2, 3].map((i) => (
                <LoadingCard key={i} />
              ))}
            </div>
          ) : testimonialsError ? (
            <ErrorMessage 
              error="Failed to load testimonials" 
              onRetry={refetchTestimonials}
            />
          ) : testimonials && testimonials.length > 0 ? (
            <div className="ai-grid">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="product-card">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="body-medium text-[var(--text-body)] mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="border-t border-[var(--border-light)] pt-4">
                    <div className="font-semibold text-[var(--text-primary)]">{testimonial.name}</div>
                    <div className="body-small text-[var(--text-secondary)]">{testimonial.location}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center">
              <p className="body-medium text-[var(--text-secondary)]">No testimonials available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container text-center">
          <h2 className="heading-2 mb-4">Ready to Transform Your Wellness Journey?</h2>
          <p className="body-large text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
            Join thousands of people who are saving money on premium supplements 
            while building passive income with LiveGood.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://www.LiveGoodTour.com/Maksvell134"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center space-x-2"
            >
              <Heart className="w-4 h-4" />
              <span>Join LiveGood Today</span>
            </a>
            <Link to="/faq" className="btn-secondary">
              Have Questions?
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;