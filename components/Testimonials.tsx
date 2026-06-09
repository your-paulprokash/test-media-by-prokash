import React from 'react';
import SectionTitle from './SectionTitle';
import { SITE_CONFIG } from '../siteConfig';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = SITE_CONFIG.testimonials;
  // Duplicate for infinite scroll
  const doubledTestimonials = [...testimonials, ...testimonials, ...testimonials]; // Triple it for smooth loop if list is short

  return (
    <section id="testimonials" className="py-32 bg-neutral-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-16">
        <SectionTitle 
          title="Testimonials" 
          subtitle="Don't Just Take Our Word" 
        />
      </div>
      
      {/* Infinite Scroll Container */}
      <div className="relative w-full">
         <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none"></div>
         <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-neutral-950 to-transparent z-10 pointer-events-none"></div>

        <div className="flex animate-scroll hover:[animation-play-state:paused] w-max gap-8 px-4">
          {doubledTestimonials.map((testimonial, index) => (
            <div 
              key={`${testimonial.id}-${index}`} 
              className="relative p-8 bg-black rounded-3xl border border-white/5 hover:border-primary-500/30 transition-colors group w-[350px] md:w-[450px] flex-shrink-0 flex flex-col"
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-neutral-800 group-hover:text-primary-900/50 transition-colors" />
              
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.avatarUrl} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full border border-white/10 mr-4 object-cover"
                />
                <div>
                  <h4 className="text-white font-bold leading-tight">{testimonial.name}</h4>
                  <span className="text-primary-500 text-xs font-bold uppercase tracking-wider">{testimonial.role}</span>
                </div>
              </div>

              <p className="text-slate-400 leading-relaxed flex-grow italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;