// components/Navbar.tsx
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBasket } from '../context/BasketContext';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onBasketClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBasketClick }) => {
  const { basketItems } = useBasket();
  const { t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const totalItems = basketItems.reduce((acc, item) => acc + item.quantity, 0);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleContactClick = () => {
    const footer = document.getElementById('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="flex justify-between items-center py-5 px-[8%] bg-[#F5EFEB]/90 backdrop-blur-md w-full border-b border-[#EAE2DC] sticky top-0 z-[1000] max-md:py-4 max-md:px-[5%] transition-all duration-300">
      {/* Brand logo/text */}
      <div className="flex items-center gap-3">
        <a href="#" className="flex items-center gap-2 no-underline group">
          <img
            src="/assets/brand/logo.png"
            alt="Isabelle Dupont Logo"
            className="h-[36px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-serif text-lg tracking-[2px] font-bold text-[#1E1B18] group-hover:text-[#4A1521] transition-colors uppercase max-xs:hidden">
            Isabella
          </span>
        </a>
      </div>

      {/* Centered Desktop Navigation */}
      <nav className="flex max-md:hidden flex-1 justify-center gap-12 font-sans">
        <a
          href="#collections"
          className="text-sm font-medium tracking-widest text-[#5c5450] uppercase no-underline transition-colors hover:text-[#4A1521] relative py-2 after:content-[''] after:absolute after:w-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#4A1521] after:transition-all after:duration-300 hover:after:w-full"
        >
          {t('nav.collections')}
        </a>
        <a
          href="#try-on"
          className="text-sm font-medium tracking-widest text-[#5c5450] uppercase no-underline transition-colors hover:text-[#4A1521] relative py-2 after:content-[''] after:absolute after:w-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#4A1521] after:transition-all after:duration-300 hover:after:w-full"
        >
          {t('nav.vto')}
        </a>
        <a
          href="#about"
          className="text-sm font-medium tracking-widest text-[#5c5450] uppercase no-underline transition-colors hover:text-[#4A1521] relative py-2 after:content-[''] after:absolute after:w-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#4A1521] after:transition-all after:duration-300 hover:after:w-full"
        >
          {t('nav.about')}
        </a>
        <a
          href="#stores"
          className="text-sm font-medium tracking-widest text-[#5c5450] uppercase no-underline transition-colors hover:text-[#4A1521] relative py-2 after:content-[''] after:absolute after:w-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#4A1521] after:transition-all after:duration-300 hover:after:w-full"
        >
          {t('nav.stores')}
        </a>
      </nav>

      {/* Actions (Basket & Contact Pill) */}
      <div className="flex items-center gap-6">
        {/* Basket Icon */}
        <div
          onClick={onBasketClick}
          className="relative cursor-pointer text-[#1E1B18] hover:text-[#4A1521] transition-colors p-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          {totalItems > 0 && (
            <span className="absolute top-[-5px] right-[-5px] bg-[#4A1521] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md">
              {totalItems}
            </span>
          )}
        </div>

        {/* Contact Pill Button */}
        <button
          onClick={handleContactClick}
          className="max-md:hidden py-2.5 px-7 rounded-full bg-[#4A1521] text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:bg-[#5C1D24] hover:shadow-[0_4px_15px_rgba(74,21,33,0.3)] hover:-translate-y-[1px] active:translate-y-0"
        >
          Contact
        </button>

        {/* Hamburger Toggler */}
        <div
          onClick={toggleMenu}
          className="hidden max-md:flex max-md:flex-col cursor-pointer gap-[6px] p-1"
        >
          <span
            className={`w-[24px] h-[1.5px] bg-[#1E1B18] transition-all duration-300 origin-center ${
              isMenuOpen ? 'rotate-45 translate-y-[7.5px]' : ''
            }`}
          />
          <span
            className={`w-[24px] h-[1.5px] bg-[#1E1B18] transition-all duration-300 ${
              isMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-[24px] h-[1.5px] bg-[#1E1B18] transition-all duration-300 origin-center ${
              isMenuOpen ? '-rotate-45 -translate-y-[7.5px]' : ''
            }`}
          />
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="fixed inset-0 top-[60px] w-full h-[calc(100vh-60px)] bg-[#F5EFEB]/98 backdrop-blur-lg flex flex-col justify-center items-center z-[999] gap-10"
          >
            <a
              href="#collections"
              onClick={toggleMenu}
              className="text-2xl text-[#1E1B18] hover:text-[#4A1521] no-underline font-serif italic tracking-wide"
            >
              {t('nav.collections')}
            </a>
            <a
              href="#try-on"
              onClick={toggleMenu}
              className="text-2xl text-[#1E1B18] hover:text-[#4A1521] no-underline font-serif italic tracking-wide"
            >
              {t('nav.vto')}
            </a>
            <a
              href="#about"
              onClick={toggleMenu}
              className="text-2xl text-[#1E1B18] hover:text-[#4A1521] no-underline font-serif italic tracking-wide"
            >
              {t('nav.about')}
            </a>
            <a
              href="#stores"
              onClick={toggleMenu}
              className="text-2xl text-[#1E1B18] hover:text-[#4A1521] no-underline font-serif italic tracking-wide"
            >
              {t('nav.stores')}
            </a>
            <button
              onClick={() => {
                toggleMenu();
                handleContactClick();
              }}
              className="py-3 px-10 rounded-full bg-[#4A1521] text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:bg-[#5C1D24]"
            >
              Contact
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
