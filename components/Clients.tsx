import React from 'react';
import { SITE_CONFIG } from '../siteConfig';
import { ExternalLink } from 'lucide-react';

const Clients: React.FC = () => {
  const creators = SITE_CONFIG.creators;
  const stats = SITE_CONFIG.stats;

  // Duplicate creators for infinite scroll illusion
  const doubledCreators = [...creators, ...creators];

  return (
    <section className="py-24 bg-black overflow-hidden relative border-b border-white/5">
      
      {/* Title */}
      <div className="text-center mb-16 relative z-10 px-4">
        <h2 className="text-sm font-bold tracking-[0.2em] text-primary-500 uppercase mb-2">Trusted By The Best</h2>
        <p className="text-slate-400">Join the elite creators dominating their niche</p>
      </div>
      
      {/* Infinite Marquee */}
      <div className="relative w-full">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

        <div className="flex animate-scroll hover:[animation-play-state:paused] w-max gap-8 px-8">
          {doubledCreators.map((creator, index) => (
            <a 
              href={creator.url}
              target="_blank"
              rel="noopener noreferrer"
              key={`${creator.id}-${index}`} 
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary-500/50 transition-all duration-300 w-[280px] md:w-[320px] flex-shrink-0 group backdrop-blur-sm cursor-pointer"
            >
              <div className="relative">
                <img 
                  src={creator.imageUrl} 
                  alt={creator.name} 
                  className="w-14 h-14 rounded-full border border-white/10 group-hover:border-primary-500 transition-colors object-cover"
                />
                <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                   <ExternalLink className="w-3 h-3 text-primary-400" />
                </div>
              </div>
              
              <div>
                <h3 className="text-white font-bold text-lg leading-tight group-hover:text-primary-300 transition-colors">{creator.name}</h3>
                <span className="text-primary-400 text-sm font-medium">{creator.followers}</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10">
          {stats.map((stat, index) => (
            <div key={index} className="bg-black p-10 flex flex-col items-center text-center group hover:bg-white/5 transition-colors">
              <stat.icon className="w-8 h-8 text-primary-500 mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{stat.value}</div>
              <div className="text-slate-500 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;