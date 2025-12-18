'use client';

import { use } from 'react';
import ProductCard from '../../components/ProductCard';
import { getCategoryName, getProductsByCategory } from '../../data/products';

export default function CategoriaDetallePage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = use(params);
  const categoryName = getCategoryName(id);
  const products = getProductsByCategory(categoryName);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">{categoryName}</h1>
        <p className="text-gray-600">{products.length} productos disponibles</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No hay productos en esta categoría
          </p>
        )}
      </div>
    </div>
  );
}
