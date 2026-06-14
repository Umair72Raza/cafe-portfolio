import React, { useState } from 'react';
import { X, Eye, Heart } from 'lucide-react';
import SEO from '../components/SEO';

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


const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80',
      alt: 'Artisan coffee bean cup on table',
      category: 'coffee'
    },
    {
      url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
      alt: 'Warm Shoreditch café bar styling',
      category: 'interior'
    },
    {
      url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
      alt: 'Pouring milk into warm cup',
      category: 'coffee'
    },
    {
      url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
      alt: 'Freshly baked buns and pastries',
      category: 'food'
    },
    {
      url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=600&q=80',
      alt: 'Cozy leather seating in quiet corner',
      category: 'interior'
    },
    {
      url: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
      alt: 'Sourdough avocado toast details',
      category: 'food'
    },
    {
      url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
      alt: 'V60 drip filter coffee brewing',
      category: 'coffee'
    },
    {
      url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
      alt: 'Baker preparing fresh pastries tray',
      category: 'food'
    },
    {
      url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80',
      alt: 'Barista tamping organic coffee grounds',
      category: 'coffee'
    },
    {
      url: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80',
      alt: 'Vibrant flat white on saucer',
      category: 'coffee'
    },
    {
      url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
      alt: 'Guests laughing over coffee drinks',
      category: 'interior'
    },
    {
      url: 'https://images.unsplash.com/photo-1489657780376-e0d8630c4bd3?auto=format&fit=crop&w=600&q=80',
      alt: 'Buttery French croissants close up',
      category: 'food'
    }
  ];

  return (
    <main className="bg-cream min-h-screen py-12">
      <SEO 
        title="Gallery" 
        description="View our Instagram-style gallery showing the cozy interiors, coffee pouring, and fresh pastries at The Daily Grind in Shoreditch." 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center space-y-4 mb-12">
          <span className="text-terracotta font-semibold tracking-wider text-sm uppercase">Moments & Flavors</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-deepgreen tracking-tight">Gallery</h1>
          <div className="h-1 w-20 bg-terracotta mx-auto rounded"></div>
          <p className="text-charcoal/70 max-w-xl mx-auto text-sm sm:text-base">
            A visual journey through our daily brews, house bakes, and the warm community that fills our space.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl aspect-square bg-cream-dark/20 border border-cream-dark/30 shadow-sm cursor-pointer group"
              onClick={() => setSelectedImg(img)}
              onMouseEnter={() => setHoveredIdx(index)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Image */}
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Hover Overlay */}
              <div 
                className={`absolute inset-0 bg-deepgreen/60 transition-opacity duration-300 flex flex-col items-center justify-center text-cream space-y-2 ${
                  hoveredIdx === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="bg-cream/20 p-3 rounded-full backdrop-blur-md">
                  <Eye className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider">View Photo</span>
                <span className="text-[10px] text-cream-dark font-light flex items-center gap-1">
                  <Heart className="w-3 h-3 text-terracotta fill-terracotta" /> @thedailygrind
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Bar */}
        <div className="mt-16 bg-deepgreen text-cream rounded-3xl p-8 sm:p-12 text-center space-y-6 border border-deepgreen-hover shadow-md max-w-4xl mx-auto">
          <div className="w-12 h-12 bg-cream/10 rounded-full flex items-center justify-center mx-auto text-terracotta">
            <Instagram className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">Follow Our Journey</h2>
          <p className="text-cream-dark max-w-md mx-auto text-sm">
            We share daily specials, barista pour guides, and behind-the-scenes stories on Instagram. Tag us in your photos to be featured!
          </p>
          <div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-terracotta hover:bg-terracotta-hover text-cream px-8 py-3 rounded-full font-semibold transition-colors duration-200 inline-block text-sm shadow-sm"
            >
              @thedailygrind
            </a>
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-50 bg-charcoal/90 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300"
          onClick={() => setSelectedImg(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-cream rounded-2xl overflow-hidden shadow-2xl animate-scaleIn border border-cream-dark/20"
            onClick={(e) => e.stopPropagation()} // Prevent close on card click
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-4 right-4 bg-charcoal/80 text-cream hover:bg-terracotta p-2.5 rounded-full transition-colors duration-200 z-10 cursor-pointer shadow-md"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Display */}
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-3/5 bg-black h-[350px] sm:h-[450px] md:h-[550px]">
                <img
                  src={selectedImg.url}
                  alt={selectedImg.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-2/5 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-terracotta font-semibold text-xs uppercase tracking-wider bg-terracotta/10 px-3 py-1 rounded-full inline-block">
                    {selectedImg.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-deepgreen leading-tight">
                    {selectedImg.alt}
                  </h3>
                  <div className="h-px bg-cream-dark/60 w-full"></div>
                  <p className="text-charcoal/70 text-sm leading-relaxed">
                    Fresh moments captured live at our Shoreditch location. We roast, bake, and brew everything right here at 42 Redchurch Street.
                  </p>
                </div>

                <div className="flex items-center space-x-3 text-xs text-charcoal/50">
                  <div className="w-8 h-8 rounded-full bg-deepgreen/10 flex items-center justify-center text-deepgreen font-bold">
                    DG
                  </div>
                  <div>
                    <p className="font-bold text-charcoal">The Daily Grind</p>
                    <p>Shoreditch, London</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Gallery;
