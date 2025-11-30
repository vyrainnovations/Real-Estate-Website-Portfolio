import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className={`text-2xl font-serif font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              LUXE<span className="text-amber-600">ESTATE</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#properties" className={`font-medium transition-colors ${isScrolled ? 'text-slate-600 hover:text-amber-600' : 'text-white/90 hover:text-amber-400'}`}>Properties</a>
            <a href="#about" className={`font-medium transition-colors ${isScrolled ? 'text-slate-600 hover:text-amber-600' : 'text-white/90 hover:text-amber-400'}`}>About Us</a>
            <a href="#testimonials" className={`font-medium transition-colors ${isScrolled ? 'text-slate-600 hover:text-amber-600' : 'text-white/90 hover:text-amber-400'}`}>Testimonials</a>
            <a href="#contact" className="px-6 py-2.5 bg-amber-500 text-white font-medium rounded-full hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-amber-600/20">
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none ${isScrolled ? 'text-slate-900 hover:text-amber-600' : 'text-white hover:text-amber-400'}`}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#properties" className="block px-3 py-2 text-slate-600 hover:text-amber-600 font-medium">Properties</a>
            <a href="#about" className="block px-3 py-2 text-slate-600 hover:text-amber-600 font-medium">About Us</a>
            <a href="#testimonials" className="block px-3 py-2 text-slate-600 hover:text-amber-600 font-medium">Testimonials</a>
            <a href="#contact" className="block px-3 py-2 text-amber-600 font-medium">Contact Us</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
