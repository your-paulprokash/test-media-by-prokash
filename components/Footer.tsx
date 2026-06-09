import React, { useState } from 'react';
import { Video, Instagram, Facebook, Mail } from 'lucide-react';
import Button from './Button';
import { Modal, PrivacyContent, TermsContent } from './LegalModals';
import { SITE_CONFIG } from '../siteConfig';

// X Logo SVG Component
const XLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-current ${className}`}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Footer: React.FC = () => {
  const [modalOpen, setModalOpen] = useState<'privacy' | 'terms' | null>(null);
  const services = SITE_CONFIG.services;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <footer id="footer" className="bg-black border-t border-white/5 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main CTA */}
          <div className="flex flex-col items-center text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 max-w-3xl">
              {SITE_CONFIG.footer.ctaHeadline}
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg">
              {SITE_CONFIG.footer.ctaSubheadline}
            </p>
            <a href={SITE_CONFIG.footer.bookingUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="glow" className="px-12">
                {SITE_CONFIG.footer.ctaButton}
                </Button>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20 border-t border-white/5 pt-16">
            <div className="col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center mr-3">
                  <Video className="text-black w-4 h-4 fill-current" />
                </div>
                <span className="font-display font-bold text-xl text-white">
                  {SITE_CONFIG.logoText}
                </span>
              </div>
              <p className="text-slate-500 max-w-sm text-sm leading-relaxed">
                {SITE_CONFIG.footer.companyDescription}
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                {services.map((service) => (
                  <li 
                    key={service.id} 
                    className="hover:text-primary-400 cursor-pointer transition-colors"
                    onClick={() => scrollToSection('services')}
                  >
                    {service.title}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Legal</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="hover:text-primary-400 cursor-pointer transition-colors">
                  <button onClick={() => setModalOpen('privacy')} className="text-left">Privacy Policy</button>
                </li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">
                  <button onClick={() => setModalOpen('terms')} className="text-left">Terms of Service</button>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
            <p className="text-slate-600 text-xs mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <div className="flex space-x-6 items-center">
              <a href={SITE_CONFIG.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                <XLogo className="w-4 h-4" />
              </a>
              <a href={SITE_CONFIG.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={SITE_CONFIG.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={SITE_CONFIG.socials.email} className="text-slate-500 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <Modal 
        isOpen={modalOpen === 'privacy'} 
        onClose={() => setModalOpen(null)} 
        title="Privacy Policy"
      >
        <PrivacyContent />
      </Modal>

      <Modal 
        isOpen={modalOpen === 'terms'} 
        onClose={() => setModalOpen(null)} 
        title="Terms of Service"
      >
        <TermsContent />
      </Modal>
    </>
  );
};

export default Footer;