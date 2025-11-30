import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Luxury Home Buyer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
      quote: "The team at LuxeEstate made finding our dream home an absolute pleasure. Their attention to detail and understanding of our needs was unparalleled.",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Property Investor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
      quote: "I've worked with many agencies over the years, but none compare to the professionalism and market insight provided by LuxeEstate.",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
            Client Testimonials
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Hear what our distinguished clients have to say about their experience with LuxeEstate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-slate-50 p-12 rounded-xl transition-all duration-300 relative flex flex-col justify-between min-h-[300px] hover:scale-102"
              style={{ boxShadow: '0 0 20px rgba(0, 0, 0, 0.15)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 35px rgba(0, 0, 0, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.15)';
              }}
            >
              <div className="absolute top-8 left-8 text-amber-200 font-serif text-8xl leading-none opacity-80 select-none">
                &ldquo;
              </div>
              
              <div className="relative z-10 mt-8 mb-8">
                <p className="text-slate-600 text-lg italic leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </div>

              <div className="relative z-10 border-t border-slate-300 pt-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{testimonial.name}</h4>
                  <p className="text-amber-600 text-sm font-medium uppercase tracking-wide">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
