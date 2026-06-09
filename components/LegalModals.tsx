import React from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../siteConfig';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-neutral-900 border border-white/10 rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h3 className="text-xl font-display font-bold text-white">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto text-slate-300 text-sm leading-relaxed space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export const PrivacyContent = () => {
  const { privacyPolicy } = SITE_CONFIG.legal;
  return (
    <>
      <p><strong>Last Updated: {privacyPolicy.lastUpdated}</strong></p>
      <p className="mt-4">{privacyPolicy.intro}</p>
      {privacyPolicy.sections.map((section, index) => (
        <React.Fragment key={index}>
          <h4 className="text-white font-bold mt-4">{section.title}</h4>
          <p>{section.content}</p>
        </React.Fragment>
      ))}
    </>
  );
};

export const TermsContent = () => {
  const { termsOfService } = SITE_CONFIG.legal;
  return (
    <>
      <p><strong>Last Updated: {termsOfService.lastUpdated}</strong></p>
      <p className="mt-4">{termsOfService.intro}</p>
      {termsOfService.sections.map((section, index) => (
        <React.Fragment key={index}>
          <h4 className="text-white font-bold mt-4">{section.title}</h4>
          <p>{section.content}</p>
        </React.Fragment>
      ))}
    </>
  );
};