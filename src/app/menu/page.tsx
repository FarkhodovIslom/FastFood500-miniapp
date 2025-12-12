'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { categories, products, getProductsByCategory } from '@/data/products';
import ProductCard from '@/components/ui/ProductCard';

function MenuContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let result = activeCategory === 'all' ? products : getProductsByCategory(activeCategory);

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
      );
    }

    return result;
  }, [activeCategory, searchQuery]);

  const activeTab = categories.find((c) => c.id === activeCategory);

  return (
    <>
      {/* Page Header */}
      <div className="text-center mb-8 sm:mb-12">
        <span className="inline-block px-4 py-1.5 bg-[#FFF4EC] text-[#FF6B00] text-sm font-medium rounded-full mb-3">
          Bizning menyu
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4">
          Mazali taomlar
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Eng yangi ingredientlardan tayyorlangan mazali taomlarimizni tanlang
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Taom qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 pl-14 bg-white rounded-2xl shadow-md border-2 border-transparent focus:border-[#FF6B00] focus:outline-none transition-all duration-300"
          />
          <svg
            className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-8 sm:mb-12">
        <div className="flex overflow-x-auto gap-3 pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
          <button
            onClick={() => setActiveCategory('all')}
            className={`flex-shrink-0 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              activeCategory === 'all'
                ? 'gradient-orange text-white shadow-lg'
                : 'bg-white text-[#1A1A1A] hover:bg-[#FFF4EC] shadow-md'
            }`}
          >
            <span className="mr-2">🍽️</span>
            Barchasi
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex-shrink-0 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'gradient-orange text-white shadow-lg'
                  : 'bg-white text-[#1A1A1A] hover:bg-[#FFF4EC] shadow-md'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Category Info */}
      {activeTab && (
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-md animate-fadeInUp">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#FFF4EC] rounded-2xl flex items-center justify-center">
              <span className="text-4xl">{activeTab.icon}</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A]">{activeTab.name}</h2>
              <p className="text-gray-500">{activeTab.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <>
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-500">
              <span className="font-semibold text-[#1A1A1A]">{filteredProducts.length}</span> ta mahsulot topildi
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-[#FFF4EC] rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">🔍</span>
          </div>
          <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Hech narsa topilmadi</h3>
          <p className="text-gray-500 mb-6">
            &quot;{searchQuery}&quot; bo&apos;yicha hech qanday mahsulot topilmadi
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="px-6 py-3 gradient-orange text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Barcha mahsulotlarni ko&apos;rish
          </button>
        </div>
      )}
    </>
  );
}

function MenuLoading() {
  return (
    <div className="animate-pulse">
      <div className="text-center mb-8 sm:mb-12">
        <div className="h-6 w-32 bg-gray-200 rounded-full mx-auto mb-3" />
        <div className="h-12 w-64 bg-gray-200 rounded-lg mx-auto mb-4" />
        <div className="h-4 w-96 bg-gray-200 rounded mx-auto" />
      </div>
      <div className="max-w-xl mx-auto mb-8">
        <div className="h-14 bg-gray-200 rounded-2xl" />
      </div>
      <div className="flex justify-center gap-3 mb-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-12 w-28 bg-gray-200 rounded-full" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="bg-gray-200 rounded-2xl h-80" />
        ))}
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className="pt-24 pb-12 min-h-screen bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<MenuLoading />}>
          <MenuContent />
        </Suspense>
      </div>
    </div>
  );
}
