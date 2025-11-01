"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";
import { addToCart } from "@/lib/cart";
import { useState } from "react";

export default function ProductPage() {
  const params = useParams();
  const productId = parseInt(params.id as string);
  const product = products.find((p) => p.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">المنتج غير موجود</h1>
        <Link href="/products" className="text-primary-600 hover:text-primary-700 font-medium">
          العودة إلى المنتجات
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product.id, quantity);
    setTimeout(() => setIsAdding(false), 1500);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-12">
      <nav className="mb-8 text-sm text-gray-600">
        <Link href="/" className="hover:text-primary-600">الرئيسية</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-primary-600">المنتجات</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800">{product.nameAr}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="relative h-96 lg:h-[600px] rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.nameAr}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="inline-block text-sm text-primary-600 font-medium bg-primary-50 px-3 py-1 rounded-full mb-4 w-fit">
            {product.categoryAr}
          </span>
          
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {product.nameAr}
          </h1>
          
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            {product.descriptionAr}
          </p>

          <div className="mb-6">
            {product.inStock ? (
              <span className="inline-flex items-center gap-2 text-green-600 font-medium">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                متوفر في المخزون
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 text-red-600 font-medium">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                غير متوفر حالياً
              </span>
            )}
          </div>

          <div className="text-5xl font-bold text-primary-600 mb-8">
            {product.price.toLocaleString('ar-DZ')} دج
          </div>

          <div className="flex items-center gap-4 mb-8">
            <label className="text-gray-700 font-medium">الكمية:</label>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                -
              </button>
              <span className="px-6 py-2 font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || isAdding}
              className={`flex-1 py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                product.inStock
                  ? isAdding
                    ? 'bg-green-500 text-white'
                    : 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isAdding ? '✓ تمت الإضافة للسلة' : 'أضف إلى السلة'}
            </button>
            
            <Link
              href="/cart"
              className="px-8 py-4 border-2 border-primary-600 text-primary-600 rounded-lg font-bold text-lg hover:bg-primary-50 transition-colors"
            >
              السلة
            </Link>
          </div>

          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="font-bold text-gray-800 mb-3">معلومات التوصيل</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                التوصيل لجميع ولايات الجزائر
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                التوصيل في 24-48 ساعة
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                الدفع عند الاستلام
              </li>
            </ul>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-8">منتجات مشابهة</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <Link key={p.id} href={`/product/${p.id}`} className="group">
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={p.image}
                      alt={p.nameAr}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-primary-600 transition-colors">
                      {p.nameAr}
                    </h3>
                    <span className="text-2xl font-bold text-primary-600">
                      {p.price.toLocaleString('ar-DZ')} دج
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
