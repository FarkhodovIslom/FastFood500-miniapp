'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Promotion } from '@/types';

interface PromotionCardProps {
  promotion: Promotion;
  isActive?: boolean;
}

const PromotionCard: React.FC<PromotionCardProps> = ({ promotion, isActive = false }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`relative w-full h-[400px] sm:h-[500px] rounded-3xl overflow-hidden transition-all duration-500 ${
        isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-50'
      }`}
    >
      {/* Background Image */}
      {imageError ? (
        <div className="absolute inset-0 gradient-orange" />
      ) : (
        <Image
          src={promotion.image}
          alt={promotion.title}
          fill
          className="object-cover"
          onError={() => setImageError(true)}
        />
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
        {/* Discount Badge */}
        <div className="absolute top-6 right-6 sm:top-10 sm:right-10">
          <div className="relative">
            <div className="w-20 h-20 sm:w-24 sm:h-24 gradient-orange rounded-full flex items-center justify-center animate-pulse-custom">
              <span className="text-white text-2xl sm:text-3xl font-bold">
                {promotion.discount}
              </span>
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-lg">🔥</span>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="max-w-lg">
          <span className="inline-block px-4 py-1.5 bg-[#FF6B00]/20 backdrop-blur-sm text-[#FF6B00] text-sm font-medium rounded-full mb-4">
            Maxsus taklif
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
            {promotion.title}
          </h2>
          <p className="text-gray-200 text-base sm:text-lg mb-6 line-clamp-2">
            {promotion.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button className="px-8 py-3 gradient-orange text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 btn-hover">
              Buyurtma berish
            </button>
            <div className="flex items-center gap-2 text-white/80">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm">
                {promotion.validUntil} gacha
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromotionCard;
