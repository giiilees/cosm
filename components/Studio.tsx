// components/Studio.tsx
'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBasket } from '../context/BasketContext';
import { useLanguage } from '../context/LanguageContext';
import { Shade } from '../data/brandsData';

interface StudioProps {
  onShadeSelect: (shade: Shade) => void;
  selectedShade: Shade;
  shades: Shade[];
}

export const Studio: React.FC<StudioProps> = ({
  onShadeSelect,
  selectedShade,
  shades,
}) => {
  const { addToBasket } = useBasket();
  const { t, language } = useLanguage();

  if (!shades || shades.length === 0 || !selectedShade) {
    return null;
  }

  const handleAddToCart = () => {
    addToBasket({
      id: selectedShade.id,
      name: selectedShade.name,
      collection: selectedShade.collection,
      color: selectedShade.color,
      nailpolish: selectedShade.nailpolish,
    });
  };

  return (
    <>
      <section
        id="try-on"
        className="flex min-h-[calc(100vh-80px)] bg-[#F5EFEB] border-t border-[#EAE2DC] overflow-hidden max-md:flex-col-reverse max-md:min-h-0 max-md:p-0"
      >
        {/* Left Side: Elegant Swatch Selector */}
        <div className="w-[45%] flex flex-col justify-between p-12 bg-[#F5EFEB] border-r border-[#EAE2DC] overflow-y-auto [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-[#F5EFEB] [&::-webkit-scrollbar-thumb]:bg-[#EAE2DC] [&::-webkit-scrollbar-thumb]:rounded-sm max-md:w-full max-md:h-auto max-md:p-6 max-md:border-r-0 max-md:border-b">
          
          {/* Header Title */}
          <div className="mb-8 text-left">
            <span className="text-[10px] tracking-[4px] uppercase text-[#5c5450] font-semibold block mb-2">
              Virtual try-on
            </span>
            <h2 className="text-4xl font-bold tracking-tight text-[#1E1B18] font-serif mb-2">
              {t('picker.title')}
            </h2>
            <p className="text-[#5c5450] text-sm font-sans font-light leading-relaxed">
              {t('picker.subtitle')}
            </p>
          </div>

          {/* Unified Swatches Grid & Horizontal Mobile Scrollbar */}
          <div className="flex-1 mb-8">
            <div className="grid grid-cols-8 gap-3 max-md:flex max-md:overflow-x-auto max-md:whitespace-nowrap max-md:pt-2 max-md:pb-3.5 max-md:px-1 max-md:w-full [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#4A1521]/20 [&::-webkit-scrollbar-thumb]:rounded-full">
              {shades.map((shade) => {
                const isSelected = selectedShade.id === shade.id;
                return (
                  <motion.div
                    key={shade.id}
                    onClick={() => onShadeSelect(shade)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-[38px] h-[38px] rounded-full cursor-pointer relative shadow-sm transition-all duration-300 flex items-center justify-center flex-shrink-0 max-md:w-[42px] max-md:h-[42px]"
                    style={{ backgroundColor: shade.color }}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="activeSwatchOutline"
                        className="absolute inset-[-4px] rounded-full border border-[#4A1521] pointer-events-none"
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Active Product Add to Basket Drawer (Premium glass card) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedShade.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="p-5 bg-white border border-[#EAE2DC] rounded-[20px] shadow-sm flex items-center justify-between gap-4 text-left"
            >
              <div>
                <span className="text-[9px] tracking-widest uppercase text-gray-400 font-bold block mb-0.5">
                  Collection {selectedShade.collection?.replace('_', ' ')}
                </span>
                <h4 className="font-serif text-lg font-bold text-[#1E1B18] mb-0.5">
                  {selectedShade.name}
                </h4>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full border border-gray-100" style={{ backgroundColor: selectedShade.color }} />
                  <span className="text-xs text-gray-400 font-mono uppercase">{selectedShade.color}</span>
                </div>
              </div>
              <button
                onClick={handleAddToCart}
                className="py-3 px-6 rounded-full bg-[#4A1521] text-white text-xs font-bold tracking-widest uppercase cursor-pointer transition-all duration-300 hover:bg-[#5C1D24] shadow-[0_4px_12px_rgba(74,21,33,0.15)] active:scale-95"
              >
                {t('picker.addBtn')}
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Luxury Live Render Screen Panel */}
        <div className="flex-1 w-full relative flex bg-[#EAE2DC]/30 overflow-hidden max-md:flex-none max-md:h-[400px]">
          {/* Main Visualizer Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedShade.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full absolute inset-0 flex justify-center items-center"
            >
              {selectedShade.hand ? (
                <div className="w-full h-full relative">
                  <img
                    src={selectedShade.hand}
                    alt={`Preview of shade ${selectedShade.name}`}
                    className="w-full h-full object-cover block transition-all duration-700 ease-out"
                  />
                  {/* Subtle vignette/luxury layout overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F5EFEB]/20 via-transparent to-transparent pointer-events-none" />
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#EAE2DC]/10 text-gray-400 p-8">
                  <div className="text-4xl mb-3">✨</div>
                  <p className="font-serif text-lg italic text-[#5c5450]">
                    {t('vto.comingSoon')} {selectedShade.name}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Top-Right details overlay */}
          <div className="absolute top-6 right-6 bg-[#F5EFEB]/90 backdrop-blur-md border border-white/60 shadow-sm py-2 px-5 rounded-full z-10 max-xs:top-4 max-xs:right-4">
            <span className="text-[9px] tracking-widest text-[#5c5450] uppercase font-bold">
              {language === 'fr' ? 'Aperçu Interactif' : 'Interactive Preview'}
            </span>
          </div>
        </div>
      </section>

      {/* Luxury Brand Features Row */}
      <section className="py-16 px-[8%] bg-white border-t border-[#EAE2DC] grid grid-cols-4 gap-8 max-md:grid-cols-2 max-md:py-10 max-xs:grid-cols-1">
        <div className="flex flex-col items-start text-left gap-3">
          <span className="text-[#4A1521] text-3xl">✦</span>
          <div>
            <h4 className="text-sm font-bold text-[#1E1B18] tracking-wide mb-1 uppercase font-sans">{t('vto.f1_title')}</h4>
            <p className="text-gray-400 text-xs leading-relaxed font-sans font-light">{t('vto.f1_desc')}</p>
          </div>
        </div>
        <div className="flex flex-col items-start text-left gap-3">
          <span className="text-[#4A1521] text-3xl">✦</span>
          <div>
            <h4 className="text-sm font-bold text-[#1E1B18] tracking-wide mb-1 uppercase font-sans">{t('vto.f2_title')}</h4>
            <p className="text-gray-400 text-xs leading-relaxed font-sans font-light">{t('vto.f2_desc')}</p>
          </div>
        </div>
        <div className="flex flex-col items-start text-left gap-3">
          <span className="text-[#4A1521] text-3xl">✦</span>
          <div>
            <h4 className="text-sm font-bold text-[#1E1B18] tracking-wide mb-1 uppercase font-sans">{t('vto.f3_title')}</h4>
            <p className="text-gray-400 text-xs leading-relaxed font-sans font-light">{t('vto.f3_desc')}</p>
          </div>
        </div>
        <div className="flex flex-col items-start text-left gap-3">
          <span className="text-[#4A1521] text-3xl">✦</span>
          <div>
            <h4 className="text-sm font-bold text-[#1E1B18] tracking-wide mb-1 uppercase font-sans">{t('vto.f4_title')}</h4>
            <p className="text-gray-400 text-xs leading-relaxed font-sans font-light">{t('vto.f4_desc')}</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Studio;
