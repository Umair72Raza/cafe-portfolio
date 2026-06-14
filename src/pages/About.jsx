import React from 'react';
import { Heart, Coffee, ShieldCheck, Users } from 'lucide-react';
import SEO from '../components/SEO';

const About = () => {
  const values = [
    {
      icon: Coffee,
      title: 'Locally Roasted Beans',
      description: 'We partner exclusively with a boutique micro-roaster just three blocks away in Shoreditch. Our beans are roasted weekly in small batches to preserve delicate flavor compounds.'
    },
    {
      icon: ShieldCheck,
      title: 'Commitment to Sustainability',
      description: 'From 100% compostable cups and plant-based packaging to offering coffee grounds to local gardeners for compost, we actively minimize our environmental footprint daily.'
    },
    {
      icon: Heart,
      title: 'Community First',
      description: 'We are more than a café. We host open mic nights, display works by local Shoreditch artists, run barista classes, and donate leftovers to community shelters.'
    }
  ];

  const teamMembers = [
    {
      name: 'Alex Rivera',
      role: 'Co-Founder & Head Barista',
      bio: 'Sourcing coffee for over a decade, Alex is obsessed with finding the perfect extraction balance and roasting curves.',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=500&q=80'
    },
    {
      name: 'Sam Thorne',
      role: 'Co-Founder & Pastry Chef',
      bio: 'Classically trained in Paris, Sam brings local Shoreditch flavors to traditional laminations and organic sourdough loaves.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80'
    },
    {
      name: 'Chloe Lin',
      role: 'Store Manager & Event Coordinator',
      bio: 'Chloe makes sure the cafe hums with energy, curating our monthly music nights and community art exhibitions.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80'
    }
  ];

  return (
    <main className="bg-cream min-h-screen">
      <SEO 
        title="Our Story" 
        description="Learn about the founders, sustainability mission, and community focus of The Daily Grind café in Shoreditch, London." 
      />

      {/* Hero Section */}
      <section className="relative py-24 bg-deepgreen text-cream overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-15">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80" 
            alt="Cafe atmosphere texture" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-terracotta font-semibold tracking-wider text-sm uppercase">Behind the Brew</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Our Story</h1>
          <div className="h-1 w-20 bg-terracotta mx-auto rounded"></div>
          <p className="text-cream-dark max-w-2xl mx-auto text-sm sm:text-lg font-light leading-relaxed">
            How a tiny passion project between two friends grew into Shoreditch's favorite neighborhood gathering spot.
          </p>
        </div>
      </section>

      {/* Founding Journey */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center font-sans">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-3xl font-bold text-deepgreen tracking-tight">
                Started by two coffee enthusiasts in a small Shoreditch garage.
              </h2>
              <p className="text-charcoal/80 leading-relaxed text-base sm:text-lg">
                In the spring of 2024, Alex and Sam found themselves complaining about how hard it was to get a straightforward, ethically sourced cup of coffee that felt welcoming rather than intimidating. 
              </p>
              <p className="text-charcoal/80 leading-relaxed">
                Alex, having worked as a barista across London, and Sam, a passionate baker running a weekend pop-up, decided to join forces. Armed with a vintage espresso machine, a few bags of direct-trade beans, and a rented garage space, they opened the very first iteration of The Daily Grind.
              </p>
              <p className="text-charcoal/80 leading-relaxed">
                Word quickly spread. It wasn't just the rich, velvety flat whites or the golden, flaky croissants that drew people in—it was the feeling of home. A place where the baristas knew your name, your order, and had time to chat. In 2026, we moved to our current home on Redchurch Street, built with that exact same community spirit.
              </p>
            </div>
            
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80" 
                alt="Roasting coffee beans" 
                className="w-full h-48 object-cover rounded-xl shadow-sm border border-cream-dark/30"
                loading="lazy"
              />
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=400&q=80" 
                alt="Pouring microfoam latte art" 
                className="w-full h-48 object-cover rounded-xl shadow-sm border border-cream-dark/30 mt-8"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-sand border-y border-cream-dark/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-terracotta font-semibold tracking-wider text-sm uppercase">What Guides Us</span>
            <h2 className="font-serif text-3xl font-bold text-deepgreen tracking-tight">Our Core Philosophies</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, index) => {
              const Icon = v.icon;
              return (
                <div 
                  key={index}
                  className="bg-cream p-8 rounded-2xl border border-cream-dark/30 flex flex-col items-center text-center space-y-4 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-deepgreen">{v.title}</h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet The Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-terracotta font-semibold tracking-wider text-sm uppercase">The Team</span>
            <h2 className="font-serif text-3xl font-bold text-deepgreen tracking-tight">People Behind the counter</h2>
            <p className="text-charcoal/70 max-w-lg mx-auto">
              We are a close-knit group of coffee lovers, baking enthusiasts, and community builders. Come say hello!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-sand rounded-2xl overflow-hidden border border-cream-dark/30 shadow-sm flex flex-col group"
              >
                <div className="h-72 overflow-hidden relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-deepgreen">{member.name}</h3>
                    <span className="text-terracotta text-xs font-semibold uppercase tracking-wider block mt-1">
                      {member.role}
                    </span>
                    <p className="text-charcoal/70 text-sm leading-relaxed mt-3">{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
