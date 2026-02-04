export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px bg-gold-500"></div>
              <span className="text-gold-600 font-medium tracking-widest text-sm uppercase">Our Story</span>
            </div>
            <h2 className="section-title">Rooted in Tampa.<br/>Driven by Quality.</h2>
            <div className="space-y-4 text-tobacco-700 leading-relaxed">
              <p>
                Cigar City Cars was born from a simple idea: the car-buying experience should feel 
                personal, not transactional. Named after Tampa&apos;s historic Ybor City—once the 
                cigar capital of the world—we bring that same artisan approach to pre-owned vehicles.
              </p>
              <p>
                We&apos;re not a volume dealer. We keep a small, carefully curated inventory because 
                every car we sell represents our reputation. Each vehicle undergoes a comprehensive 
                inspection, and we provide full transparency on history and condition.
              </p>
              <p>
                When you buy from Cigar City Cars, you&apos;re not just another sale—you&apos;re joining 
                a community of buyers who value quality, honesty, and a handshake that means something.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-tobacco-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-tobacco-900">Quality First</h4>
                  <p className="text-sm text-tobacco-600">Every vehicle inspected and vetted</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-tobacco-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-tobacco-900">Personal Service</h4>
                  <p className="text-sm text-tobacco-600">You&apos;re a person, not a number</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-tobacco-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-tobacco-900">Fair Pricing</h4>
                  <p className="text-sm text-tobacco-600">No games, no hidden fees</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-tobacco-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-tobacco-900">Full Transparency</h4>
                  <p className="text-sm text-tobacco-600">Complete history on every car</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="aspect-[4/5] bg-tobacco-200 rounded-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-tobacco-800 to-tobacco-950 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 border-2 border-gold-500 rounded-full flex items-center justify-center">
                    <span className="text-gold-400 font-serif font-bold text-3xl">CC</span>
                  </div>
                  <blockquote className="text-cream-200 font-serif text-xl italic mb-4">
                    &ldquo;Quality is remembered long after the price is forgotten.&rdquo;
                  </blockquote>
                  <cite className="text-gold-400 text-sm not-italic">— Gucci Family Motto</cite>
                </div>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-gold-400 rounded-sm -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
