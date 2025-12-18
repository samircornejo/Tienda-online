'use client';

import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function CarritoPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const subtotal = getCartTotal();
  const envio = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + envio;

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🛒</span>
          <h1 className="text-3xl font-bold mb-4">Tu carrito está vacío</h1>
          <p className="text-gray-600 mb-8">
            Añade algunos productos para empezar a comprar
          </p>
          <Link
            href="/productos"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Ver Productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Carrito de Compras</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de productos en el carrito */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow flex gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 w-24 h-24 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-4xl">{item.imagen}</span>
              </div>
              
              <div className="flex-1">
                <Link
                  href={`/productos/${item.id}`}
                  className="font-semibold text-lg hover:text-blue-600 transition"
                >
                  {item.nombre}
                </Link>
                <p className="text-gray-600 text-sm mt-1">{item.categoria}</p>
                <p className="text-green-600 font-bold mt-2">
                  ${item.precio.toFixed(2)}
                </p>
              </div>

              <div className="flex flex-col justify-between items-end">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 transition text-sm"
                >
                  ✕ Eliminar
                </button>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                    className="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded transition"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold">{item.cantidad}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                    className="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded transition"
                  >
                    +
                  </button>
                </div>

                <p className="font-bold text-lg">
                  ${(item.precio * item.cantidad).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Resumen del pedido */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow sticky top-4">
            <h2 className="text-xl font-semibold mb-4">Resumen del Pedido</h2>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Envío:</span>
                <span>{envio === 0 ? 'Gratis' : `$${envio.toFixed(2)}`}</span>
              </div>
              {subtotal < 50 && envio > 0 && (
                <p className="text-sm text-blue-600">
                  🎉 Añade ${(50 - subtotal).toFixed(2)} más para envío gratis
                </p>
              )}
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="text-green-600">${total.toFixed(2)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="block w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium text-center"
            >
              Proceder al Pago
            </Link>
            <Link
              href="/productos"
              className="block w-full text-center text-blue-600 py-3 hover:underline mt-2"
            >
              Seguir Comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
