'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addItem, items, updateQuantity } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [imageError, setImageError] = useState(false);

  const cartItem = items.find(item => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem(product);
    setTimeout(() => setIsAdding(false), 300);
  };

  const handleIncrement = () => {
    updateQuantity(product.id, quantity + 1);
  };

  const handleDecrement = () => {
    updateQuantity(product.id, quantity - 1);
  };

  return (
    <div
      className={`bg-white rounded-2xl overflow-hidden shadow-md card-hover animate-fadeInUp stagger-${(index % 5) + 1}`}
      style={{ opacity: 0 }}
    >
      {/* Image Container */}
      <div className="relative h-48 sm:h-56 bg-[#F5F5F5] overflow-hidden group">
        {imageError ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FFF4EC] to-[#FFE4D1]">
            <span className="text-6xl">{
              product.category === 'burgers' ? '🍔' :
              product.category === 'pizza' ? '🍕' :
              product.category === 'chicken' ? '🍗' :
              product.category === 'drinks' ? '🥤' :
              product.category === 'desserts' ? '🍰' :
              product.category === 'combo' ? '🎁' : '🍽️'
            }</span>
          </div>
        ) : (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            onError={() => setImageError(true)}
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isPopular && (
            <span className="px-3 py-1 bg-[#FF6B00] text-white text-xs font-semibold rounded-full shadow-md">
              Mashhur
            </span>
          )}
          {product.isNew && (
            <span className="px-3 py-1 bg-[#1A1A1A] text-white text-xs font-semibold rounded-full shadow-md">
              Yangi
            </span>
          )}
        </div>

        {/* Rating */}
        {product.rating && (
          <div className="absolute top-3 right-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full flex items-center gap-1 shadow-md">
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-medium text-[#1A1A1A]">{product.rating}</span>
          </div>
        )}

        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          {quantity === 0 ? (
            <button
              onClick={handleAddToCart}
              className={`px-6 py-3 bg-white text-[#FF6B00] font-semibold rounded-full transform transition-all duration-300 hover:bg-[#FF6B00] hover:text-white ${
                isAdding ? 'scale-95' : 'scale-100'
              }`}
            >
              Qo'shish
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-white rounded-full px-2 py-1">
              <button
                onClick={handleDecrement}
                className="w-10 h-10 rounded-full bg-[#F5F5F5] hover:bg-[#FF6B00] hover:text-white flex items-center justify-center transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <span className="w-8 text-center font-bold text-[#1A1A1A]">{quantity}</span>
              <button
                onClick={handleIncrement}
                className="w-10 h-10 rounded-full bg-[#FF6B00] text-white hover:bg-[#FF8C38] flex items-center justify-center transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2 min-h-[40px]">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-[#FF6B00]">
            {formatPrice(product.price)}
          </span>

          {/* Mobile Add Button */}
          <div className="sm:hidden">
            {quantity === 0 ? (
              <button
                onClick={handleAddToCart}
                className={`w-10 h-10 gradient-orange rounded-full flex items-center justify-center text-white shadow-md transition-transform duration-300 ${
                  isAdding ? 'scale-90' : 'scale-100'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            ) : (
              <div className="flex items-center gap-1 bg-[#F5F5F5] rounded-full p-1">
                <button
                  onClick={handleDecrement}
                  className="w-8 h-8 rounded-full hover:bg-[#FF6B00] hover:text-white flex items-center justify-center transition-colors duration-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <span className="w-6 text-center font-bold text-[#1A1A1A] text-sm">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="w-8 h-8 rounded-full bg-[#FF6B00] text-white hover:bg-[#FF8C38] flex items-center justify-center transition-colors duration-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
