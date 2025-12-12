'use client';

import React from 'react';
import Link from 'next/link';
import { categories, getPopularProducts } from '@/data/products';
import CategoryCard from '@/components/ui/CategoryCard';
import ProductCard from '@/components/ui/ProductCard';

const MenuPreview: React.FC = () => {
  const popularProducts = getPopularProducts().slice(0, 4);

  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Categories */}
        <div className="mb-16 sm:mb-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="inline-block px-4 py-1.5 bg-[#FFF4EC] text-[#FF6B00] text-sm font-medium rounded-full mb-3">
                Kategoriyalar
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
                Nimani xohlaysiz?
              </h2>
            </div>
            <Link
              href="/menu"
              className="hidden sm:flex items-center gap-2 text-[#FF6B00] font-medium hover:gap-3 transition-all duration-300"
            >
              Barchasi
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>

          <Link
            href="/menu"
            className="flex sm:hidden items-center justify-center gap-2 text-[#FF6B00] font-medium mt-6"
          >
            Barcha kategoriyalar
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Popular Products */}
        <div>
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="inline-block px-4 py-1.5 bg-[#FFF4EC] text-[#FF6B00] text-sm font-medium rounded-full mb-3">
                Eng ko'p sotilgan
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
                Mashhur taomlar
              </h2>
            </div>
            <Link
              href="/menu"
              className="hidden sm:flex items-center gap-2 text-[#FF6B00] font-medium hover:gap-3 transition-all duration-300"
            >
              Barchasi
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <Link
            href="/menu"
            className="flex sm:hidden items-center justify-center gap-2 text-[#FF6B00] font-medium mt-6"
          >
            Barcha taomlar
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
