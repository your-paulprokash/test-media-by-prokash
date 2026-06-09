import React from 'react';
import SectionTitle from './SectionTitle';
import { SITE_CONFIG } from '../siteConfig';

const Growth: React.FC = () => {
  const growthFactors = SITE_CONFIG.growthFactors;

  return (
    <section id="method" className="py-32 relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle 
          title="The Science" 
          subtitle="Algorithm Mastery" 
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {growthFactors.map((factor, index) => (
            <div 
              key={factor.id} 
              className="p-8 rounded-3xl bg-neutral-900/20 border border-white/5 hover:bg-neutral-900/40 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-primary-400">
                <factor.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4">
                {factor.title}
              </h3>
              
              <p className="text-slate-400 leading-relaxed text-sm">
                {factor.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Growth;