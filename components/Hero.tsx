// components/Hero.tsx
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBasket } from '../context/BasketContext';
import { useLanguage } from '../context/LanguageContext';
import { Shade, DissolvantProduct } from '../data/brandsData';

// Swiper imports for Dissolvant carousel
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface HeroProps {
  currentShade: Shade;
  activeBrand: string;
  onBrandChange: (brand: string) => void;
  dissolvantImages: DissolvantProduct[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } },
};

export const Hero: React.FC<HeroProps> = ({
  currentShade,
  activeBrand,
  onBrandChange,
  dissolvantImages,
}) => {
  const { addToBasket } = useBasket();
  const { t, language } = useLanguage();
  const [activeDissolvantIndex, setActiveDissolvantIndex] = useState(0);

  const handleDissolvantAddToBasket = () => {
    if (dissolvantImages && dissolvantImages.length > 0) {
      const selectedProduct = dissolvantImages[activeDissolvantIndex];
      addToBasket({
        id: selectedProduct.id,
        name: selectedProduct.name,
        collection: selectedProduct.collection,
        color: selectedProduct.color,
        nailpolish: selectedProduct.nailpolish,
      });
    }
  };

  const handleShopClick = () => {
    const element = document.getElementById(activeBrand === 'Dissolvants' ? 'stores' : 'try-on');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="flex items-center justify-center min-h-[85vh] py-16 px-[8%] relative overflow-hidden bg-[#F5EFEB] max-md:min-h-[80vh] max-md:px-[5%] max-md:py-12">
      {/* Editorial Decorative Background Details */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-[#EAE2DC] z-0 max-md:hidden rounded-l-[100px] shadow-sm" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[350px] h-[350px] rounded-full bg-[#EAE2DC]/30 blur-3xl z-0" />

      <div className="flex items-center justify-between w-full max-w-[1400px] relative z-10 max-md:flex-col max-md:text-center max-md:gap-10">
        {/* Left Side: Luxury Typography & Action items */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[620px] text-left max-md:text-center max-md:max-w-full"
        >
          {/* Headline inspired by AlineaStudio mockup */}
          <motion.h1
            variants={itemVariants}
            className="text-7xl font-bold tracking-tight text-[#1E1B18] leading-[1.05] mb-6 max-md:text-5xl"
          >
            <AnimatePresence mode="wait">
              {activeBrand === 'Dissolvants' && dissolvantImages.length > 0 ? (
                <motion.span
                  key={`dis-title-${activeDissolvantIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-5xl font-bold text-[#1E1B18] tracking-tight leading-[1.1] max-md:text-3xl block"
                >
                  {language === 'fr'
                    ? dissolvantImages[activeDissolvantIndex].titleFr
                    : dissolvantImages[activeDissolvantIndex].titleEn}
                </motion.span>
              ) : (
                <motion.span
                  key="main-title"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="block"
                >
                  {language === 'fr' ? (
                    <>
                      La confiance <br /> qui sublime <br /> votre <span className="font-serif italic font-normal text-[#4A1521] lowercase">allure.</span>
                    </>
                  ) : (
                    <>
                      The confidence <br /> that changes <br /> your <span className="font-serif italic font-normal text-[#4A1521] lowercase">moood.</span>
                    </>
                  )}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg text-[#5c5450] mb-6 font-sans font-light max-w-[480px] leading-relaxed max-md:mx-auto max-md:text-base min-h-[80px]"
          >
            <AnimatePresence mode="wait">
              {activeBrand === 'Dissolvants' && dissolvantImages.length > 0 ? (
                <motion.span
                  key={`dis-desc-${activeDissolvantIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="block"
                >
                  {language === 'fr'
                    ? dissolvantImages[activeDissolvantIndex].descriptionFr
                    : dissolvantImages[activeDissolvantIndex].descriptionEn}
                </motion.span>
              ) : (
                <motion.span
                  key="main-desc"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="block"
                >
                  {language === 'fr'
                    ? "L'endroit où vos mains reçoivent l'attention qu'elles méritent — où chaque couleur, chaque forme et chaque détail sont pensés pour refléter votre style."
                    : "The place where your hands receive the care they deserve — where every color, every shape, and every detail are designed to reflect your style."}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.p>

          {/* Editorial Shade Details Badge */}
          <AnimatePresence mode="wait">
            {activeBrand !== 'Dissolvants' && currentShade && (
              <motion.div
                key={currentShade.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-3.5 mb-6 bg-white/50 backdrop-blur-sm py-2 px-5 rounded-full border border-white/60 w-fit max-md:mx-auto shadow-sm"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-sm"
                  style={{
                    backgroundColor: currentShade.color,
                    boxShadow: `0 0 12px ${currentShade.color}90`,
                  }}
                />
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold text-[#1E1B18] uppercase tracking-wider">
                    {currentShade.name}
                  </span>
                  <span className="text-[10px] text-[#8a7f7a] font-mono bg-[#EAE2DC]/50 py-0.5 px-1.5 rounded">
                    {currentShade.color.toUpperCase()}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4A1521]/20" />
                  <span className="text-xs font-serif italic text-[#5c5450] lowercase">
                    {currentShade.collection === 'One_Touch' ? 'one touch' : currentShade.collection.toLowerCase()} collection
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Selector Tabs (Luxury Sand Toggle Slider) */}
          <motion.div
            variants={itemVariants}
            className="flex bg-[#EAE2DC]/60 backdrop-blur-sm rounded-full p-1.5 mb-8 w-fit border border-[#EAE2DC] max-md:mx-auto max-xs:flex-col max-xs:rounded-[20px]"
          >
            {['Nude', 'One Touch', 'Dissolvants'].map((brand) => (
              <button
                key={brand}
                onClick={() => onBrandChange(brand)}
                className={`py-2.5 px-6 border-none rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all duration-300 ${
                  activeBrand === brand
                    ? 'bg-[#4A1521] text-white shadow-md'
                    : 'bg-transparent text-[#5c5450] hover:text-[#4A1521]'
                }`}
              >
                {t(`hero.tabs.${brand}`)}
              </button>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex gap-4 max-md:justify-center max-xs:flex-col">
            <button
              onClick={handleShopClick}
              className="py-3.5 px-8 rounded-full bg-[#4A1521] text-white text-xs font-bold tracking-widest uppercase cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(74,21,33,0.2)] hover:bg-[#5C1D24] hover:-translate-y-[2px] hover:shadow-[0_6px_20px_rgba(74,21,33,0.3)] active:translate-y-0"
            >
              {activeBrand === 'Dissolvants' ? t('footer.ctaBtn') : t('nav.vto')}
            </button>
            <button
              onClick={() => {
                const colls = document.getElementById('collections');
                if (colls) colls.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-3.5 px-8 rounded-full border border-[#4A1521] text-[#4A1521] bg-transparent text-xs font-bold tracking-widest uppercase cursor-pointer transition-all duration-300 hover:bg-[#4A1521]/5 hover:-translate-y-[2px] active:translate-y-0"
            >
              {t('hero.discoverBtn')}
            </button>
          </motion.div>
        </motion.div>

        {/* Right Side: Elegant hands visualizer container */}
        <div className="relative w-[50%] flex flex-col items-center justify-center min-h-[480px] max-md:w-full max-md:min-h-[350px] max-md:mt-6 z-10">
          <AnimatePresence mode="wait">
            {activeBrand === 'Dissolvants' ? (
              <motion.div
                key="dissolvant-wrapper"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0],
                }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  default: { duration: 0.5 },
                  y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="w-full flex flex-col items-center max-w-[400px]"
              >
                <div className="w-full relative min-h-[380px] flex items-center justify-center [&_.swiper]:w-full [&_.swiper]:min-h-[380px] [&_.swiper]:pb-16 [&_.swiper-slide]:flex [&_.swiper-slide]:items-center [&_.swiper-slide]:justify-center [&_.swiper-slide_img]:max-h-[310px] [&_.swiper-slide_img]:object-contain [&_.swiper-slide_img]:drop-shadow-[0_20px_35px_rgba(74,21,33,0.18)] [&_.swiper-button-next]:text-[#4A1521] [&_.swiper-button-next]:bg-white/80 [&_.swiper-button-next]:backdrop-blur-sm [&_.swiper-button-next]:w-10 [&_.swiper-button-next]:h-10 [&_.swiper-button-next]:rounded-full [&_.swiper-button-next]:shadow-md [&_.swiper-button-next::after]:text-xs [&_.swiper-button-prev]:text-[#4A1521] [&_.swiper-button-prev]:bg-white/80 [&_.swiper-button-prev]:backdrop-blur-sm [&_.swiper-button-prev]:w-10 [&_.swiper-button-prev]:h-10 [&_.swiper-button-prev]:rounded-full [&_.swiper-button-prev]:shadow-md [&_.swiper-button-prev::after]:text-xs [&_.swiper-pagination-bullet-active]:bg-[#4A1521] [&_.swiper-pagination-bullet]:bg-[#4A1521]/30">
                  <Swiper
                    grabCursor={true}
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={30}
                    onSlideChange={(swiper) => setActiveDissolvantIndex(swiper.activeIndex)}
                  >
                    {dissolvantImages.map((product) => (
                      <SwiperSlide key={product.id}>
                        <img src={product.nailpolish} alt={product.name} loading="lazy" />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                {/* Add to Basket Action */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-4 flex justify-center w-full"
                >
                  <button
                    onClick={handleDissolvantAddToBasket}
                    className="py-3 px-10 rounded-full bg-[#1E1B18] text-white text-xs font-bold tracking-widest uppercase cursor-pointer transition-all duration-300 hover:bg-[#4A1521] hover:shadow-[0_4px_15px_rgba(74,21,33,0.3)] hover:-translate-y-[2px] active:translate-y-0"
                  >
                    {t('hero.addBtn')}
                  </button>
                </motion.div>
              </motion.div>
            ) : (
              currentShade && (
                <div className="relative w-full flex items-center justify-center min-h-[380px]">
                  {/* Elegant floating bottle visualizer blended seamlessly */}
                  <motion.div
                    key={currentShade.id}
                    initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotate: 0,
                      y: [0, -12, 0],
                    }}
                    exit={{ opacity: 0, scale: 0.85, rotate: 3 }}
                    transition={{
                      default: { duration: 0.8, ease: [0.25, 1, 0.5, 1] },
                      y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    whileHover={{ scale: 1.05, rotate: 1, transition: { duration: 0.4 } }}
                    className="relative flex items-center justify-center"
                  >
                    <img
                      src={currentShade.nailpolish}
                      alt={currentShade.name}
                      className="w-full h-auto max-h-[380px] object-contain drop-shadow-[0_20px_30px_rgba(74,21,33,0.18)]"
                      loading="lazy"
                    />
                  </motion.div>
                </div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Hero;
