import React from 'react';

const CompanyOverview: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
              Redefining Luxury Real Estate
            </h2>
            <div className="w-20 h-1 bg-amber-500 mb-8"></div>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              At LuxeEstate, we believe that a home is more than just a place to live—it's a sanctuary, a statement, and a legacy. With over two decades of experience in the premium real estate market, we connect discerning clients with the world's most exclusive properties.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our dedicated team of experts provides personalized service, ensuring that every aspect of your buying or selling journey is seamless, confidential, and tailored to your unique lifestyle and investment goals.
            </p>
            <button className="text-amber-600 font-bold text-lg hover:text-amber-700 transition-colors flex items-center gap-2 group">
              Learn More About Us 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="absolute -top-4 -right-4 w-full h-full border-2 border-amber-500 rounded-lg z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Luxury Interior" 
              className="relative z-10 rounded-lg shadow-2xl drop-shadow-2xl w-full h-auto object-cover"
              style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35), 0 10px 25px -5px rgba(0, 0, 0, 0.15)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyOverview;
