'use client';

import React from 'react';
import MainProductPage from './mainProduct/pages/MainProductPage';
import FeaturedProducts from './featuredProduct/components/FeaturedProducts';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <MainProductPage />
      <FeaturedProducts />
    </div>
  );
}
