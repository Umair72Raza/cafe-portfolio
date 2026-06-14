import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Coffee, Menu, X } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Add scroll class when page is scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Our Story', path: '/story' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Visit Us', path: '/visit' }
  ];

  const activeStyle = "text-terracotta border-b-2 border-terracotta pb-1 font-semibold";
  const inactiveStyle = "text-deepgreen hover:text-terracotta transition-colors duration-200 font-medium pb-1 border-b-2 border-transparent";

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-cream/90 backdrop-blur-md shadow-md py-3' 
          : 'bg-cream py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center space-x-2 group focus:outline-none" onClick={() => setIsOpen(false)}>
            <Coffee className="w-8 h-8 text-terracotta group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-serif text-2xl font-bold tracking-tight text-deepgreen">
              The Daily <span className="text-terracotta">Grind</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
              >
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/visit"
              className="bg-terracotta text-cream px-5 py-2.5 rounded-full font-medium hover:bg-terracotta-hover transition-colors duration-200 text-sm tracking-wide shadow-sm"
            >
              Find Us
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-deepgreen hover:text-terracotta p-2 focus:outline-none"
              aria-label={isOpen ? "Close Menu" : "Open Menu"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden absolute left-0 right-0 bg-cream/95 backdrop-blur-lg border-b border-cream-dark transition-all duration-300 ease-in-out shadow-lg overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100 py-6 border-t border-cream-dark/40' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 space-y-4 flex flex-col items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => 
                `block text-lg py-2 ${isActive ? 'text-terracotta font-semibold' : 'text-deepgreen font-medium'}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Link
            to="/visit"
            onClick={() => setIsOpen(false)}
            className="w-full max-w-[200px] text-center bg-terracotta text-cream px-6 py-3 rounded-full font-medium hover:bg-terracotta-hover transition-colors duration-200 block shadow-sm"
          >
            Find Us
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
