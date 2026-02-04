export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 md:pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234a3a2e' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          {/* Decorative Line */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500"></div>
            <span className="text-gold-600 font-medium tracking-widest text-sm uppercase">Est. Tampa, FL</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-semibold text-tobacco-950 leading-tight mb-6">
            Handpicked.
            <br />
            <span className="text-gold-600">Quality-Driven.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-tobacco-700 max-w-xl mb-10 leading-relaxed">
            A boutique auto dealership rooted in Tampa's rich Ybor City heritage. 
            We curate exceptional pre-owned vehicles for discerning buyers who appreciate 
            quality over quantity.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#inventory" className="btn-primary text-center">
              View Inventory
            </a>
            <a href="#sell" className="btn-secondary text-center">
              Sell Your Car
            </a>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 pt-8 border-t border-tobacco-200">
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-2xl md:text-3xl font-serif font-bold text-tobacco-900">15+</div>
                <div className="text-sm text-tobacco-600">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-serif font-bold text-tobacco-900">500+</div>
                <div className="text-sm text-tobacco-600">Happy Customers</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-serif font-bold text-tobacco-900">100%</div>
                <div className="text-sm text-tobacco-600">Quality Inspected</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Corner Element */}
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-10 hidden lg:block">
        <svg viewBox="0 0 100 100" className="w-full h-full text-tobacco-800">
          <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
    </section>
  );
}
