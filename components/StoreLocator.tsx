// components/StoreLocator.tsx
'use client';

import React from 'react';
import { IoLocationOutline, IoCallOutline, IoTimeOutline } from 'react-icons/io5';
import { useLanguage } from '../context/LanguageContext';

const stores = [
  {
    city: 'Habitat Isabelle Dupont',
    address: 'Habitat, Tizi Ouzou, Algérie',
    phone: '0561 90 56 89 / 0770 51 11 12',
    hours: 'Mon-Sat: 9am-5pm',
  },
];

export const StoreLocator: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="stores" className="py-24 px-[8%] bg-[#1E1B18] text-[#F5EFEB]">
      {/* Header */}
      <div className="text-center mb-20 max-md:mb-12">
        <h2 className="text-6xl font-serif font-bold text-white max-md:text-4xl">
          {t('store.title')}
        </h2>
        <p className="text-lg text-[#a0a0a0] mt-3 font-sans font-light max-md:text-base max-w-[600px] mx-auto leading-relaxed">
          {t('store.subtitle')}
        </p>
      </div>

      {/* Grid wrapper */}
      <div className="grid grid-cols-[1.2fr_1fr] gap-16 items-center max-w-[1300px] mx-auto max-md:grid-cols-1 max-md:gap-10">
        {/* Map iframe Container with premium smooth borders */}
        <div className="bg-[#2A2522] rounded-[32px] p-0 flex flex-col items-center justify-center h-full min-h-[420px] overflow-hidden max-md:min-h-[300px] max-md:h-[300px] shadow-2xl border border-white/5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20434.364361933832!2d2.2576915!3d49.8734393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e78648d8934aab%3A0x31b8d1b344339516!2sHabitat%20Isabelle%20Dupont!5e0!3m2!1sen!2sus!4v1633022555555!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            title="Habitat Isabelle Dupont Location"
            className="w-full h-full grayscale-[90%] invert-[90%] contrast-[110%] opacity-85 hover:grayscale-0 hover:invert-0 hover:opacity-100 transition-all duration-700"
          ></iframe>
        </div>

        {/* Addresses details */}
        <div className="flex flex-col gap-6 w-full text-left">
          {stores.map((store) => (
            <div
              key={store.city}
              className="bg-[#2A2522] p-10 rounded-[28px] border border-white/5 shadow-xl hover:border-white/10 transition-all duration-300"
            >
              <h3 className="flex items-center gap-3.5 text-2xl mb-8 text-white font-serif font-bold">
                <IoLocationOutline className="text-[#4A1521] text-3xl" />
                <span>{store.city}</span>
              </h3>
              
              <div className="flex flex-col gap-5 text-[#a0a0a0] font-sans font-light text-base">
                <p className="flex items-start gap-4 leading-relaxed">
                  <IoLocationOutline className="text-gray-400 flex-shrink-0 text-xl mt-0.5" />
                  <a
                    href="https://maps.app.goo.gl/LCMMLEqF2A36SbR2A"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-200"
                  >
                    {store.address}
                  </a>
                </p>
                
                <p className="flex items-center gap-4 leading-relaxed">
                  <IoCallOutline className="text-gray-400 flex-shrink-0 text-xl" />
                  <span>{store.phone}</span>
                </p>
                
                <p className="flex items-center gap-4 leading-relaxed">
                  <IoTimeOutline className="text-gray-400 flex-shrink-0 text-xl" />
                  <span>{store.hours}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreLocator;
