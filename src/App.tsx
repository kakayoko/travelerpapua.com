/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PackageList } from './components/PackageList';
import { RecommendationsSection } from './components/RecommendationsSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { AboutUsSection } from './components/AboutUsSection';
import { CityTourModal } from './components/CityTourModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('travelerspapua_lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) {
      console.error(e);
    }
    return 'id';
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isCityTourModalOpen, setIsCityTourModalOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem('travelerspapua_lang', lang);
    } catch (e) {
      console.error(e);
    }
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    const targetElement = document.getElementById('paket-wisata');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-teal-500 selection:text-white">
      {/* Top Bar Navigation */}
      <Navbar
        lang={lang}
        onToggleLang={toggleLanguage}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          lang={lang}
          onSelectCategory={handleSelectCategory}
        />

        {/* Featured Packages Section */}
        <PackageList
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenCityTourDoc={() => setIsCityTourModalOpen(true)}
        />

        {/* Information & Recommended Spots in Sorong */}
        <RecommendationsSection lang={lang} />

        {/* Photo Gallery & Documentation Slider */}
        <GallerySection lang={lang} />

        {/* Customer Reviews & Feedback Form */}
        <ReviewsSection lang={lang} />

        {/* About Us & Guide Profiles */}
        <AboutUsSection lang={lang} />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp lang={lang} />

      {/* City Tour Itinerary Doc Modal */}
      <CityTourModal
        isOpen={isCityTourModalOpen}
        onClose={() => setIsCityTourModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
