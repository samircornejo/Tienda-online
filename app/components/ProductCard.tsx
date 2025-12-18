'use client';

import Link from 'next/link';
import { Product, useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link
      href={`/productos/${product.id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition group"
    >
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 h-48 flex items-center justify-center group-hover:from-blue-100 group-hover:to-purple-100 transition">
        <span className="text-6xl">{product.imagen}</span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition">
          {product.nombre}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.descripcion}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-green-600">
            ${product.precio.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium"
          >
            🛒 Agregar
          </button>
        </div>
      </div>
    </Link>
  );
}
