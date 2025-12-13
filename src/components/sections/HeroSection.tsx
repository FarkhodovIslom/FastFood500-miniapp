'use client';

import React, { useState, useEffect } from 'react';
import NextImage from 'next/image';
import { promotions } from '@/data/products';
import PromotionCard from '@/components/ui/PromotionCard';

const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % promotions.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + promotions.length) % promotions.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % promotions.length);
  };

  return (
    <section className="relative pt-20 sm:pt-24 pb-8 sm:pb-12 overflow-hidden bg-[#FFF4EC]">
      {/* Background Pattern Removed for Banners */}


      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Slider Container */}
        <div className="relative">
          {/* Slides */}
          <div className="relative overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {promotions.map((promotion, index) => (
                <div key={promotion.id} className="w-full flex-shrink-0">
                  <PromotionCard
                    promotion={promotion}
                    isActive={index === activeIndex}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 z-10"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6 text-[#1A1A1A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 z-10"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6 text-[#1A1A1A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {promotions.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${index === activeIndex
                  ? 'w-8 h-3 bg-[#FF6B00]'
                  : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 sm:mt-12">
          {[
            { image: '/images/feature-delivery.png', title: 'Tez yetkazib berish', desc: '30 daqiqada' },
            { image: '/images/feature-quality.png', title: 'Yuqori sifat', desc: 'Yangi mahsulotlar' },
            { image: '/images/feature-low-price.png', title: 'Arzon narxlar', desc: 'Eng yaxshi takliflar' },
            { image: '/images/feature-bonus.png', title: 'Bonuslar', desc: 'Har buyurtmada' }
          ].map((feature, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-4 sm:p-6 shadow-md card-hover animate-fadeInUp stagger-${index + 1}`}
              style={{ opacity: 0 }}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FFF4EC] rounded-full flex items-center justify-center mb-4 mx-auto sm:mx-0">
                <div className="relative w-12 h-12 sm:w-14 sm:h-14">
                  <NextImage
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <h3 className="font-bold text-[#1A1A1A] mb-1 text-center sm:text-left">{feature.title}</h3>
              <p className="text-sm text-gray-500 text-center sm:text-left">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
