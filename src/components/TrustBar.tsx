import React from 'react';

export default function TrustBar() {
  const compaines = [
    { name: 'Amazon', logo: 'Amazon' },
    { name: 'Shopify', logo: 'Shopify' },
    { name: 'Zoho', logo: 'Zoho' },
    { name: 'DHL', logo: 'DHL' },
    { name: 'UPS', logo: 'UPS' },
    { name: 'FedEx', logo: 'FedEx' },
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-semibold text-text-gray uppercase tracking-widest mb-8">
          Trusted By Global Businesses Looking To Manufacture & Export From India
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {compaines.map((company, idx) => (
            <div key={idx} className="flex items-center justify-center">
               {/* Using standard text for logos since we don't have SVGs, styled to look like diverse brand logos */}
              <span className={`text-2xl font-extrabold ${company.name === 'DHL' ? 'text-red-600 font-sans italic' : company.name === 'Amazon' ? 'text-gray-800 font-sans tracking-tighter' : company.name === 'Shopify' ? 'text-green-600 font-serif' : company.name === 'FedEx' ? 'text-blue-800 font-sans tracking-tight' : 'text-gray-800'}`}>
                {company.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
