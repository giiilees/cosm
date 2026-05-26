// components/BasketModal.tsx
'use client';

import React, { useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { useBasket } from '../context/BasketContext';
import { useLanguage } from '../context/LanguageContext';

interface BasketModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BasketModal: React.FC<BasketModalProps> = ({ isOpen, onClose }) => {
  const { basketItems, updateQuantity, clearBasket } = useBasket();
  const { t } = useLanguage();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!isOpen || !mounted) return null;

  const totalItems = basketItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleWhatsAppOrder = () => {
    const message = basketItems
      .map((item) => `${item.name} (x${item.quantity})`)
      .join(', ');
    const whatsappUrl = `https://wa.me/213561905689?text=I'd like to order: ${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, '_blank');
    clearBasket();
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 w-full h-full bg-black/70 flex justify-center items-center z-[2000] p-4">
      <div className="bg-white p-8 rounded-[15px] shadow-[0_5px_25px_rgba(0,0,0,0.15)] w-[90%] max-w-[500px] text-left max-md:p-5">
        <h2 className="font-serif text-3xl mb-5 text-center max-md:text-2xl text-black">
          {t('basket.title')}
        </h2>
        <p className="text-center mb-5 text-gray-600">
          {t('basket.total')}: {totalItems}
        </p>

        {basketItems.length === 0 ? (
          <p className="text-center text-gray-500 mb-5">{t('basket.empty')}</p>
        ) : (
          <div className="max-h-[300px] overflow-y-auto mb-5 pr-2">
            {basketItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center mb-4 text-lg border-b border-gray-100 pb-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-4 h-4 rounded-full border border-gray-200"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-black text-base font-medium">{item.name}</span>
                </div>
                <div className="flex items-center">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="bg-[#f5f5f5] text-black border border-[#e0e0e0] rounded-full w-[30px] h-[30px] text-lg cursor-pointer transition-colors duration-200 hover:bg-[#e0e0e0] flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="mx-4 font-semibold text-black text-base">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="bg-[#f5f5f5] text-black border border-[#e0e0e0] rounded-full w-[30px] h-[30px] text-lg cursor-pointer transition-colors duration-200 hover:bg-[#e0e0e0] flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={handleWhatsAppOrder}
              className="w-full p-3 mt-4 rounded-lg border-none text-base font-bold cursor-pointer transition-all duration-300 bg-[#1a1a1a] text-white hover:bg-[#333] active:translate-y-[1px]"
            >
              {t('basket.order')}
            </button>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full p-3 rounded-lg border-none text-base font-semibold cursor-pointer transition-all duration-300 bg-[#f5f5f5] text-[#1a1a1a] hover:bg-[#e0e0e0] active:translate-y-[1px]"
        >
          {t('basket.close')}
        </button>
      </div>
    </div>,
    document.body
  );
};

export default BasketModal;
