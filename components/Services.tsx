import React from 'react';
import SectionTitle from './SectionTitle';
import { SITE_CONFIG } from '../siteConfig';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Service } from '../types';

const ServiceCard: React.FC<{ service: Service; className?: string }> = ({ service, className = "" }) => (
  <div 
    className={`
      group flex flex-col h-full bg-neutral-900/50 backdrop-blur-md rounded-3xl p-8 border border-white/5 
      hover:border-primary-500/50 hover:bg-neutral-900/80 transition-all duration-500 relative overflow-hidden ${className}
    `}
  >
    {/* Hover Glow */}
    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-primary-600/20 blur-[50px] rounded-full group-hover:bg-primary-600/30 transition-all duration-500"></div>
    
    <div className="flex justify-between items-start mb-8 relative z-10">
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500">
        <service.icon className="w-6 h-6 text-slate-300 group-hover:text-white" />
      </div>
      <ArrowUpRight className="w-6 h-6 text-slate-600 group-hover:text-primary-400 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
    </div>
    
    <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-primary-200 transition-colors">{service.title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed mb-6 border-b border-white/5 pb-6">{service.description}</p>
    
    <div className="mt-auto flex flex-wrap gap-2">
      {service.features.slice(0, 3).map((feature, idx) => (
        <span key={idx} className="text-xs font-medium text-slate-500 bg-white/5 px-3 py-1 rounded-full border border-white/5">
          {feature}
        </span>
      ))}
    </div>
  </div>
);

const Services: React.FC = () => {
  const services = SITE_CONFIG.services;

  return (
    <section id="services" className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle 
          title="Our Expertise" 
          subtitle="Everything You Need To Win" 
        />
        
        {/* Responsive Layout: Flex Col on Mobile, Grid on Desktop */}
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-3 lg:auto-rows-fr">
          
          {/* First 3 items: Vertical Stack on Mobile */}
          {services.slice(0, 3).map((service) => (
            <div key={service.id} className="w-full">
               <ServiceCard service={service} />
            </div>
          ))}

          {/* Mobile Visual Cue for Scrolling */}
          <div className="lg:hidden flex items-center gap-2 text-primary-400 text-sm font-medium mt-4 px-1 animate-pulse">
            <span>Swipe for more</span>
            <ArrowRight className="w-4 h-4" />
          </div>

          {/* Last 3 items: Horizontal Scroll on Mobile, Grid on Desktop */}
          <div className="flex gap-4 overflow-x-auto pb-8 -mx-4 px-4 snap-x lg:contents lg:pb-0 lg:m-0 lg:p-0 scrollbar-hide [mask-image:linear-gradient(to_right,black_85%,transparent_100%)] lg:[mask-image:none]">
            {services.slice(3, 6).map((service) => (
              <div key={service.id} className="min-w-[75vw] sm:min-w-[350px] lg:min-w-0 lg:w-auto snap-center h-full flex-shrink-0">
                 <ServiceCard service={service} />
              </div>
            ))}
          </div>

        </div>
      </div>
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default Services;