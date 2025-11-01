"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCart, clearCart } from "@/lib/cart";
import { products, wilayas } from "@/lib/data";

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<Array<{ productId: number; quantity: number }>>([]);
  const [selectedWilaya, setSelectedWilaya] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  const cartProducts = cartItems.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return { ...item, product };
  }).filter((item) => item.product);

  const subtotal = cartProducts.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  const selectedWilayaData = wilayas.find((w) => w.id === parseInt(selectedWilaya));
  const shippingCost = selectedWilayaData?.shippingCost || 0;
  const total = subtotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setOrderComplete(true);
      clearCart();
    }, 2000);
  };

  if (cartItems.length === 0 && !orderComplete) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">سلة التسوق فارغة</h1>
          <p className="text-gray-600 mb-8">لا يمكنك إتمام الطلب بدون منتجات</p>
          <Link
            href="/products"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors"
          >
            تصفح المنتجات
          </Link>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">تم استلام طلبك بنجاح!</h1>
            <p className="text-xl text-gray-600 mb-8">
              شكراً لك على طلبك من ZAK STORE
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">تفاصيل الطلب</h2>
            <div className="space-y-3 text-right">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600">الاسم الكامل:</span>
                <span className="font-medium">{formData.fullName}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600">رقم الهاتف:</span>
                <span className="font-medium" dir="ltr">{formData.phone}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600">الولاية:</span>
                <span className="font-medium">{selectedWilayaData?.nameAr}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600">العنوان:</span>
                <span className="font-medium">{formData.address}</span>
              </div>
              <div className="flex justify-between pt-4">
                <span className="text-xl font-bold">المجموع الكلي:</span>
                <span className="text-xl font-bold text-primary-600">
                  {total.toLocaleString('ar-DZ')} دج
                </span>
              </div>
            </div>
          </div>

          <div className="bg-primary-50 rounded-lg p-6 mb-8">
            <p className="text-gray-700 mb-2">
              سيتم التواصل معك قريباً لتأكيد الطلب
            </p>
            <p className="text-gray-700">
              سيصلك طلبك خلال 24-48 ساعة
            </p>
          </div>

          <Link
            href="/"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors"
          >
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">إتمام الطلب</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">معلومات التوصيل</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  الاسم الكامل <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  رقم الهاتف <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="0XXX XXX XXX"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  الولاية <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={selectedWilaya}
                  onChange={(e) => setSelectedWilaya(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">اختر الولاية</option>
                  {wilayas.map((wilaya) => (
                    <option key={wilaya.id} value={wilaya.id}>
                      {wilaya.nameAr} - {wilaya.shippingCost} دج
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  العنوان الكامل <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="أدخل عنوانك الكامل (الشارع، الحي، البلدية...)"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  ملاحظات إضافية (اختياري)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="أي ملاحظات خاصة بالطلب..."
                />
              </div>
            </div>

            <div className="mt-6 p-4 bg-primary-50 rounded-lg">
              <h3 className="font-bold text-gray-800 mb-2">طريقة الدفع</h3>
              <div className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="font-medium">الدفع عند الاستلام</span>
              </div>
            </div>
          </form>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">ملخص الطلب</h2>

            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
              {cartProducts.map((item) => (
                <div key={item.productId} className="flex gap-3">
                  <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={item.product!.image}
                      alt={item.product!.nameAr}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="font-medium text-gray-800 text-sm">{item.product!.nameAr}</p>
                    <p className="text-sm text-gray-500">الكمية: {item.quantity}</p>
                    <p className="text-sm font-bold text-primary-600">
                      {(item.product!.price * item.quantity).toLocaleString('ar-DZ')} دج
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t pt-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي</span>
                <span className="font-medium">{subtotal.toLocaleString('ar-DZ')} دج</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>تكلفة التوصيل</span>
                <span className="font-medium">
                  {selectedWilaya ? `${shippingCost.toLocaleString('ar-DZ')} دج` : 'اختر الولاية'}
                </span>
              </div>
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between text-xl font-bold text-gray-800">
                <span>المجموع الكلي</span>
                <span className="text-primary-600">{total.toLocaleString('ar-DZ')} دج</span>
              </div>
            </div>

            <button
              type="submit"
              onClick={handleSubmit}
              disabled={isSubmitting || !selectedWilaya}
              className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                isSubmitting || !selectedWilaya
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-lg'
              }`}
            >
              {isSubmitting ? 'جاري إرسال الطلب...' : 'تأكيد الطلب'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
