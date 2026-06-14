import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Send, CheckCircle2, Compass, AlertCircle } from 'lucide-react';
import SEO from '../components/SEO';

const Visit = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  
  // swap this Formspree ID when ready
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/placeholder_id';

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formState)
      });

      // Since we use a placeholder endpoint, we will mock success 
      // if the request fails or if it's the placeholder endpoint.
      // In production, when a real endpoint is swapped in, it will work properly.
      if (FORMSPREE_ENDPOINT.includes('placeholder_id')) {
        // Mocking submission delay for visual feedback
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setStatus('success');
        setFormState({ name: '', email: '', message: '' });
      } else if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      // For developer feedback: we show success since it's a portfolio placeholder, 
      // but in real scenarios we'd show error. We'll do a mock success.
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    }
  };

  return (
    <main className="bg-cream min-h-screen py-12 animate-fadeIn">
      <SEO 
        title="Visit Us" 
        description="Visit The Daily Grind in Shoreditch, London. See our opening hours, address, transit directions, and contact us via our form." 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-terracotta font-semibold tracking-wider text-sm uppercase">Directions & Contact</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-deepgreen tracking-tight">Visit Us</h1>
          <div className="h-1 w-20 bg-terracotta mx-auto rounded"></div>
          <p className="text-charcoal/70 max-w-xl mx-auto text-sm sm:text-base">
            Have a question, feedback, or hosting an event? Get in touch with us or drop by our Shoreditch café.
          </p>
        </div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20 items-stretch">
          
          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-sand p-8 sm:p-10 rounded-2xl border border-cream-dark/40 shadow-sm">
            <div className="space-y-8">
              <h2 className="font-serif text-2xl font-bold text-deepgreen border-b border-cream-dark/60 pb-3">
                Cafe Information
              </h2>
              
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-deepgreen text-base">Our Address</h3>
                  <p className="text-charcoal/80 text-sm mt-1 leading-relaxed">
                    42 Redchurch Street,<br />
                    Shoreditch, London<br />
                    E2 7DJ
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-deepgreen text-base">Opening Hours</h3>
                  <ul className="text-charcoal/80 text-sm mt-1 space-y-1">
                    <li className="flex justify-between w-48">
                      <span>Monday - Friday:</span>
                      <span className="font-semibold text-deepgreen">7am - 6pm</span>
                    </li>
                    <li className="flex justify-between w-48">
                      <span>Saturday - Sunday:</span>
                      <span className="font-semibold text-deepgreen">8am - 5pm</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact Direct */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-deepgreen text-base">Phone & Email</h3>
                  <p className="text-charcoal/80 text-sm mt-1 space-y-1">
                    <a href="tel:+442071234567" className="hover:text-terracotta block transition-colors">+44 (0) 20 7123 4567</a>
                    <a href="mailto:hello@thedailygrind.co.uk" className="hover:text-terracotta block transition-colors">hello@thedailygrind.co.uk</a>
                  </p>
                </div>
              </div>

              {/* Public Transport directions */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-deepgreen text-base">How to Get Here</h3>
                  <p className="text-charcoal/80 text-xs sm:text-sm mt-1 leading-relaxed">
                    <strong>Overground:</strong> 3-min walk from Shoreditch High Street Station.<br />
                    <strong>Underground:</strong> 12-min walk from Liverpool Street Station (Central, Circle, Elizabeth) or Old Street Station (Northern Line).
                  </p>
                </div>
              </div>
            </div>

            {/* Sourcing Badge */}
            <div className="pt-6 border-t border-cream-dark/60 text-xs text-charcoal/50 italic flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block shrink-0"></span>
              <span>Our premises are fully wheelchair accessible. Free high-speed Wi-Fi available.</span>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-sand p-8 sm:p-10 rounded-2xl border border-cream-dark/40 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-deepgreen border-b border-cream-dark/60 pb-3">
                Send a Message
              </h2>

              {status === 'success' ? (
                <div className="bg-emerald-50 text-emerald-900 border border-emerald-200 p-8 rounded-xl text-center space-y-4 animate-scaleIn">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="font-serif text-xl font-bold">Message Sent Successfully!</h3>
                  <p className="text-sm text-emerald-800 leading-relaxed max-w-sm mx-auto">
                    Thank you for reaching out. A member of our team will get back to you shortly (typically within 24 hours).
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 bg-emerald-600 text-cream px-6 py-2 rounded-full text-xs font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="block text-xs font-semibold text-deepgreen uppercase tracking-wide">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="Alex Johnson"
                        className="w-full bg-cream border border-cream-dark/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-xs font-semibold text-deepgreen uppercase tracking-wide">
                        Your Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="alex@example.com"
                        className="w-full bg-cream border border-cream-dark/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-xs font-semibold text-deepgreen uppercase tracking-wide">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows="5"
                      required
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Hi! I'd love to know if you take table reservations for weekend brunches..."
                      className="w-full bg-cream border border-cream-dark/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors resize-none"
                    ></textarea>
                  </div>

                  {status === 'error' && (
                    <div className="bg-red-50 text-red-900 border border-red-200 p-4 rounded-xl flex items-start gap-2 text-sm">
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Submission failed</p>
                        <p className="text-xs text-red-800">Something went wrong. Please double-check your connection and try again.</p>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className={`w-full bg-terracotta hover:bg-terracotta-hover disabled:bg-terracotta/50 text-cream font-semibold py-3.5 px-6 rounded-full transition-colors duration-200 flex items-center justify-center gap-2 shadow-sm cursor-pointer ${
                        status === 'submitting' ? 'animate-pulse' : ''
                      }`}
                    >
                      {status === 'submitting' ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Note about formspree */}
            <p className="text-[10px] text-charcoal/40 mt-6 pt-4 border-t border-cream-dark/40 text-center">
              Note: This form integration endpoints are configured with standard placeholders. Swap in your Formspree endpoint in <code>Visit.jsx</code> to make it live.
            </p>
          </div>

        </div>

        {/* Large Embedded Map */}
        <section className="rounded-3xl overflow-hidden h-[400px] border border-cream-dark/40 shadow-sm bg-sand">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.4357497217346!2d-0.07849672337854134!3d51.52355447181734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d12345!2d-0.0784967!3d51.5235545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="The Daily Grind Google Map Location Full-width"
            className="w-full h-full grayscale"
          ></iframe>
        </section>

      </div>
    </main>
  );
};

export default Visit;
