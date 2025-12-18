'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { getProductById } from '../../data/products';

export default function ProductoDetallePage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = use(params);
  const product = getProductById(parseInt(id));
  const { addToCart } = useCart();
  const [cantidad, setCantidad] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-500">Producto no encontrado</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < cantidad; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/productos" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Volver a productos
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Imagen del producto */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 aspect-square rounded-lg">
          <div className="flex items-center justify-center h-full">
            <span className="text-9xl">{product.imagen}</span>
          </div>
        </div>
        
        {/* Información del producto */}
        <div>
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            {product.categoria}
          </span>
          <h1 className="text-4xl font-bold mb-4">{product.nombre}</h1>
          <p className="text-3xl font-bold text-green-600 mb-6">
            ${product.precio.toFixed(2)}
          </p>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            {product.descripcion}
          </p>
          
          {/* Selector de cantidad */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Cantidad:</label>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg transition"
              >
                -
              </button>
              <span className="text-xl font-semibold w-12 text-center">{cantidad}</span>
              <button
                onClick={() => setCantidad(cantidad + 1)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg transition"
              >
                +
              </button>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-4 rounded-lg font-semibold text-lg transition ${
                added
                  ? 'bg-green-600 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {added ? '✓ Añadido al carrito' : '🛒 Agregar al Carrito'}
            </button>
            <Link
              href="/carrito"
              className="px-6 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Ver Carrito
            </Link>
          </div>

          {/* Información adicional */}
          <div className="mt-8 border-t pt-6 space-y-3">
            <div className="flex items-center text-gray-700">
              <span className="mr-3">🚚</span>
              <span>Envío gratis en pedidos mayores a $50</span>
            </div>
            <div className="flex items-center text-gray-700">
              <span className="mr-3">🔄</span>
              <span>Devolución gratis dentro de 30 días</span>
            </div>
            <div className="flex items-center text-gray-700">
              <span className="mr-3">✅</span>
              <span>Garantía de 1 año</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
