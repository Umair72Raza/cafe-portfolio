import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Mail, Send, Award, Star } from 'lucide-react';
import SEO from '../components/SEO';

const Home = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const featuredItems = [
    {
      name: 'Flat White',
      price: '£3.20',
      description: 'Velvety microfoam over a double shot of our house espresso blend.',
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=500&q=80'
    },
    {
      name: 'Avocado Toast',
      price: '£6.50',
      description: 'Smashed avocado, chilli flakes, pumpkin seeds, and lemon oil on sourdough.',
      image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=500&q=80'
    },
    {
      name: 'Cinnamon Bun',
      price: '£3.20',
      description: 'Soft, spiced dough rolled with organic cinnamon, topped with light glaze.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80'
    }
  ];

  const testimonials = [
    {
      quote: "Simply the best flat white in East London. The staff are lovely and the atmosphere is cozy, whether you are working or catching up with friends.",
      author: "Sarah L.",
      role: "Shoreditch Local"
    },
    {
      quote: "Their cinnamon buns are legendary! I make a detour every Saturday morning just to grab one fresh from the oven. Unbeatable quality.",
      author: "James M.",
      role: "Food Blogger"
    },
    {
      quote: "Ethically sourced, perfectly roasted, and served with a smile. The Daily Grind is exactly what a neighborhood coffee shop should be.",
      author: "Elena R.",
      role: "Regular Customer"
    }
  ];

  return (
    <main>
      <SEO 
        title="Proper Coffee, Fresh Bakes" 
        description="Proper coffee, baked fresh, served with heart. Visit The Daily Grind in Shoreditch, London for locally roasted beans, fresh sourdough eats, and organic pastries." 
      />

      {/* 1. Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center bg-deepgreen/45 text-cream overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80"
            alt="Cozy Shoreditch Cafe Interior"
            className="w-full h-full object-cover filter brightness-50"
            loading="eager"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-terracotta font-semibold tracking-widest text-sm uppercase bg-cream/10 backdrop-blur-md px-4 py-1.5 rounded-full inline-block">
            Est. 2026 &bull; Shoreditch, London
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight">
            Proper coffee, baked fresh, <br />
            <span className="text-terracotta">served with heart.</span>
          </h1>
          <p className="text-lg sm:text-xl text-cream/90 max-w-2xl mx-auto font-light leading-relaxed">
            Locally roasted artisan coffee, organic pastries baked daily, and warm neighborhood hospitality in the heart of East London.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/menu"
              className="w-full sm:w-auto bg-terracotta hover:bg-terracotta-hover text-cream px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 group shadow-md"
            >
              View Our Menu
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/visit"
              className="w-full sm:w-auto bg-cream/10 hover:bg-cream/20 text-cream border border-cream/30 hover:border-cream/50 px-8 py-4 rounded-full font-semibold transition-all duration-300 backdrop-blur-sm"
            >
              Find Us
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Our Story Teaser */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-terracotta font-semibold text-sm tracking-wider uppercase">
                <Award className="w-5 h-5" />
                <span>Our Story</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deepgreen tracking-tight leading-tight">
                Two friends, a shared dream, and a lot of caffeine.
              </h2>
              <p className="text-charcoal/80 leading-relaxed text-lg">
                The Daily Grind was started in Shoreditch by two lifelong friends who wanted to build a creative community space around the perfect cup of coffee. We believe that good coffee shouldn't be pretentious. It should be ethical, expertly brewed, and served with a genuine smile.
              </p>
              <p className="text-charcoal/80 leading-relaxed">
                We source our beans directly from sustainable farms, roasters right down the street, and craft our sourdough and pastries using organic ingredients.
              </p>
              <div className="pt-2">
                <Link
                  to="/story"
                  className="inline-flex items-center gap-2 text-terracotta font-semibold hover:text-terracotta-hover group border-b border-terracotta/20 hover:border-terracotta transition-all pb-1"
                >
                  Read Our Full Story
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-2 rounded-2xl bg-deepgreen/10 -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80"
                alt="Craft coffee pour over in progress"
                className="relative z-10 w-full h-[400px] object-cover rounded-xl shadow-lg border border-cream-dark/30 hover:scale-[1.01] transition-transform duration-300"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Menu Items */}
      <section className="py-20 bg-sand border-y border-cream-dark/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-terracotta font-semibold tracking-wider text-sm uppercase">Curated Favorites</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deepgreen tracking-tight">Featured from Our Menu</h2>
            <p className="text-charcoal/70">A small taste of the fresh, handcrafted items we prepare with care every morning.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <div 
                key={index}
                className="bg-cream rounded-2xl overflow-hidden border border-cream-dark/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4 bg-terracotta text-cream px-3 py-1 rounded-full text-sm font-semibold tracking-wide shadow-sm">
                    {item.price}
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between text-left space-y-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-deepgreen">{item.name}</h3>
                    <p className="text-charcoal/70 text-sm leading-relaxed mt-1">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-deepgreen hover:bg-deepgreen-hover text-cream px-8 py-3.5 rounded-full font-semibold transition-colors duration-300"
            >
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Testimonials */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-terracotta font-semibold tracking-wider text-sm uppercase">Kind Words</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deepgreen tracking-tight">Loved by the Community</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <div 
                key={index}
                className="bg-sand p-8 rounded-2xl border border-cream-dark/20 relative flex flex-col justify-between text-left shadow-sm"
              >
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-terracotta text-terracotta" />
                  ))}
                </div>
                <p className="text-charcoal/80 italic leading-relaxed flex-grow text-sm md:text-base mb-6">
                  "{t.quote}"
                </p>
                <div>
                  <h4 className="font-serif font-bold text-deepgreen text-base">{t.author}</h4>
                  <p className="text-xs text-charcoal/50">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Location, Opening Hours & Map Strip */}
      <section className="bg-deepgreen text-cream border-t border-deepgreen-hover">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          {/* Details Column */}
          <div className="p-8 sm:p-16 flex flex-col justify-center space-y-8">
            <div>
              <span className="text-terracotta font-semibold tracking-wider text-sm uppercase">Come Visit Us</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mt-2">Find a Table Today</h2>
              <p className="text-cream-dark text-sm sm:text-base leading-relaxed mt-4">
                We are situated right on Redchurch Street, just a short walk from Shoreditch High Street Station and Liverpool Street Station. Pop in for a brew, a quick bite, or just to say hello.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm text-cream-dark">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-cream font-medium">
                  <MapPin className="w-4 h-4 text-terracotta" />
                  <span>Address</span>
                </div>
                <p className="pl-6">
                  42 Redchurch Street,<br />
                  Shoreditch, London<br />
                  E2 7DJ
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-cream font-medium">
                  <Clock className="w-4 h-4 text-terracotta" />
                  <span>Opening Hours</span>
                </div>
                <p className="pl-6">
                  Mon - Fri: 7am - 6pm<br />
                  Sat - Sun: 8am - 5pm
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/visit"
                className="bg-terracotta hover:bg-terracotta-hover text-cream px-6 py-3 rounded-full font-semibold transition-colors duration-200 inline-block text-sm tracking-wide"
              >
                Directions & Full Contact
              </Link>
            </div>
          </div>

          {/* Map Column */}
          <div className="h-[350px] lg:h-auto min-h-[350px] relative w-full bg-cream-dark/20 border-t lg:border-t-0 lg:border-l border-deepgreen-hover">
            {/* Google Map Iframe Placeholder */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.4357497217346!2d-0.07849672337854134!3d51.52355447181734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d12345!2d-0.0784967!3d51.5235545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="The Daily Grind Google Map Location"
              className="w-full h-full grayscale brightness-90 filter"
            ></iframe>
          </div>
        </div>
      </section>

      {/* 6. Newsletter Signup */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="w-16 h-16 bg-terracotta/10 rounded-full flex items-center justify-center mx-auto text-terracotta">
            <Mail className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-deepgreen">Join the Coffee Club</h2>
          <p className="text-charcoal/70 max-w-lg mx-auto text-sm sm:text-base">
            Subscribe to our newsletter for brew guides, announcements of community events, and 10% off your next visit.
          </p>

          <form onSubmit={handleSubscribe} className="max-w-md mx-auto pt-4">
            {subscribed ? (
              <div className="bg-deepgreen text-cream px-6 py-4 rounded-xl text-sm font-medium animate-fadeIn flex items-center justify-center gap-2">
                <Send className="w-4 h-4 text-terracotta animate-bounce" />
                Thank you! Check your inbox for your 10% discount.
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-sand border border-cream-dark/60 text-charcoal px-5 py-3 rounded-full flex-grow text-sm focus:outline-none focus:border-terracotta"
                />
                <button
                  type="submit"
                  className="bg-terracotta hover:bg-terracotta-hover text-cream font-semibold px-6 py-3 rounded-full text-sm transition-colors duration-200 shadow-sm shrink-0 flex items-center justify-center gap-2"
                >
                  <span>Subscribe</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  );
};

export default Home;
