import React, { useState } from 'react';
import { Coffee, Utensils, Croissant as PastryIcon, HelpCircle } from 'lucide-react';
import SEO from '../components/SEO';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const menuCategories = [
    { id: 'all', name: 'Full Menu', icon: null },
    { id: 'coffee', name: 'Coffee & Drinks', icon: Coffee },
    { id: 'food', name: 'Kitchen & Food', icon: Utensils },
    { id: 'pastries', name: 'Fresh Pastries', icon: PastryIcon }
  ];

  const menuData = {
    coffee: {
      title: 'Coffee & Crafted Drinks',
      description: 'Our beans are ethically sourced, rotated seasonally, and roasted locally in Shoreditch. Served as a double shot as standard.',
      image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80',
      items: [
        { name: 'Flat White', price: '£3.20', description: 'Velvety microfoam folded over a double shot of our house espresso blend.', tags: ['Organic Milk'] },
        { name: 'Cortado', price: '£3.00', description: 'Equal parts double shot espresso and warm, textured milk. Rich and balanced.', tags: ['Organic Milk'] },
        { name: 'Pour Over', price: '£3.80', description: 'Hand-poured single-origin filter coffee, showcasing complex tasting notes.', tags: ['Single Origin', 'Black'] },
        { name: 'Iced Latte', price: '£3.50', description: 'Chilled house espresso and cold milk served over cubed ice in a tall glass.', tags: ['Organic Milk', 'Iced'] }
      ]
    },
    food: {
      title: 'Fresh From the Kitchen',
      description: 'Warm, satisfying dishes prepared to order using local organic sourdough and fresh seasonal ingredients.',
      image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
      items: [
        { name: 'Avocado Toast', price: '£6.50', description: 'Smashed Haas avocado, toasted pumpkin seeds, chilli flakes, and organic lemon oil on toasted sourdough.', tags: ['V', 'VG', 'GFO'] },
        { name: 'Breakfast Bap', price: '£5.80', description: 'Free-range fried egg, dry-cured smoked bacon, and house-made tomato relish in a toasted brioche bun.', tags: ['NF'] },
        { name: 'Soup of the Day', price: '£5.50', description: 'Our chef\'s daily seasonal soup, prepared from scratch and served with warm toasted sourdough.', tags: ['V', 'VG', 'GFO'] }
      ]
    },
    pastries: {
      title: 'Baked In-House Daily',
      description: 'Laminated and baked fresh in our ovens every morning by 6:30am. Using organic flour and premium Normandy butter.',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
      items: [
        { name: 'Croissant', price: '£2.80', description: 'Classic all-butter French croissant. Flaky, light layers with a honeycomb interior.', tags: ['V'] },
        { name: 'Pain au Chocolat', price: '£3.00', description: 'Flaky laminated pastry filled with two rich batons of Belgian dark chocolate.', tags: ['V'] },
        { name: 'Cinnamon Bun', price: '£3.20', description: 'Swedish-style brioche rolled with cardamom, brown sugar, and organic cinnamon, topped with light glaze.', tags: ['V'] }
      ]
    }
  };

  // Helper to get active items
  const getFilteredItems = () => {
    if (activeCategory === 'all') {
      return Object.entries(menuData);
    }
    return [[activeCategory, menuData[activeCategory]]];
  };

  return (
    <main className="py-12 bg-cream min-h-screen">
      <SEO 
        title="Our Menu" 
        description="Browse the menu at The Daily Grind. Locally roasted coffee, specialty brews, artisan toast, and freshly baked pastries in Shoreditch." 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <div className="text-center space-y-4 mb-12">
          <span className="text-terracotta font-semibold tracking-wider text-sm uppercase">Curated Selection</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-deepgreen tracking-tight">Our Menu</h1>
          <div className="h-1 w-20 bg-terracotta mx-auto rounded"></div>
          <p className="text-charcoal/70 max-w-xl mx-auto text-sm sm:text-base">
            We work with small, sustainable farms and local purveyors to bring you premium coffee and food. Everything is prepared with care in Shoreditch.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-16 border-b border-cream-dark/50 pb-6">
          {menuCategories.map((category) => {
            const Icon = category.icon;
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-terracotta text-cream shadow-sm scale-105'
                    : 'bg-sand text-deepgreen border border-cream-dark/50 hover:bg-cream-dark/30 hover:border-deepgreen/30'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items List */}
        <div className="space-y-20">
          {getFilteredItems().map(([catId, catContent]) => (
            <section key={catId} className="space-y-8 animate-fadeIn">
              {/* Category Header Card */}
              <div className="relative rounded-2xl overflow-hidden h-48 sm:h-64 flex items-center justify-center text-center px-4 bg-deepgreen/40 shadow-sm border border-cream-dark/20">
                <img
                  src={catContent.image}
                  alt={catContent.title}
                  className="absolute inset-0 w-full h-full object-cover filter brightness-50 z-0"
                  loading="lazy"
                />
                <div className="relative z-10 max-w-lg space-y-2">
                  <h2 className="font-serif text-2xl sm:text-4xl font-bold text-cream tracking-tight">
                    {catContent.title}
                  </h2>
                  <p className="text-cream-dark/95 text-xs sm:text-sm font-light leading-relaxed">
                    {catContent.description}
                  </p>
                </div>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                {catContent.items.map((item, idx) => (
                  <div 
                    key={idx}
                    className="bg-sand p-6 rounded-xl border border-cream-dark/30 hover:border-terracotta/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1.5">
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-deepgreen group-hover:text-terracotta">
                          {item.name}
                        </h3>
                        <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <span className="font-serif text-lg font-semibold text-terracotta shrink-0 bg-cream px-3 py-1 rounded-md border border-cream-dark/30">
                        {item.price}
                      </span>
                    </div>

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {item.tags.map((tag) => (
                          <span 
                            key={tag}
                            className="bg-cream-dark/40 text-deepgreen/90 text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Dietary Info / Extras Note */}
        <div className="mt-20 bg-sand border border-cream-dark/40 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-2 text-deepgreen">
            <HelpCircle className="w-6 h-6 text-terracotta shrink-0" />
            <h3 className="font-serif text-xl font-bold">Menu Notes & Extras</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-charcoal/80">
            <div className="space-y-2">
              <h4 className="font-semibold text-deepgreen">Milk Alternatives (+£0.40)</h4>
              <p>We offer Oatly (Oat), Bonsoy (Soy), and Almond Breeze (Almond) as dairy-free options for all our hot and cold beverages.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-deepgreen">Dietary Key</h4>
              <p className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="bg-cream border border-cream-dark px-2 py-1 rounded">V = Vegetarian</span>
                <span className="bg-cream border border-cream-dark px-2 py-1 rounded">VG = Vegan</span>
                <span className="bg-cream border border-cream-dark px-2 py-1 rounded">GFO = Gluten-Free Option Available</span>
                <span className="bg-cream border border-cream-dark px-2 py-1 rounded">NF = Nut-Free</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Menu;
