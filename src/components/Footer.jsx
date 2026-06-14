import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Mail, Phone, MapPin } from 'lucide-react';

const Instagram = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deepgreen text-cream pt-16 pb-8 border-t border-deepgreen-hover">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 group focus:outline-none">
              <Coffee className="w-8 h-8 text-terracotta group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-serif text-2xl font-bold tracking-tight text-cream">
                The Daily <span className="text-terracotta">Grind</span>
              </span>
            </Link>
            <p className="text-cream-dark text-sm leading-relaxed max-w-xs">
              Proper coffee, baked fresh, served with heart in the creative hub of Shoreditch, London. Est. 2026.
            </p>
            <div className="flex space-x-4 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-deepgreen-hover border border-cream/20 flex items-center justify-center hover:bg-terracotta hover:border-terracotta transition-colors duration-300 text-cream focus:outline-none"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-deepgreen-hover border border-cream/20 flex items-center justify-center hover:bg-terracotta hover:border-terracotta transition-colors duration-300 text-cream focus:outline-none"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold tracking-wide border-b border-cream/10 pb-2">Quick Links</h3>
            <ul className="space-y-2 text-sm text-cream-dark">
              <li>
                <Link to="/" className="hover:text-terracotta transition-colors duration-200">Home</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-terracotta transition-colors duration-200">Our Menu</Link>
              </li>
              <li>
                <Link to="/story" className="hover:text-terracotta transition-colors duration-200">Our Story</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-terracotta transition-colors duration-200">Gallery</Link>
              </li>
              <li>
                <Link to="/visit" className="hover:text-terracotta transition-colors duration-200">Visit Us & Contact</Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold tracking-wide border-b border-cream/10 pb-2">Opening Hours</h3>
            <ul className="space-y-2 text-sm text-cream-dark">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="font-medium text-cream">7am - 6pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday - Sunday</span>
                <span className="font-medium text-cream">8am - 5pm</span>
              </li>
              <li className="pt-2 text-xs italic text-terracotta">Kitchen closes 45 mins before doors.</li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold tracking-wide border-b border-cream/10 pb-2">Contact Us</h3>
            <ul className="space-y-3 text-sm text-cream-dark">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                <span>42 Redchurch Street,<br />Shoreditch, London E2 7DJ</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-terracotta shrink-0" />
                <a href="tel:+442071234567" className="hover:text-terracotta transition-colors duration-200">+44 (0) 20 7123 4567</a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-terracotta shrink-0" />
                <a href="mailto:hello@thedailygrind.co.uk" className="hover:text-terracotta transition-colors duration-200">hello@thedailygrind.co.uk</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-cream/10 text-center text-xs text-cream-dark flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {currentYear} The Daily Grind Café. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:underline hover:text-cream">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#" className="hover:underline hover:text-cream">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
