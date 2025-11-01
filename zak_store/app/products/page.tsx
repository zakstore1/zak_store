import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">جميع المنتجات</h1>
        <p className="text-gray-600">تصفح مجموعتنا الكاملة من المنتجات عالية الجودة</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
