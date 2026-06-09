import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle: string;
  alignment?: 'left' | 'center';
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, alignment = 'center' }) => {
  return (
    <div className={`mb-16 ${alignment === 'center' ? 'text-center' : 'text-left'}`}>
      <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-primary-400 text-xs font-bold tracking-[0.2em] uppercase mb-4 backdrop-blur-sm">
        {title}
      </span>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.1]">
        {subtitle}
      </h2>
    </div>
  );
};

export default SectionTitle;