import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-slate-900/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight animate-fade-in-up">
          Find Your Next <span className="text-amber-400">Luxury Home</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-3xl mx-auto font-light animate-fade-in-up delay-100">
          Premium Real Estate Solutions for Buying, Selling & Investment
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-200">
          <button className="px-8 py-4 bg-amber-500 text-slate-900 font-bold rounded-full hover:bg-amber-400 transition-all duration-300 shadow-lg hover:shadow-amber-500/50 transform hover:-translate-y-1">
            Get Started
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 shadow-lg transform hover:-translate-y-1">
            Explore Properties
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
