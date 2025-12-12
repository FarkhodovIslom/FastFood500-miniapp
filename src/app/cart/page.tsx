'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';

export default function CartPage() {
  const { items, totalPrice, updateQuantity, removeItem, clearCart, setOrderInfo } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    comment: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const deliveryFee = totalPrice >= 100000 ? 0 : 15000;
  const finalTotal = totalPrice + deliveryFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);
    setOrderInfo(formData);

    // Simulate order submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setOrderSuccess(true);
    clearCart();
    setIsSubmitting(false);
  };

  const handleImageError = (productId: string) => {
    setImageErrors((prev) => ({ ...prev, [productId]: true }));
  };

  if (orderSuccess) {
    return (
      <div className="pt-24 pb-12 min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-custom">
            <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-[#1A1A1A] mb-4">Buyurtma qabul qilindi!</h1>
          <p className="text-gray-500 mb-8">
            Tez orada operator siz bilan bog'lanadi. Buyurtmangiz uchun rahmat!
          </p>
          <Link
            href="/menu"
            className="inline-block px-8 py-4 gradient-orange text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Menyuga qaytish
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 min-h-screen bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block px-4 py-1.5 bg-[#FFF4EC] text-[#FF6B00] text-sm font-medium rounded-full mb-3">
            Savatingiz
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4">
            Buyurtma berish
          </h1>
          <p className="text-gray-500">
            Tanlangan mahsulotlaringizni tekshiring va buyurtma bering
          </p>
        </div>

        {items.length === 0 ? (
          /* Empty Cart */
          <div className="text-center py-16 bg-white rounded-3xl shadow-md">
            <div className="w-32 h-32 bg-[#FFF4EC] rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-6xl">🛒</span>
            </div>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-3">Savat bo'sh</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Hali hech narsa tanlamagansiz. Menyudan mazali taomlarni tanlang!
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-4 gradient-orange text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <span>Menyuga o'tish</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-md">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-[#1A1A1A]">
                    Tanlangan mahsulotlar ({items.length})
                  </h2>
                  <button
                    onClick={clearCart}
                    className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
                  >
                    Hammasini o'chirish
                  </button>
                </div>

                <div className="space-y-4">
                  {items.map((item, index) => (
                    <div
                      key={item.id}
                      className={`flex gap-4 p-4 bg-[#F5F5F5] rounded-xl animate-fadeInUp stagger-${(index % 5) + 1}`}
                      style={{ opacity: 0 }}
                    >
                      {/* Product Image */}
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-xl overflow-hidden flex-shrink-0">
                        {imageErrors[item.id] ? (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FFF4EC] to-[#FFE4D1]">
                            <span className="text-3xl">{
                              item.category === 'burgers' ? '🍔' :
                              item.category === 'pizza' ? '🍕' :
                              item.category === 'chicken' ? '🍗' :
                              item.category === 'drinks' ? '🥤' :
                              item.category === 'desserts' ? '🍰' :
                              item.category === 'combo' ? '🎁' : '🍽️'
                            }</span>
                          </div>
                        ) : (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            onError={() => handleImageError(item.id)}
                          />
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-[#1A1A1A] mb-1 truncate">{item.name}</h3>
                        <p className="text-sm text-gray-500 mb-2 line-clamp-1">{item.description}</p>
                        <span className="text-[#FF6B00] font-bold">{formatPrice(item.price)}</span>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>

                        <div className="flex items-center gap-2 bg-white rounded-full p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full hover:bg-[#FFF4EC] flex items-center justify-center transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                            </svg>
                          </button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-[#FF6B00] text-white hover:bg-[#FF8C38] flex items-center justify-center transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Form */}
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-md">
                <h2 className="text-xl font-bold text-[#1A1A1A] mb-6">Yetkazib berish ma'lumotlari</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ismingiz *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Ismingizni kiriting"
                        className="w-full px-4 py-3 bg-[#F5F5F5] rounded-xl border-2 border-transparent focus:border-[#FF6B00] focus:bg-white focus:outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Telefon raqam *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="+998 90 123 45 67"
                        className="w-full px-4 py-3 bg-[#F5F5F5] rounded-xl border-2 border-transparent focus:border-[#FF6B00] focus:bg-white focus:outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Manzil *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      placeholder="To'liq manzilingizni kiriting"
                      className="w-full px-4 py-3 bg-[#F5F5F5] rounded-xl border-2 border-transparent focus:border-[#FF6B00] focus:bg-white focus:outline-none transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Izoh (ixtiyoriy)
                    </label>
                    <textarea
                      name="comment"
                      value={formData.comment}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Qo'shimcha ma'lumot yoki istaklar..."
                      className="w-full px-4 py-3 bg-[#F5F5F5] rounded-xl border-2 border-transparent focus:border-[#FF6B00] focus:bg-white focus:outline-none transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* Mobile Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="lg:hidden w-full py-4 gradient-orange text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Yuborilmoqda...</span>
                      </>
                    ) : (
                      <>
                        <span>Buyurtma berish</span>
                        <span className="font-bold">{formatPrice(finalTotal)}</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-md sticky top-28">
                <h2 className="text-xl font-bold text-[#1A1A1A] mb-6">Buyurtma xulosasi</h2>

                {/* Items Summary */}
                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-600 truncate pr-2">
                        {item.name} x{item.quantity}
                      </span>
                      <span className="font-medium text-[#1A1A1A] flex-shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Mahsulotlar</span>
                    <span className="font-medium">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Yetkazib berish</span>
                    <span className={`font-medium ${deliveryFee === 0 ? 'text-green-500' : ''}`}>
                      {deliveryFee === 0 ? 'Bepul' : formatPrice(deliveryFee)}
                    </span>
                  </div>
                  {deliveryFee > 0 && (
                    <p className="text-xs text-gray-400">
                      100,000 so'm dan yuqori buyurtmalarga bepul yetkazib berish
                    </p>
                  )}
                </div>

                <div className="border-t border-gray-100 mt-4 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-[#1A1A1A]">Jami</span>
                    <span className="text-2xl font-bold text-[#FF6B00]">{formatPrice(finalTotal)}</span>
                  </div>
                </div>

                {/* Desktop Submit Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    const form = document.querySelector('form');
                    if (form) form.requestSubmit();
                  }}
                  disabled={isSubmitting}
                  className="hidden lg:flex w-full mt-6 py-4 gradient-orange text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed items-center justify-center gap-2 btn-hover"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Yuborilmoqda...</span>
                    </>
                  ) : (
                    'Buyurtma berish'
                  )}
                </button>

                {/* Payment Methods */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-sm text-gray-500 mb-3">To'lov usullari:</p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1.5 bg-[#F5F5F5] rounded-lg text-xs font-medium">Payme</span>
                    <span className="px-3 py-1.5 bg-[#F5F5F5] rounded-lg text-xs font-medium">Click</span>
                    <span className="px-3 py-1.5 bg-[#F5F5F5] rounded-lg text-xs font-medium">Naqd</span>
                  </div>
                </div>

                {/* Support Info */}
                <div className="mt-6 p-4 bg-[#FFF4EC] rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#FF6B00] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#1A1A1A]">Yordam kerakmi?</p>
                      <a href="tel:+998901234567" className="text-[#FF6B00] font-bold">
                        +998 90 123 45 67
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
