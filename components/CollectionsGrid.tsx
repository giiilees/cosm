// components/CollectionsGrid.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export const CollectionsGrid: React.FC = () => {
  const { t, language } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingStep, setLoadingStep] = useState(true);

  const handleOpenCatalog = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsModalOpen(true);
    setLoadingStep(true);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isModalOpen && loadingStep) {
      timer = setTimeout(() => {
        setLoadingStep(false);
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [isModalOpen, loadingStep]);

  // Premium collections inspired by Isabelle Dupont actual products
  const products = [
    {
      id: '01',
      title: language === 'fr' ? 'Collection Nude' : 'Nude Collection',
      description: language === 'fr' 
        ? 'Des teintes subtiles et élégantes qui subliment vos mains au quotidien.'
        : 'Subtle and elegant shades that elevate your hands every day.',
      image: '/assets/newPhotos/Main _ Nude/Main-1.png',
      fallbackColor: '#EAE2DC',
    },
    {
      id: '02',
      title: language === 'fr' ? 'Collection One Touch' : 'One Touch Collection',
      description: language === 'fr'
        ? 'Des couleurs vibrantes et une formule gel pour une brillance intense.'
        : 'Vibrant colors and a gel formula for intense long-lasting shine.',
      image: '/assets/newPhotos/Main _ One Touche/Main-11.png',
      fallbackColor: '#D2C3B7',
    },
    {
      id: '03',
      title: language === 'fr' ? 'Soins & Dissolvants' : 'Nail Care & Removers',
      description: language === 'fr'
        ? 'Formules douces enrichies pour nourrir vos ongles en profondeur.'
        : 'Gentle enriched formulas to deeply nourish and care for your nails.',
      image: '/assets/newPhotos/Dissolvants/Argan.png',
      fallbackColor: '#E1D9D1',
    },
  ];

  return (
    <section
      id="collections"
      className="py-28 px-[8%] bg-[#F5EFEB] border-t border-[#EAE2DC] relative overflow-hidden max-md:py-16 max-md:px-[5%] text-center"
    >
      {/* Section Header styled like AlineaStudio */}
      <div className="text-center mb-20 max-w-[700px] mx-auto max-md:mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="text-6xl font-bold tracking-tight text-[#1E1B18] mb-4 max-md:text-4xl"
        >
          {language === 'fr' ? (
            <>
              Des styles qui parlent <br /><span className="font-serif italic font-normal text-[#4A1521] lowercase">pour vous.</span>
            </>
          ) : (
            <>
              Styles that speak <br /><span className="font-serif italic font-normal text-[#4A1521] lowercase">for you.</span>
            </>
          )}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg text-[#5c5450] font-sans font-light max-md:text-base leading-relaxed"
        >
          {language === 'fr'
            ? "Un espace où la créativité devient confiance et attitude, où chaque produit est conçu pour sublimer votre style unique."
            : "A space where creativity becomes confidence and attitude, where every service is designed to highlight your unique style."}
        </motion.p>
      </div>

      {/* Grid Container matching screenshot */}
      <div className="grid grid-cols-3 gap-8 max-w-[1300px] mx-auto relative z-10 max-md:grid-cols-1 max-md:gap-10">
        {products.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.25, 1, 0.5, 1] }}
            className="flex flex-col bg-[#EAE2DC]/40 rounded-[28px] border border-white/40 p-5 shadow-sm hover:shadow-xl transition-all duration-500 text-left group"
          >
            {/* Card Rounded Image */}
            <div className="w-full aspect-[4/3] overflow-hidden rounded-[20px] mb-6 relative bg-white border border-[#EAE2DC]">
              <img
                src={product.image}
                alt={product.title}
                onError={(e) => {
                  // Fallback if local image doesn't exist
                  e.currentTarget.src = `https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop`;
                }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#4A1521]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>

            {/* Content block */}
            <div className="flex flex-col flex-1 justify-between px-2 pb-2">
              <div>
                <h3 className="font-serif text-2xl mb-3 text-[#1E1B18] font-semibold group-hover:text-[#4A1521] transition-colors">
                  {product.title}
                </h3>
                <p className="text-[#5c5450] text-sm leading-relaxed mb-6 font-sans font-light">
                  {product.description}
                </p>
              </div>
              
              <button
                onClick={handleOpenCatalog}
                className="py-2.5 px-6 rounded-full bg-[#4A1521] text-white text-[11px] font-bold tracking-widest uppercase self-start transition-all duration-300 hover:bg-[#5C1D24] hover:shadow-[0_4px_12px_rgba(74,21,33,0.2)] hover:scale-[1.02] active:scale-98"
              >
                {language === 'fr' ? 'Découvrir' : 'Book it now!'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Explore More Pill Button Centered */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-16 flex justify-center"
      >
        <button
          onClick={handleOpenCatalog}
          className="py-3 px-8 rounded-full border border-[#4A1521] text-[#4A1521] bg-transparent text-xs font-bold tracking-widest uppercase cursor-pointer transition-all duration-300 hover:bg-[#4A1521]/5 hover:scale-102"
        >
          {language === 'fr' ? 'Explorer nos collections' : 'Explore more products'}
        </button>
      </motion.div>

      {/* Warnings / Coming Soon Modal Pop-up */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-[#1E1B18]/40 backdrop-blur-sm z-[9999] flex items-center justify-center p-8"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F5EFEB] border border-white/60 rounded-[30px] p-10 w-full max-w-[480px] relative text-center shadow-2xl"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-[20px] right-[20px] bg-[#EAE2DC] border-none w-[32px] h-[32px] rounded-full cursor-pointer font-bold flex items-center justify-center transition-all hover:bg-[#D2C3B7] text-[#1E1B18]"
              >
                ✕
              </button>

              {loadingStep ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col w-full"
                >
                  <div className="h-[200px] w-full bg-[#EAE2DC]/50 rounded-2xl mb-6 animate-[shimmerAnimation_2s_infinite_linear_forwards] bg-gradient-to-r from-[#EAE2DC]/50 via-white/40 to-[#EAE2DC]/50 bg-[length:1000px_100%] bg-no-repeat" />
                  <div className="h-4 bg-[#EAE2DC]/50 rounded mx-auto mb-2 w-3/5 animate-[shimmerAnimation_2s_infinite_linear_forwards] bg-gradient-to-r from-[#EAE2DC]/50 via-white/40 to-[#EAE2DC]/50 bg-[length:1000px_100%] bg-no-repeat" />
                  <div className="h-4 bg-[#EAE2DC]/50 rounded mx-auto mb-2 w-2/5 animate-[shimmerAnimation_2s_infinite_linear_forwards] bg-gradient-to-r from-[#EAE2DC]/50 via-white/40 to-[#EAE2DC]/50 bg-[length:1000px_100%] bg-no-repeat" />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div className="text-4xl mb-4">✨</div>
                  <h3 className="text-2xl font-serif mb-3 text-[#1E1B18] font-bold">
                    {t('collections.alert')}
                  </h3>
                  <p className="text-[#5c5450] leading-relaxed font-sans font-light text-sm">
                    {language === 'fr'
                      ? 'Nous préparons en coulisses un catalogue interactif magnifique. Revenez très bientôt pour le découvrir !'
                      : 'We are preparing a beautiful interactive catalog behind the scenes. Come back very soon to discover it!'}
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CollectionsGrid;
