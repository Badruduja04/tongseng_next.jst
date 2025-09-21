'use client';

import { useState } from 'react';
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  unit: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  image: string;
}

interface Category {
  id: number;
  name: string;
  icon: string;
  active: boolean;
}

const categories: Category[] = [
  {
    id: 1,
    name: "Vitamin & Suplemen",
    icon: "💊",
    active: true
  },
  {
    id: 2,
    name: "Kecantikan & Perawatan Diri",
    icon: "💄",
    active: false
  },
  {
    id: 3,
    name: "Kesehatan Seksual",
    icon: "❤️",
    active: false
  }
];

const products: Product[] = [
  {
    id: 1,
    name: "Iberet Folic-500 10 Tablet",
    unit: "Per Strip",
    price: 48900,
    image: "/api/placeholder/200/200"
  },
  {
    id: 2,
    name: "Imboost Force 10 Kaplet + Vaksinasi...",
    unit: "Per Piece",
    price: 80000,
    originalPrice: 530500,
    discount: "Hemat Rp60.000",
    image: "/api/placeholder/200/200"
  },
  {
    id: 3,
    name: "Imboost Force 10 Kaplet",
    unit: "Per Piece",
    price: 90500,
    image: "/api/placeholder/200/200"
  },
  {
    id: 4,
    name: "Astria 4 mg 4 Kapsul",
    unit: "Per Piece",
    price: 40000,
    image: "/api/placeholder/200/200"
  }
];

export default function PharmacySection() {
  const [activeCategory, setActiveCategory] = useState(1);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-white via-lilac-50 to-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Beli Obat & Suplemen Kesehatan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dapatkan obat dan suplemen kesehatan berkualitas dengan harga terbaik
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                category.active && activeCategory === category.id
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-600 border border-purple-200'
              }`}
            >
              <span className="mr-2 text-lg">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* See All Categories Link */}
        <div className="text-center mb-8">
          <Link
            href="/pharmacy/categories"
            className="inline-flex items-center text-purple-600 hover:text-purple-700 font-semibold text-lg transition-colors group"
          >
            Lihat Semua Kategori Obat
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-purple-200 transition-all duration-300 border border-purple-100 hover:border-purple-300 hover:scale-105 group"
            >
              <div className="text-center">
                {/* Product Image */}
                <div className="w-32 h-32 mx-auto mb-4 bg-purple-50 rounded-lg flex items-center justify-center">
                  <span className="text-4xl">💊</span>
                </div>

                {/* Product Info */}
                <h3 className="text-gray-800 font-semibold text-sm mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                  {product.name}
                </h3>
                
                <p className="text-gray-500 text-xs mb-3">{product.unit}</p>

                {/* Discount Badge */}
                {product.discount && (
                  <div className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full mb-3 inline-block">
                    {product.discount}
                  </div>
                )}

                {/* Price */}
                <div className="mb-4">
                  {product.originalPrice && (
                    <p className="text-gray-400 text-sm line-through mb-1">
                      {formatPrice(product.originalPrice)}
                    </p>
                  )}
                  <p className="text-purple-600 font-bold text-lg">
                    {formatPrice(product.price)}
                  </p>
                </div>

                {/* Buy Button */}
                <button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105">
                  Beli Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
