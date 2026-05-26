// app/page.tsx
'use client';

import React, { useState } from 'react';
import { allBrandsData, Shade } from '@/data/brandsData';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Studio from '@/components/Studio';
import About from '@/components/About';
import CollectionsGrid from '@/components/CollectionsGrid';
import Values from '@/components/Values';
import Testimonials from '@/components/Testimonials';
import StoreLocator from '@/components/StoreLocator';
import Footer from '@/components/Footer';
import BasketModal from '@/components/BasketModal';

export default function Home() {
  const [activeBrand, setActiveBrand] = useState<string>('One Touch');
  
  // Set initial shade to the first shade of One Touch collection
  const [selectedShade, setSelectedShade] = useState<Shade | null>(
    allBrandsData.oneTouch.length > 0 ? allBrandsData.oneTouch[0] : null
  );
  const [isBasketOpen, setBasketOpen] = useState<boolean>(false);

  const currentShades =
    selectedShade?.collection === 'Nude' ? allBrandsData.nude : allBrandsData.oneTouch;

  const handleBrandChange = (brand: string) => {
    setActiveBrand(brand);
    if (brand !== 'Dissolvants') {
      const newShades = brand === 'Nude' ? allBrandsData.nude : allBrandsData.oneTouch;
      if (newShades.length > 0) {
        setSelectedShade(newShades[0]);
      }
    }
  };

  const handleShadeSelect = (shade: Shade) => {
    setSelectedShade(shade);
  };

  return (
    <>
      <Navbar onBasketClick={() => setBasketOpen(true)} />
      
      <main className="flex-1 w-full">
        {/* Hero Banner Section */}
        <Hero
          currentShade={selectedShade || allBrandsData.oneTouch[0]}
          activeBrand={activeBrand}
          onBrandChange={handleBrandChange}
          dissolvantImages={allBrandsData.dissolvant}
        />

        {/* Try-On Picker Section */}
        {selectedShade && (
          <Studio
            shades={currentShades}
            selectedShade={selectedShade}
            onShadeSelect={handleShadeSelect}
          />
        )}

        {/* Corporate Showcase About Sections */}
        <About />

        {/* Catalog Collections Section */}
        <CollectionsGrid />

        {/* Brand Key Values Section */}
        <Values />

        {/* Customer Feedbacks Reviews Section */}
        <Testimonials />

        {/* Boutiques and locator Section */}
        <StoreLocator />
      </main>

      <Footer />

      {/* Slide-out Shopping Cart Overlay */}
      <BasketModal
        isOpen={isBasketOpen}
        onClose={() => setBasketOpen(false)}
      />
    </>
  );
}
