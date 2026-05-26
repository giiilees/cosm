// components/About.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export const About: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section id="about" className="py-28 px-[8%] bg-white relative overflow-hidden max-md:py-16 max-md:px-[5%]">
      {/* Background Watermark */}
      <motion.div
        initial={{ x: -100 }}
        whileInView={{ x: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute top-[3%] left-[-5%] text-[15vw] font-serif font-bold text-[#EAE2DC]/20 leading-[0.8] whitespace-nowrap pointer-events-none z-0"
      >
        {t('about.watermark')}
      </motion.div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-[1.2fr_1fr] items-center gap-24 max-w-[1300px] mx-auto mb-36 relative z-10 max-md:grid-cols-1 max-md:gap-12 max-md:mb-16">
        {/* Storefront Picture Container with Luxury borders */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative before:content-[''] before:absolute before:top-[20px] before:left-[20px] before:w-full before:h-full before:border before:border-[#4A1521] before:rounded-[30px] before:z-[-1]"
        >
          <div className="w-full aspect-[4/3] overflow-hidden rounded-[30px] shadow-lg border border-[#EAE2DC]">
            <motion.img
              src="/assets/brand/isabelle_dupont_storefront.png"
              alt="Isabelle Dupont Storefront"
              onError={(e) => {
                e.currentTarget.src = `https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop`;
              }}
              className="w-full h-full object-cover grayscale-[15%] transition-all duration-700 hover:grayscale-0 hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Brand Descriptions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="pl-6 max-md:pl-0 text-left"
        >
          <span className="text-[10px] tracking-[4px] uppercase text-[#5c5450] font-semibold block mb-6 relative pl-[60px] before:content-[''] before:absolute before:left-0 before:top-1/2 before:w-10 before:h-[1px] before:bg-[#4A1521]">
            {t('about.tagline')}
          </span>
          <h2 className="text-5xl font-bold tracking-tight text-[#1E1B18] font-serif leading-[1.1] mb-8 max-md:text-4xl">
            {t('about.title1')} <br />
            <span className="block font-serif italic font-normal text-[#5c5450] mt-1">{t('about.title2')}</span>
          </h2>
          <p className="text-lg leading-relaxed text-[#5c5450] font-sans font-light max-md:text-base">
            {t('about.lead')}
          </p>
        </motion.div>
      </div>

      {/* Spaced Editorial Timeline */}
      <div className="max-w-[1000px] mx-auto relative py-12">
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#EAE2DC] -translate-x-1/2 max-md:left-5 max-md:translate-x-0"
        />

        {/* 2010 Timeline Block */}
        <div className="flex justify-end pr-[55%] pl-0 pb-16 relative max-md:pl-[50px] max-md:pr-0 max-md:justify-start">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="absolute left-1/2 top-0 -translate-x-1/2 bg-[#F5EFEB] py-2 px-5 font-serif text-xl font-bold text-[#4A1521] z-10 border border-[#EAE2DC] rounded-full whitespace-nowrap max-md:left-5 max-md:translate-x-0 max-md:text-base max-md:px-4"
          >
            2010
          </motion.div>
          <div className="max-w-[380px] text-right max-md:text-left max-md:pl-0 max-md:pt-10 max-md:max-w-full">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-base font-bold text-[#1E1B18] mb-2 uppercase tracking-[1px]">
                {t('about.t1_title')}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed font-sans font-light">{t('about.t1_desc')}</p>
            </motion.div>
          </div>
        </div>

        {/* 2024 Timeline Block */}
        <div className="flex justify-start pl-[55%] pr-0 pb-16 relative max-md:pl-[50px] max-md:pr-0 max-md:justify-start">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="absolute left-1/2 top-0 -translate-x-1/2 bg-[#F5EFEB] py-2 px-5 font-serif text-xl font-bold text-[#4A1521] z-10 border border-[#EAE2DC] rounded-full whitespace-nowrap max-md:left-5 max-md:translate-x-0 max-md:text-base max-md:px-4"
          >
            2024
          </motion.div>
          <div className="max-w-[380px] text-left max-md:pt-10 max-md:max-w-full">
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="max-md:pl-0"
            >
              <h4 className="text-base font-bold text-[#1E1B18] mb-2 uppercase tracking-[1px]">
                {t('about.t2_title')}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed font-sans font-light">{t('about.t2_desc')}</p>
            </motion.div>
          </div>
        </div>

        {/* 2025 Timeline Block */}
        <div className="flex justify-end pr-[55%] pl-0 pb-8 relative max-md:pl-[50px] max-md:pr-0 max-md:justify-start">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="absolute left-1/2 top-0 -translate-x-1/2 bg-[#F5EFEB] py-2 px-5 font-serif text-xl font-bold text-[#4A1521] z-10 border border-[#EAE2DC] rounded-full whitespace-nowrap max-md:left-5 max-md:translate-x-0 max-md:text-base max-md:px-4"
          >
            2025
          </motion.div>
          <div className="max-w-[380px] text-right max-md:text-left max-md:pl-0 max-md:pt-10 max-md:max-w-full">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-base font-bold text-[#1E1B18] mb-2 uppercase tracking-[1px]">
                {t('about.t3_title')}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed font-sans font-light">{t('about.t3_desc')}</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Luxury Vision banner (Deep rich burgundy with gold stars/details) */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#4A1521] text-white py-20 px-8 text-center mt-24 relative overflow-hidden rounded-[40px] max-md:py-12 max-md:px-6 max-md:mt-16 max-md:rounded-[24px]"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#4A1521] via-transparent to-[#5C1D24]/40 z-0 pointer-events-none" />
        <div className="absolute top-[10%] left-[5%] text-8xl text-white/5 font-serif select-none pointer-events-none">✦</div>
        <div className="absolute bottom-[10%] right-[5%] text-8xl text-white/5 font-serif select-none pointer-events-none">✦</div>

        <div className="max-w-[780px] mx-auto relative z-10 text-center flex flex-col items-center gap-4">
          <span className="text-[#EAE2DC] text-2xl font-serif">✦</span>
          <h3 className="text-4xl font-serif mb-2 font-medium text-white tracking-wide max-md:text-2xl">
            {t('about.visionTitle')}
          </h3>
          <p className="text-lg leading-relaxed text-[#EAE2DC]/90 font-serif italic max-md:text-base font-light">
            {t('about.visionDesc')}
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
