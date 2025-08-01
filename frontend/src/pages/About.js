import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Globe, TrendingUp, Heart, CheckCircle, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-1 mb-6">
              About <span className="text-[var(--accent-text)]">LiveGood</span>
            </h1>
            <p className="body-large text-[var(--text-secondary)] mb-8">
              We're revolutionizing the wellness industry by making premium health products 
              accessible to everyone while creating fair income opportunities worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-[var(--bg-section)]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Our Mission</h2>
              <p className="body-large text-[var(--text-body)] mb-6">
                LiveGood exists to democratize access to premium wellness products. 
                We believe everyone deserves high-quality supplements without the premium price tags.
              </p>
              <p className="body-medium text-[var(--text-secondary)] mb-8">
                By cutting out retail markups and connecting directly with consumers, 
                we're able to offer pharmaceutical-grade supplements at up to 75% off retail prices.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-[var(--accent-text)]" />
                  <span className="body-small">Premium Quality</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-[var(--accent-text)]" />
                  <span className="body-small">Fair Pricing</span>
                </div>
              </div>
            </div>
            <div className="product-card">
              <h3 className="heading-3 mb-4">Why We're Different</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[var(--accent-text)] mt-0.5" />
                  <span className="body-medium">No expensive auto-ship requirements</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[var(--accent-text)] mt-0.5" />
                  <span className="body-medium">Third-party tested for purity and potency</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[var(--accent-text)] mt-0.5" />
                  <span className="body-medium">GMP-certified manufacturing facilities</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[var(--accent-text)] mt-0.5" />
                  <span className="body-medium">Fair compensation plan for affiliates</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">How LiveGood Works</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              Our simple membership model gives you access to wholesale pricing and income opportunities.
            </p>
          </div>
          
          <div className="ai-grid">
            <div className="product-card text-center">
              <div className="w-16 h-16 bg-[var(--accent-wash)] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-[var(--accent-text)]">1</span>
              </div>
              <h3 className="heading-3 mb-4">Join as a Member</h3>
              <p className="body-medium text-[var(--text-secondary)]">
                Simple $49.95 monthly membership gives you access to wholesale pricing 
                on our entire product line.
              </p>
            </div>
            
            <div className="product-card text-center">
              <div className="w-16 h-16 bg-[var(--accent-wash)] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-[var(--accent-text)]">2</span>
              </div>
              <h3 className="heading-3 mb-4">Save on Products</h3>
              <p className="body-medium text-[var(--text-secondary)]">
                Purchase only what you need. No forced auto-ship orders. 
                Save up to 75% compared to retail prices.
              </p>
            </div>
            
            <div className="product-card text-center">
              <div className="w-16 h-16 bg-[var(--accent-wash)] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-[var(--accent-text)]">3</span>
              </div>
              <h3 className="heading-3 mb-4">Earn Income (Optional)</h3>
              <p className="body-medium text-[var(--text-secondary)]">
                Share with others and build passive income through our 
                fair 2x15 matrix compensation plan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compensation Plan */}
      <section className="py-20 bg-[var(--bg-section)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="heading-2 mb-4">The 2x15 Matrix System</h2>
              <p className="body-large text-[var(--text-secondary)]">
                A fair, transparent compensation plan designed for sustainable income growth.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="product-card">
                <h3 className="heading-3 mb-4">How the Matrix Works</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[var(--accent-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">2</span>
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">Width Limit</div>
                      <p className="body-small text-[var(--text-secondary)]">Everyone can only have 2 direct referrals, ensuring fairness</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[var(--accent-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">15</span>
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">Depth Levels</div>
                      <p className="body-small text-[var(--text-secondary)]">Matrix goes 15 levels deep, creating massive earning potential</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="w-6 h-6 text-[var(--accent-text)] mt-0.5" />
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">Passive Income</div>
                      <p className="body-small text-[var(--text-secondary)]">Earn from everyone in your matrix, not just direct referrals</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="heading-3 mb-6">Key Benefits</h3>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-[var(--accent-text)] mt-0.5" />
                    <span className="body-medium">Equal opportunity for all members</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-[var(--accent-text)] mt-0.5" />
                    <span className="body-medium">No pressure to recruit or sell</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-[var(--accent-text)] mt-0.5" />
                    <span className="body-medium">Multiple income streams as matrix grows</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-[var(--accent-text)] mt-0.5" />
                    <span className="body-medium">Global accessibility and support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Who Is LiveGood For?</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              LiveGood is designed for anyone who values health, fair pricing, and financial opportunity.
            </p>
          </div>
          
          <div className="ai-grid">
            <div className="product-card text-center">
              <Heart className="w-12 h-12 text-[var(--accent-text)] mx-auto mb-4" />
              <h3 className="heading-3 mb-3">Health-Conscious Individuals</h3>
              <p className="body-medium text-[var(--text-secondary)]">
                People who prioritize their wellness and want premium supplements 
                without premium prices.
              </p>
            </div>
            
            <div className="product-card text-center">
              <TrendingUp className="w-12 h-12 text-[var(--accent-text)] mx-auto mb-4" />
              <h3 className="heading-3 mb-3">Income Seekers</h3>
              <p className="body-medium text-[var(--text-secondary)]">
                Those looking for legitimate side income or passive income 
                opportunities through network marketing.
              </p>
            </div>
            
            <div className="product-card text-center">
              <Users className="w-12 h-12 text-[var(--accent-text)] mx-auto mb-4" />
              <h3 className="heading-3 mb-3">Community Builders</h3>
              <p className="body-medium text-[var(--text-secondary)]">
                People who enjoy sharing valuable products and opportunities 
                with their network and community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container text-center">
          <h2 className="heading-2 mb-4">Ready to Get Started?</h2>
          <p className="body-large text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
            Join thousands of members who are already saving money and building income with LiveGood's 
            fair, transparent approach to wellness and network marketing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://www.LiveGoodTour.com/Maksvell134"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center space-x-2"
            >
              <span>Join LiveGood Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link to="/faq" className="btn-secondary">
              View FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;