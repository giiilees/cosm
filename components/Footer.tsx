// components/Footer.tsx
'use client';

import React from 'react';
import { FiInstagram, FiFacebook, FiMapPin } from 'react-icons/fi';
import { FaTiktok } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const handleCTAClick = () => {
    const element = document.getElementById('try-on');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="footer" className="bg-[#F5EFEB] text-[#5c5450] text-left border-t border-[#EAE2DC]">
      {/* Call To Action Row */}
      <div className="text-center py-20 px-[8%] border-b border-[#EAE2DC] max-md:py-12 max-md:px-[5%]">
        <p className="text-2xl mb-8 font-serif italic text-[#4A1521] max-w-[650px] mx-auto leading-relaxed max-md:text-lg">
          {t('footer.ctaText')}
        </p>
        <button
          onClick={handleCTAClick}
          className="py-4 px-10 border-none rounded-full bg-[#4A1521] text-white text-xs font-bold tracking-widest uppercase cursor-pointer transition-all duration-300 hover:bg-[#5C1D24] hover:scale-105 hover:shadow-[0_6px_20px_rgba(74,21,33,0.3)] active:scale-98"
        >
          {t('footer.ctaBtn')}
        </button>
      </div>

      {/* Main Footer Container */}
      <footer className="py-20 px-[8%] pb-8 max-md:py-12 max-md:pb-4 max-md:px-[5%]">
        {/* Brand columns */}
        <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-16 mb-16 max-md:grid-cols-1 max-md:text-center max-md:gap-10">
          {/* Logo and descriptions */}
          <div className="flex flex-col gap-6 text-left max-md:text-center max-md:items-center">
            <img
              src="/assets/brand/black4k.webp"
              alt="logo"
              onError={(e) => {
                e.currentTarget.src = `/assets/brand/logo.png`;
              }}
              className="h-16 w-auto object-contain self-start max-md:self-center"
            />
            <p className="leading-relaxed max-w-[320px] mb-2 text-sm font-sans font-light text-[#5c5450]/80">
              {t('footer.brandDesc')}
            </p>
            <div className="text-sm font-sans font-light flex flex-col gap-3">
              <p>Email: contact@msdi.dz</p>
              <p className="leading-relaxed">{t('footer.phone')}</p>
              <p>{t('footer.address')}</p>
              <p>
                <a
                  href="https://maps.app.goo.gl/LCMMLEqF2A36SbR2A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#4A1521] transition-colors duration-200 inline-flex items-center gap-2 mt-1"
                >
                  <FiMapPin className="text-[#4A1521] text-base" />
                  <span className="underline decoration-[#4A1521] underline-offset-4">{t('footer.location')}</span>
                </a>
              </p>
            </div>

            {/* Social channels */}
            <div className="flex gap-4 text-xl max-md:justify-center mt-3">
              <a
                href="https://www.instagram.com/isabelledupont.algerie/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 border border-[#EAE2DC] rounded-full transition-all duration-300 hover:bg-[#4A1521] hover:border-[#4A1521] hover:text-white text-[#5c5450]"
              >
                <FiInstagram />
              </a>
              <a
                href="https://www.facebook.com/people/Isabelle-Dupont-Alg%C3%A9rie/61583468726398/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 border border-[#EAE2DC] rounded-full transition-all duration-300 hover:bg-[#4A1521] hover:border-[#4A1521] hover:text-white text-[#5c5450]"
              >
                <FiFacebook />
              </a>
              <a
                href="https://www.tiktok.com/@isabelledupontalgerie"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 border border-[#EAE2DC] rounded-full transition-all duration-300 hover:bg-[#4A1521] hover:border-[#4A1521] hover:text-white text-[#5c5450]"
              >
                <FaTiktok />
              </a>
            </div>
          </div>

          {/* Boutique Navigation List */}
          <div>
            <h4 className="text-[#1E1B18] font-bold uppercase text-xs mb-6 tracking-widest font-sans">
              {t('footer.shop')}
            </h4>
            <ul className="list-none p-0 flex flex-col gap-3 font-sans font-light">
              <li>
                <a className="no-underline text-[#5c5450] hover:text-[#4A1521] transition-colors duration-200 cursor-pointer text-sm">
                  {t('footer.links.all_shades')}
                </a>
              </li>
              <li>
                <a className="no-underline text-[#5c5450] hover:text-[#4A1521] transition-colors duration-200 cursor-pointer text-sm">
                  {t('footer.links.new')}
                </a>
              </li>
              <li>
                <a className="no-underline text-[#5c5450] hover:text-[#4A1521] transition-colors duration-200 cursor-pointer text-sm">
                  {t('footer.links.best')}
                </a>
              </li>
              <li>
                <a className="no-underline text-[#5c5450] hover:text-[#4A1521] transition-colors duration-200 cursor-pointer text-sm">
                  {t('footer.links.gift')}
                </a>
              </li>
            </ul>
          </div>

          {/* Support Info Navigation List */}
          <div>
            <h4 className="text-[#1E1B18] font-bold uppercase text-xs mb-6 tracking-widest font-sans">
              {t('footer.support')}
            </h4>
            <ul className="list-none p-0 flex flex-col gap-3 font-sans font-light">
              <li>
                <a className="no-underline text-[#5c5450] hover:text-[#4A1521] transition-colors duration-200 cursor-pointer text-sm">
                  {t('footer.links.contact')}
                </a>
              </li>
              <li>
                <a className="no-underline text-[#5c5450] hover:text-[#4A1521] transition-colors duration-200 cursor-pointer text-sm">
                  {t('footer.links.shipping')}
                </a>
              </li>
              <li>
                <a className="no-underline text-[#5c5450] hover:text-[#4A1521] transition-colors duration-200 cursor-pointer text-sm">
                  {t('footer.links.returns')}
                </a>
              </li>
              <li>
                <a className="no-underline text-[#5c5450] hover:text-[#4A1521] transition-colors duration-200 cursor-pointer text-sm">
                  {t('footer.links.faq')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyrights and Terms */}
        <div className="flex justify-between items-center pt-8 border-t border-[#EAE2DC] text-xs text-[#8a7f7a] max-md:flex-col max-md:gap-4 max-md:text-center">
          <p className="font-sans font-light">{t('footer.rights')}</p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
