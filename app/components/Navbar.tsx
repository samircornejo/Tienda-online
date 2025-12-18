'use client';

import { useState } from 'react';
import Link from 'next/link';
import Sidebar from './Sidebar';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { getCartCount } = useCart();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/buscar?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <nav className="bg-white shadow-md sticky top-0 z-30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Menú hamburguesa */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="text-2xl hover:text-blue-600 transition p-2"
              aria-label="Abrir menú"
            >
              ☰
            </button>

            {/* Logo */}
            <Link href="/" className="text-xl md:text-2xl font-bold text-blue-600">
              TiendaOnline
            </Link>
            
            {/* Búsqueda */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar productos..."
                  className="w-full px-4 py-2 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
                >
                  🔍
                </button>
              </div>
            </form>
            
            {/* Carrito y Cuenta */}
            <div className="flex items-center space-x-4">
              <Link href="/carrito" className="relative hover:text-blue-600 transition p-2">
                <span className="text-2xl">🛒</span>
                {getCartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </Link>
              <Link href="/cuenta" className="hidden md:flex items-center hover:text-blue-600 transition space-x-1">
                <span className="text-xl">👤</span>
                <span className="text-sm font-medium">Cuenta</span>
              </Link>
            </div>
          </div>

          {/* Búsqueda móvil */}
          <form onSubmit={handleSearch} className="md:hidden pb-3">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar productos..."
                className="w-full px-4 py-2 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
              >
                🔍
              </button>
            </div>
          </form>
        </div>
      </nav>
    </>
  );
}
