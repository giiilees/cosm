// components/Testimonials.tsx
'use client';

import React from 'react';
import { FaStar } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export const Testimonials: React.FC = () => {
  const { t } = useLanguage();

  const testimonialsData = [
    {
      quote: t('testimonials.r1'),
      name: 'Sophie Laurent',
      location: t('testimonials.r1_loc'),
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      quote: t('testimonials.r2'),
      name: 'Emma Chen',
      location: t('testimonials.r2_loc'),
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
    {
      quote: t('testimonials.r3'),
      name: 'Isabella Romano',
      location: t('testimonials.r3_loc'),
      avatar: 'https://randomuser.me/api/portraits/women/71.jpg',
    },
  ];

  return (
    <section className="py-28 px-[8%] pb-16 bg-white text-center max-md:py-16 max-md:pb-12 max-md:px-[5%]">
      {/* Header */}
      <div className="mb-20 max-md:mb-12">
        <h2 className="text-6xl font-bold tracking-tight text-[#1E1B18] font-serif max-md:text-4xl">
          {t('testimonials.title')}
        </h2>
        <p className="text-lg text-[#5c5450] mt-3 font-sans font-light max-md:text-base max-w-[600px] mx-auto leading-relaxed">
          {t('testimonials.subtitle')}
        </p>
      </div>

      {/* Reviews Grid (Premium Editorial Cards) */}
      <div className="grid grid-cols-3 gap-8 max-w-[1300px] mx-auto max-md:grid-cols-1 max-md:gap-8">
        {testimonialsData.map((item, index) => (
          <div
            key={index}
            className="bg-[#F5EFEB]/40 border border-[#EAE2DC] p-10 rounded-[28px] text-left flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div>
              <div className="flex gap-1.5 mb-6 text-[#4A1521] text-sm">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="italic text-[#1E1B18] mb-6 leading-relaxed font-sans text-base font-light">
                &quot;{item.quote}&quot;
              </p>
            </div>
            <div className="flex items-center gap-4 border-t border-[#EAE2DC] pt-6 mt-4">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-[50px] h-[50px] rounded-full object-cover border border-[#EAE2DC] shadow-sm"
              />
              <div>
                <h4 className="m-0 font-bold text-[#1E1B18] text-base font-sans">
                  {item.name}
                </h4>
                <span className="text-gray-400 text-xs block font-sans font-light mt-0.5">
                  {item.location}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Statistical Metrics Row (Luxury outline blocks) */}
      <div className="flex justify-around max-w-[1100px] mx-auto mt-24 py-10 border-t border-[#EAE2DC] max-md:grid max-md:grid-cols-2 max-md:gap-8 max-md:mt-16">
        <div className="flex flex-col items-center">
          <h3 className="text-4xl font-serif text-[#4A1521] font-bold m-0 max-md:text-3xl">4.9/5</h3>
          <p className="m-0 text-[#5c5450] font-sans text-xs uppercase tracking-widest font-semibold mt-2">
            {t('testimonials.rating')}
          </p>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="text-4xl font-serif text-[#4A1521] font-bold m-0 max-md:text-3xl">50K+</h3>
          <p className="m-0 text-[#5c5450] font-sans text-xs uppercase tracking-widest font-semibold mt-2">
            {t('testimonials.reviews')}
          </p>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="text-4xl font-serif text-[#4A1521] font-bold m-0 max-md:text-3xl">1M+</h3>
          <p className="m-0 text-[#5c5450] font-sans text-xs uppercase tracking-widest font-semibold mt-2">
            {t('testimonials.customers')}
          </p>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="text-4xl font-serif text-[#4A1521] font-bold m-0 max-md:text-3xl">98%</h3>
          <p className="m-0 text-[#5c5450] font-sans text-xs uppercase tracking-widest font-semibold mt-2">
            {t('testimonials.recommend')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
