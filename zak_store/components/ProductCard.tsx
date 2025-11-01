"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data";
import { addToCart } from "@/lib/cart";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product.id);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link href={`/product/${product.id}`}>
        <div className="relative h-64 w-full overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.nameAr}
            fill
            className="object-cover hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>
      
      <div className="p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-primary-600 transition-colors">
            {product.nameAr}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.descriptionAr}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {product.categoryAr}
          </span>
          {product.inStock ? (
            <span className="text-xs text-green-600 font-medium">متوفر</span>
          ) : (
            <span className="text-xs text-red-600 font-medium">غير متوفر</span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary-600">
            {product.price.toLocaleString('ar-DZ')} دج
          </span>
          
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock || isAdding}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              product.inStock
                ? isAdding
                  ? 'bg-green-500 text-white'
                  : 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isAdding ? '✓ تمت الإضافة' : 'أضف للسلة'}
          </button>
        </div>
      </div>
    </div>
  );
}
