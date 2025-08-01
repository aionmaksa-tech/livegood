import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe, Shield, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[var(--bg-section)] border-t border-[var(--border-light)]">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-strong)] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">LG</span>
              </div>
              <span className="heading-3 text-[var(--text-primary)]">LiveGood</span>
            </div>
            <p className="body-medium text-[var(--text-secondary)] mb-6 max-w-md">
              Empowering people worldwide with premium wellness products at wholesale prices. 
              Join thousands who are saving money and building income with LiveGood.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-[var(--accent-text)]" />
                <span className="body-small text-[var(--text-secondary)]">GMP Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-[var(--accent-text)]" />
                <span className="body-small text-[var(--text-secondary)]">Global Access</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="heading-3 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="body-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors">
                  About LiveGood
                </Link>
              </li>
              <li>
                <Link to="/faq" className="body-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/blog" className="body-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="body-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Started */}
          <div>
            <h3 className="heading-3 mb-4">Get Started</h3>
            <div className="space-y-4">
              <a
                href="https://www.LiveGoodTour.com/Maksvell134"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                Join LiveGood
              </a>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[var(--accent-text)]" />
                <span className="body-small text-[var(--text-secondary)]">Questions? Contact us</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--border-light)] mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Heart className="w-4 h-4 text-[var(--accent-text)]" />
              <span className="body-small text-[var(--text-secondary)]">
                Built with care for your wellness journey
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <span className="body-small text-[var(--text-muted)]">
                © 2024 LiveGood Affiliate. All rights reserved.
              </span>
              <span className="body-small text-[var(--text-muted)]">
                Independent Affiliate
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;