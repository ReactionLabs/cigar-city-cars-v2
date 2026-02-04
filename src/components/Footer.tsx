export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-tobacco-950 text-cream-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-tobacco-800 border border-gold-500/30 rounded-full flex items-center justify-center">
                <span className="text-gold-400 font-serif font-bold text-lg">CC</span>
              </div>
              <span className="font-serif text-xl font-semibold text-cream-100">
                Cigar City <span className="text-gold-400">Cars</span>
              </span>
            </div>
            <p className="text-cream-400 text-sm leading-relaxed max-w-sm">
              A boutique auto dealership in Tampa, FL. Quality pre-owned vehicles 
              with a personal touch, rooted in Ybor City tradition.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-cream-100 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#inventory" className="hover:text-gold-400 transition-colors">Inventory</a></li>
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#sell" className="hover:text-gold-400 transition-colors">Sell Your Car</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-semibold text-cream-100 mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+18135551234" className="hover:text-gold-400 transition-colors">
                  (813) 555-1234
                </a>
              </li>
              <li>
                <a href="mailto:sales@cigarcitycars.com" className="hover:text-gold-400 transition-colors">
                  sales@cigarcitycars.com
                </a>
              </li>
              <li className="text-cream-400">
                1901 N 13th Street<br />
                Ybor City, Tampa, FL 33605
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-tobacco-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-cream-500">
            © {currentYear} Cigar City Cars. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-cream-500 hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-cream-500 hover:text-gold-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
