'use client';

import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function ProductosPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Todos los Productos</h1>
      <p className="text-gray-600 mb-6">{products.length} productos disponibles</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
