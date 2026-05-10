import React from 'react';
import { Star } from 'lucide-react';
import * as motion from 'motion/react-client';

const testimonials = [
  {
    name: "Arjun Mehta",
    country: "🇺🇸 United States",
    type: "Apparel Brand",
    text: "The consultation helped us understand sourcing, compliance, and export documentation clearly. We avoided major mistakes and launched much faster than anticipated.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Priya Sharma",
    country: "🇬🇧 United Kingdom",
    type: "Handicrafts B2B",
    text: "Exporting seemed like a mountain before we spoke with them. They gave us a precise roadmap, handled our vendor verification, and set us up for our first container shipment perfectly.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "David Chen",
    country: "🇦🇺 Australia",
    type: "Hardware Importer",
    text: "Finding reliable manufacturers in India was our biggest hurdle. The team not only found us the right factory but ensured our quality control systems met Australian standards.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-[32px] md:text-[36px] font-extrabold text-dark-navy tracking-tight mb-6">
            What Businesses Say About Working With Us
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)] border border-[rgba(226,232,240,0.8)] flex flex-col hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-text-gray font-medium leading-relaxed italic mb-8 grow">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto border-t border-gray-50 pt-6">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-dark-navy">{t.name}</p>
                  <p className="text-sm text-text-gray font-medium">{t.type} • {t.country}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
