import React, { useState, useEffect } from 'react';
import { Menu, X, Video } from 'lucide-react';
import Button from './Button';
import { useLocation, useNavigate } from 'react-router-dom';
import { SITE_CONFIG } from '../siteConfig';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = SITE_CONFIG.navLinks;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    // If it's a hash link
    if (href.startsWith('#')) {
      if (location.pathname !== '/') {
        // If not on home page, navigate to home
        navigate('/');
        // Use timeout to allow navigation to complete before scrolling
        setTimeout(() => {
          const element = document.getElementById(href.substring(1));
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        // Already on home page, just scroll
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
        // Regular link (if any)
        navigate(href);
    }
  };

  const scrollToTop = () => {
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToFooter = () => {
    setIsMobileMenuOpen(false);
    const footer = document.getElementById('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    } else if (location.pathname !== '/') {
       navigate('/');
       setTimeout(() => {
         const footer = document.getElementById('footer');
         if (footer) footer.scrollIntoView({ behavior: 'smooth' });
       }, 100);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'pt-4' : 'pt-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`
          mx-auto transition-all duration-300 rounded-full border 
          ${isScrolled 
            ? 'bg-black/80 border-slate-800/50 backdrop-blur-xl py-3 px-6 shadow-2xl shadow-black/50 w-full md:w-fit' 
            : 'bg-transparent border-transparent py-4 px-4 w-full'}
        `}>
          <div className="flex items-center justify-between md:justify-center md:gap-12">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={scrollToTop}>
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center mr-3 shadow-lg shadow-white/20">
                <Video className="text-black w-4 h-4 fill-current" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                {SITE_CONFIG.logoText}
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={location.pathname === '/' ? link.href : '#'}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button size="sm" variant={isScrolled ? "primary" : "outline"} onClick={scrollToFooter}>
                Book Call
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800/50 focus:outline-none transition-colors"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`
        fixed inset-0 z-40 bg-black/95 backdrop-blur-3xl transition-opacity duration-300 md:hidden flex flex-col justify-center items-center space-y-8
        ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
      `}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-2xl font-display font-bold text-slate-300 hover:text-white transition-colors"
            onClick={(e) => handleLinkClick(e, link.href)}
          >
            {link.name}
          </a>
        ))}
        <div className="pt-8">
          <Button size="lg" variant="glow" onClick={scrollToFooter}>
            Start Project
          </Button>
        </div>
        
        <button 
          className="absolute top-8 right-8 p-2 text-slate-400"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X className="w-8 h-8" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;