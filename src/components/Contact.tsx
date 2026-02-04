export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-px bg-gold-500"></div>
            <span className="text-gold-600 font-medium tracking-widest text-sm uppercase">Get in Touch</span>
            <div className="w-12 h-px bg-gold-500"></div>
          </div>
          <h2 className="section-title">Contact Us</h2>
          <p className="text-tobacco-600 max-w-2xl mx-auto">
            Have questions? Want to schedule a test drive? We&apos;re here to help. 
            Reach out however is most convenient for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Phone */}
          <div className="bg-cream-50 border border-tobacco-200 rounded-sm p-6 text-center hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-tobacco-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="font-serif text-lg font-semibold text-tobacco-900 mb-2">Call Us</h3>
            <p className="text-tobacco-600 text-sm mb-4">Mon–Sat: 9am–6pm</p>
            <a href="tel:+18135551234" className="text-xl font-semibold text-tobacco-900 hover:text-gold-600 transition-colors">
              (813) 555-1234
            </a>
          </div>

          {/* Text */}
          <div className="bg-cream-50 border border-tobacco-200 rounded-sm p-6 text-center hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-tobacco-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="font-serif text-lg font-semibold text-tobacco-900 mb-2">Text Us</h3>
            <p className="text-tobacco-600 text-sm mb-4">Quick responses, your pace</p>
            <a href="sms:+18135551234" className="text-xl font-semibold text-tobacco-900 hover:text-gold-600 transition-colors">
              (813) 555-1234
            </a>
          </div>

          {/* Email */}
          <div className="bg-cream-50 border border-tobacco-200 rounded-sm p-6 text-center hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-tobacco-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-serif text-lg font-semibold text-tobacco-900 mb-2">Email Us</h3>
            <p className="text-tobacco-600 text-sm mb-4">For detailed inquiries</p>
            <a href="mailto:sales@cigarcitycars.com" className="text-lg font-semibold text-tobacco-900 hover:text-gold-600 transition-colors break-all">
              sales@cigarcitycars.com
            </a>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12">
          <div className="bg-tobacco-200 rounded-sm overflow-hidden aspect-[3/1] relative">
            <div className="absolute inset-0 flex items-center justify-center bg-tobacco-100">
              <div className="text-center">
                <svg className="w-12 h-12 text-tobacco-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-tobacco-600 font-medium">1901 N 13th Street</p>
                <p className="text-tobacco-500">Ybor City, Tampa, FL 33605</p>
                <a 
                  href="https://maps.google.com/?q=1901+N+13th+Street+Tampa+FL+33605" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-gold-600 hover:text-gold-700 font-semibold text-sm"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
