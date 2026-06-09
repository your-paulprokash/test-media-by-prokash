import React, { useState, useEffect } from 'react';
import { Play, ArrowRight, Star } from 'lucide-react';
import Button from './Button';
import { SITE_CONFIG } from '../siteConfig';

const Hero: React.FC = () => {
  const scrollToFooter = () => {
    document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-black pt-20">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[80vw] h-[60vh] bg-primary-900/20 rounded-[100%] blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[128px]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        
        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* Top Badge */}
        <div className="mb-8 animate-fade-in opacity-0 [animation-delay:200ms] [animation-fill-mode:forwards]">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <div className="flex -space-x-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-5 h-5 rounded-full bg-gradient-to-br from-primary-400 to-indigo-500 border border-black"></div>
              ))}
            </div>
            <span className="text-xs font-medium text-slate-300 pl-1">{SITE_CONFIG.hero.badge}</span>
          </div>
        </div>
        
        {/* Main Headline */}
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-display font-bold text-white tracking-tight leading-[1] md:leading-[0.9] mb-8 animate-fade-in opacity-0 [animation-delay:400ms] [animation-fill-mode:forwards]">
          {SITE_CONFIG.hero.headlineLine1}<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-white to-primary-400 bg-300% animate-shine">
            {SITE_CONFIG.hero.headlineHighlight}
          </span>
        </h1>

        {/* Subtext */}
        <p className="max-w-2xl text-lg md:text-xl text-slate-400 mb-12 leading-relaxed animate-fade-in opacity-0 [animation-delay:600ms] [animation-fill-mode:forwards]">
          {SITE_CONFIG.hero.description}
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in opacity-0 [animation-delay:800ms] [animation-fill-mode:forwards]">
          <Button size="lg" variant="primary" onClick={scrollToFooter}>
            {SITE_CONFIG.hero.primaryCta}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          
          <Button variant="outline" size="lg" className="backdrop-blur-sm border-white/10 hover:bg-white/5" onClick={scrollToProjects}>
            <Play className="w-4 h-4 mr-2 fill-current" />
            {SITE_CONFIG.hero.secondaryCta}
          </Button>
        </div>

      </div>

      <style>{`
        @keyframes shine {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-shine {
          animation: shine 8s ease infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: translateX(-50%) scale(1); }
          50% { opacity: 0.3; transform: translateX(-50%) scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;