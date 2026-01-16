'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Search, Menu, X, User, Facebook, Instagram, Phone, Mail, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Logo } from './ui/Logo';

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCorporateOpen, setIsCorporateOpen] = useState(false); 
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  // Auto-expand corporate menu on mobile if active sub-page
  useEffect(() => {
    if (isMobileMenuOpen && ['/hakkimizda', '/sss', '/kargo-teslimat', '/iade-degisim'].includes(pathname)) {
      setIsCorporateOpen(true);
    }
  }, [isMobileMenuOpen, pathname]);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
    setIsCorporateOpen(false);
    window.scrollTo(0, 0);
  };

  const isHome = pathname === '/';
  const headerBgClass = isHome 
    ? (isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-6')
    : 'bg-brand-red shadow-lg py-3'; 
  
  const textClass = isHome && !isScrolled ? 'text-white' : (isHome ? 'text-gray-800' : 'text-white');
  const hoverClass = isHome && !isScrolled ? 'hover:text-brand-gold' : (isHome ? 'hover:text-brand-red' : 'hover:text-brand-gold');
  const iconClass = isHome && !isScrolled ? 'text-white' : (isHome ? 'text-brand-red' : 'text-white');

  const corporateLinks = [
    { name: 'Hakkımızda', route: '/hakkimizda' },
    { name: 'Sıkça Sorulan Sorular', route: '/sss' },
    { name: 'Kargo ve Teslimat', route: '/kargo-teslimat' },
    { name: 'İade ve Değişim', route: '/iade-degisim' }
  ];

  return (
    <>
      <header 
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${headerBgClass}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className={`p-2 rounded-md ${iconClass} hover:bg-white/10 transition-colors`}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center md:justify-start">
               <Link href="/" onClick={handleNavClick} className="cursor-pointer">
                 <Logo 
                   variant={isHome && isScrolled ? 'dark' : 'light'} 
                   className={`transition-transform duration-300 ${isScrolled || !isHome ? 'scale-75' : 'scale-90'}`} 
                 />
               </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 items-center">
              <Link 
                href="/"
                className={`font-serif font-medium text-lg relative group transition-colors duration-300 ${textClass} ${hoverClass}`}
              >
                Ana Sayfa
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                      isHome && isScrolled ? 'bg-brand-red' : 'bg-brand-gold'
                  }`}></span>
              </Link>
              
              <Link 
                href="/urunler"
                className={`font-serif font-medium text-lg relative group transition-colors duration-300 ${pathname === '/urunler' ? 'text-brand-gold' : textClass} ${hoverClass}`}
              >
                Ürünlerimiz
                <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 group-hover:w-full ${pathname === '/urunler' ? 'w-full bg-brand-gold' : 'w-0 ' + (isHome && isScrolled ? 'bg-brand-red' : 'bg-brand-gold')}`}></span>
              </Link>

              {/* Corporate Dropdown */}
              <div className="relative group">
                <button 
                  className={`flex items-center gap-1 font-serif font-medium text-lg relative transition-colors duration-300 ${['/hakkimizda', '/sss', '/kargo-teslimat', '/iade-degisim'].includes(pathname) ? 'text-brand-gold' : textClass} ${hoverClass}`}
                >
                  Kurumsal
                  <ChevronDown className="w-4 h-4 mt-0.5 group-hover:rotate-180 transition-transform duration-300" />
                  <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 group-hover:w-full ${['/hakkimizda', '/sss', '/kargo-teslimat', '/iade-degisim'].includes(pathname) ? 'w-full bg-brand-gold' : 'w-0 ' + (isHome && isScrolled ? 'bg-brand-red' : 'bg-brand-gold')}`}></span>
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 w-56">
                    <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2">
                        {corporateLinks.map((link) => (
                            <Link
                                key={link.route}
                                href={link.route}
                                className={`block w-full text-left px-5 py-3 text-sm font-medium hover:bg-brand-cream hover:text-brand-red transition-colors ${
                                    pathname === link.route ? 'text-brand-red bg-brand-cream/50' : 'text-gray-600'
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
              </div>

              <Link 
                href="/iletisim"
                className={`font-serif font-medium text-lg relative group transition-colors duration-300 ${pathname === '/iletisim' ? 'text-brand-gold' : textClass} ${hoverClass}`}
              >
                İletişim
                <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 group-hover:w-full ${pathname === '/iletisim' ? 'w-full bg-brand-gold' : 'w-0 ' + (isHome && isScrolled ? 'bg-brand-red' : 'bg-brand-gold')}`}></span>
              </Link>
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4 md:space-x-6">
              <button className={`hidden sm:block hover:scale-110 transition-transform ${iconClass} hover:opacity-80`}>
                <Search className="w-6 h-6" />
              </button>
              
              <button className={`hidden sm:block hover:scale-110 transition-transform ${iconClass} hover:opacity-80`}>
                <User className="w-6 h-6" />
              </button>

              <div className="relative">
                <button 
                  onClick={() => setIsCartOpen(true)}
                  className={`p-2 hover:scale-110 transition-transform relative ${iconClass}`}
                >
                  <ShoppingBag className="w-6 h-6" />
                  {totalItems > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand-gold rounded-full border-2 border-white animate-scale-up">
                      {totalItems}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay - Full Screen with Animations */}
      <div className={`fixed inset-0 z-50 md:hidden transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        
        {/* Backdrop */}
        <div className="absolute inset-0 bg-brand-red/95 backdrop-blur-md"></div>
        
        {/* Menu Content */}
        <div className={`relative flex flex-col h-full transition-transform duration-500 delay-75 ${isMobileMenuOpen ? 'translate-y-0' : 'translate-y-10'}`}>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <Logo variant="light" className="scale-75 origin-left" />
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-red transition-all duration-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Links */}
            <div className="flex flex-col items-center justify-start pt-10 flex-1 space-y-6 overflow-y-auto px-6">
              <Link 
                href="/"
                onClick={handleNavClick}
                className={`text-3xl font-serif font-bold transition-all duration-300 ${
                  pathname === '/' ? 'text-brand-gold' : 'text-white hover:text-brand-gold'
                }`}
              >
                Ana Sayfa
              </Link>
              
              <Link 
                href="/urunler"
                onClick={handleNavClick}
                className={`text-3xl font-serif font-bold transition-all duration-300 ${
                  pathname === '/urunler' ? 'text-brand-gold' : 'text-white hover:text-brand-gold'
                }`}
              >
                Ürünlerimiz
              </Link>

              {/* Mobile Corporate Dropdown */}
              <div className="flex flex-col items-center w-full">
                <button 
                  onClick={() => setIsCorporateOpen(!isCorporateOpen)}
                  className={`flex items-center gap-2 text-3xl font-serif font-bold transition-all duration-300 ${
                    ['/hakkimizda', '/sss', '/kargo-teslimat', '/iade-degisim'].includes(pathname) ? 'text-brand-gold' : 'text-white hover:text-brand-gold'
                  }`}
                >
                  Kurumsal
                  <ChevronDown className={`w-6 h-6 transition-transform duration-300 ${isCorporateOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <div className={`overflow-hidden transition-all duration-500 ease-in-out flex flex-col items-center w-full ${isCorporateOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                   <div className="flex flex-col items-center w-full gap-4 py-4 bg-black/10 rounded-2xl w-full max-w-xs">
                      {corporateLinks.map((link) => (
                        <Link
                          key={link.route}
                          href={link.route}
                          onClick={handleNavClick}
                          className={`text-lg font-medium transition-colors ${
                            pathname === link.route ? 'text-brand-gold' : 'text-white/80 hover:text-white'
                          }`}
                        >
                          {link.name}
                        </Link>
                      ))}
                   </div>
                </div>
              </div>

              <Link 
                href="/iletisim"
                onClick={handleNavClick}
                className={`text-3xl font-serif font-bold transition-all duration-300 ${
                  pathname === '/iletisim' ? 'text-brand-gold' : 'text-white hover:text-brand-gold'
                }`}
              >
                İletişim
              </Link>
            </div>

            {/* Bottom Info */}
            <div className="p-8 bg-black/20 backdrop-blur-sm mt-auto">
                <div className="flex justify-center gap-8 mb-6">
                    <button className="text-white hover:text-brand-gold transition-colors"><Instagram className="w-6 h-6" /></button>
                    <button className="text-white hover:text-brand-gold transition-colors"><Facebook className="w-6 h-6" /></button>
                    <button className="text-white hover:text-brand-gold transition-colors"><Phone className="w-6 h-6" /></button>
                    <button className="text-white hover:text-brand-gold transition-colors"><Mail className="w-6 h-6" /></button>
                </div>
                <div className="text-center text-white/40 text-xs font-medium tracking-widest uppercase">
                    © 2026 Taç Baharat
                </div>
            </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;