import React from 'react';

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  image: string;
  beds: number;
  baths: number;
  sqft: number;
}

const properties: Property[] = [
  {
    id: 1,
    title: "The Penthouse at Azure",
    location: "Beverly Hills, CA",
    price: "$12,500,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    beds: 4,
    baths: 5,
    sqft: 4200,
  },
  {
    id: 2,
    title: "Modern Coastal Villa",
    location: "Malibu, CA",
    price: "$8,900,000",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    beds: 5,
    baths: 6,
    sqft: 5500,
  },
  {
    id: 3,
    title: "Historic Brownstone",
    location: "Upper East Side, NY",
    price: "$6,750,000",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    beds: 3,
    baths: 3.5,
    sqft: 2800,
  },
];

const Properties: React.FC = () => {
  return (
    <section id="properties" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
            Featured Properties
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore our curated selection of the most prestigious properties currently available on the market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {properties.map((property) => (
            <div key={property.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
              <div className="relative overflow-hidden h-64">
                <img 
                  src={property.image} 
                  alt={property.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 text-sm font-bold rounded">
                  {property.price}
                </div>
              </div>
              <div className="p-6">
                <div className="mb-2">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{property.title}</h3>
                </div>
                <p className="text-slate-500 mb-4 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {property.location}
                </p>
                <div className="flex justify-between text-slate-500 text-sm border-t border-slate-100 pt-4 mb-6">
                  <span className="flex items-center">
                    <span className="font-bold text-slate-900 mr-1">{property.beds}</span> Beds
                  </span>
                  <span className="flex items-center">
                    <span className="font-bold text-slate-900 mr-1">{property.baths}</span> Baths
                  </span>
                  <span className="flex items-center">
                    <span className="font-bold text-slate-900 mr-1">{property.sqft.toLocaleString()}</span> Sq Ft
                  </span>
                </div>
                <button className="w-full py-3 border border-slate-900 text-slate-900 font-bold rounded hover:bg-slate-900 hover:text-white transition-colors duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-slate-900 text-white font-bold rounded hover:bg-amber-600 transition-colors duration-300 shadow-lg">
            View All Properties
          </button>
        </div>
      </div>
    </section>
  );
};

export default Properties;
