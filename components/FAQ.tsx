import React, { useState } from 'react';
import SectionTitle from './SectionTitle';
import { SITE_CONFIG } from '../siteConfig';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const faqs = SITE_CONFIG.faqs;

  const toggleFAQ = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <section id="faq" className="py-32 bg-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="FAQ" 
          subtitle="Questions?" 
        />
        
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div 
              key={faq.id} 
              className={`rounded-2xl border transition-all duration-300 ${openIndex === faq.id ? 'bg-neutral-900 border-white/10' : 'bg-transparent border-transparent hover:bg-white/5'}`}
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => toggleFAQ(faq.id)}
              >
                <span className={`text-lg font-medium transition-colors ${openIndex === faq.id ? 'text-white' : 'text-slate-400'}`}>
                    {faq.question}
                </span>
                {openIndex === faq.id ? (
                  <Minus className="w-5 h-5 text-primary-400" />
                ) : (
                  <Plus className="w-5 h-5 text-slate-600" />
                )}
              </button>
              
              <div 
                className={`px-6 text-slate-400 transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === faq.id ? 'max-h-48 opacity-100 pb-6' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;