// components/Values.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BsAward, BsHeart, BsStar, BsGlobe, BsCheck2Circle } from 'react-icons/bs';
import { useLanguage } from '../context/LanguageContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] },
  },
};

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
  },
};

export const Values: React.FC = () => {
  const { t } = useLanguage();

  const valuesData = [
    {
      icon: <BsAward />,
      title: t('values.v1_title'),
      description: t('values.v1_desc'),
    },
    {
      icon: <BsStar />,
      title: t('values.v2_title'),
      description: t('values.v2_desc'),
    },
    {
      icon: <BsHeart />,
      title: t('values.v3_title'),
      description: t('values.v3_desc'),
    },
    {
      icon: <BsGlobe />,
      title: t('values.v4_title'),
      description: t('values.v4_desc'),
    },
  ];

  return (
    <section
      id="engagements"
      className="py-24 px-[8%] bg-[#F5EFEB] border-t border-[#EAE2DC] text-center overflow-hidden max-md:py-16 max-md:px-[5%]"
    >
      {/* Section Header */}
      <div className="mb-20 max-md:mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-bold tracking-tight text-[#1E1B18] font-serif max-md:text-4xl"
        >
          {t('values.title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-[#5c5450] mt-3 font-sans font-light max-w-[600px] mx-auto leading-relaxed max-md:text-base"
        >
          {t('values.subtitle')}
        </motion.p>
      </div>

      {/* Grid Container (Elegant Cream cards) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-4 gap-6 max-w-[1300px] mx-auto max-md:grid-cols-2 max-md:gap-6 max-xs:grid-cols-1"
      >
        {valuesData.map((value, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="bg-[#EAE2DC]/40 border border-white/40 p-8 rounded-[24px] shadow-sm hover:shadow-lg hover:border-white/80 transition-all duration-300 text-center"
          >
            <div className="w-[60px] h-[60px] mx-auto mb-6 rounded-2xl bg-[#4A1521] text-white flex items-center justify-center text-2xl shadow-sm">
              {value.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2 text-[#1E1B18] font-sans">{value.title}</h3>
            <p className="text-[#5c5450] leading-relaxed font-sans font-light text-sm">
              {value.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Elegant Details List Panel (Glassmorphism with burgundy accents) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="mt-20 text-left max-w-[850px] mx-auto p-12 bg-white rounded-[32px] border border-[#EAE2DC] shadow-sm max-md:p-8 max-md:mt-12 max-md:rounded-[24px]"
      >
        <h3 className="text-3xl font-serif text-[#1E1B18] mb-8 text-center relative after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:w-[40px] after:h-[1px] after:bg-[#4A1521] max-md:text-2xl max-md:mb-6 font-bold">
          {t('values.detailsTitle')}
        </h3>
        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="list-none p-0 flex flex-col gap-5 font-sans"
        >
          <motion.li
            variants={itemVariants}
            className="text-base text-[#5c5450] flex items-start gap-4 leading-normal"
          >
            <BsCheck2Circle className="text-[#4A1521] text-xl flex-shrink-0 mt-0.5" />
            <span className="font-light">{t('values.l1')}</span>
          </motion.li>
          <motion.li
            variants={itemVariants}
            className="text-base text-[#5c5450] flex items-start gap-4 leading-normal"
          >
            <BsCheck2Circle className="text-[#4A1521] text-xl flex-shrink-0 mt-0.5" />
            <span className="font-light">{t('values.l2')}</span>
          </motion.li>
          <motion.li
            variants={itemVariants}
            className="text-base text-[#5c5450] flex items-start gap-4 leading-normal"
          >
            <BsCheck2Circle className="text-[#4A1521] text-xl flex-shrink-0 mt-0.5" />
            <span className="font-light">{t('values.l3')}</span>
          </motion.li>
          <motion.li
            variants={itemVariants}
            className="text-base text-[#5c5450] flex items-start gap-4 leading-normal"
          >
            <BsCheck2Circle className="text-[#4A1521] text-xl flex-shrink-0 mt-0.5" />
            <span className="font-light">{t('values.l4')}</span>
          </motion.li>
          <motion.li
            variants={itemVariants}
            className="text-base text-[#5c5450] flex items-start gap-4 leading-normal"
          >
            <BsCheck2Circle className="text-[#4A1521] text-xl flex-shrink-0 mt-0.5" />
            <span className="font-light">{t('values.l5')}</span>
          </motion.li>
        </motion.ul>
      </motion.div>
    </section>
  );
};

export default Values;
