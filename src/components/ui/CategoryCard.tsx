'use client';

import React from 'react';
import Link from 'next/link';
import { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, index = 0 }) => {
  return (
    <Link
      href={`/menu?category=${category.id}`}
      className={`group block animate-fadeInUp stagger-${(index % 5) + 1}`}
      style={{ opacity: 0 }}
    >
      <div className="relative bg-white rounded-2xl p-6 shadow-md card-hover overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFF4EC] rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:scale-150 transition-transform duration-500" />

        {/* Icon */}
        <div className="relative z-10 w-16 h-16 bg-[#FFF4EC] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#FF6B00] transition-all duration-300">
          <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
            {category.icon}
          </span>
        </div>

        {/* Content */}
        <h3 className="relative z-10 text-lg font-bold text-[#1A1A1A] mb-1 group-hover:text-[#FF6B00] transition-colors duration-300">
          {category.name}
        </h3>
        <p className="relative z-10 text-sm text-gray-500 line-clamp-2">
          {category.description}
        </p>

        {/* Arrow */}
        <div className="absolute bottom-4 right-4 w-8 h-8 bg-[#F5F5F5] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
          <svg className="w-4 h-4 text-[#FF6B00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
