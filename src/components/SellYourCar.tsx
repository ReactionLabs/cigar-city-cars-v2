'use client';

import { useState, FormEvent } from 'react';

export default function SellYourCar() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    year: '',
    make: '',
    model: '',
    mileage: '',
    condition: 'excellent',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production, this would submit to an API
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="sell" className="py-20 md:py-28 bg-tobacco-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Content */}
          <div className="text-cream-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px bg-gold-500"></div>
              <span className="text-gold-400 font-medium tracking-widest text-sm uppercase">Sell to Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-4">
              Ready to Sell?<br/>
              <span className="text-gold-400">We&apos;re Buying.</span>
            </h2>
            <p className="text-cream-300 mb-8 leading-relaxed">
              Skip the hassle of private sales and lowball dealer offers. We pay competitive 
              prices for quality pre-owned vehicles and make the process painless.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gold-500/20 rounded-full flex items-center justify-center">
                  <span className="text-gold-400 font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-cream-100">Submit Your Info</h4>
                  <p className="text-sm text-cream-400">Tell us about your vehicle</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gold-500/20 rounded-full flex items-center justify-center">
                  <span className="text-gold-400 font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-cream-100">Get an Offer</h4>
                  <p className="text-sm text-cream-400">We&apos;ll reach out with a fair quote</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gold-500/20 rounded-full flex items-center justify-center">
                  <span className="text-gold-400 font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-cream-100">Get Paid</h4>
                  <p className="text-sm text-cream-400">Fast, secure payment same day</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-cream-100 rounded-sm p-6 md:p-8">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-tobacco-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-tobacco-900 mb-2">Thank You!</h3>
                <p className="text-tobacco-600">
                  We&apos;ve received your information and will be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-xl font-semibold text-tobacco-900 mb-4">Vehicle Information</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-tobacco-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-tobacco-300 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-cream-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-tobacco-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-tobacco-300 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-cream-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-tobacco-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-tobacco-300 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-cream-50"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-tobacco-700 mb-1">Year *</label>
                    <input
                      type="text"
                      name="year"
                      required
                      placeholder="2021"
                      value={formData.year}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-tobacco-300 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-cream-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-tobacco-700 mb-1">Make *</label>
                    <input
                      type="text"
                      name="make"
                      required
                      placeholder="BMW"
                      value={formData.make}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-tobacco-300 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-cream-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-tobacco-700 mb-1">Model *</label>
                    <input
                      type="text"
                      name="model"
                      required
                      placeholder="X5"
                      value={formData.model}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-tobacco-300 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-cream-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-tobacco-700 mb-1">Mileage</label>
                    <input
                      type="text"
                      name="mileage"
                      placeholder="45,000"
                      value={formData.mileage}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-tobacco-300 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-cream-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-tobacco-700 mb-1">Condition</label>
                    <select
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-tobacco-300 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-cream-50"
                    >
                      <option value="excellent">Excellent</option>
                      <option value="good">Good</option>
                      <option value="fair">Fair</option>
                      <option value="poor">Needs Work</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-tobacco-700 mb-1">Additional Notes</label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Any details about the vehicle..."
                    className="w-full px-4 py-2 border border-tobacco-300 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-cream-50 resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  Get My Offer
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
