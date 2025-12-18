'use client';

import { useState } from 'react';
import Link from 'next/link';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {

  const menuItems = [
    { href: "/", label: "Inicio", icon: "🏠" },
    { href: "/productos", label: "Productos", icon: "📦" },
    { href: "/categorias", label: "Categorías", icon: "📂" },
    { href: "/cuenta", label: "Mi Cuenta", icon: "👤" },
    { href: "/cuenta/pedidos", label: "Mis Pedidos", icon: "📋" },
  ];

  const categorias = [
    { id: 1, nombre: "Electrónica", icon: "💻" },
    { id: 2, nombre: "Ropa", icon: "👕" },
    { id: 3, nombre: "Hogar", icon: "🏠" },
    { id: 4, nombre: "Deportes", icon: "⚽" },
    { id: 5, nombre: "Libros", icon: "📚" },
    { id: 6, nombre: "Juguetes", icon: "🎮" },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-screen w-80 bg-white shadow-2xl
          overflow-y-auto z-50
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header del sidebar */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-2xl font-bold text-blue-600">TiendaOnline</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ✕
            </button>
          </div>

          {/* Menú principal */}
          <nav className="flex-1 p-6 space-y-2">
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">Menú Principal</h3>
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition group"
                  onClick={onClose}
                >
                  <span className="text-2xl mr-3">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </div>

            {/* Categorías */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">Categorías</h3>
              {categorias.map((categoria) => (
                <Link
                  key={categoria.id}
                  href={`/categorias/${categoria.id}`}
                  className="flex items-center p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition group"
                  onClick={onClose}
                >
                  <span className="text-2xl mr-3">{categoria.icon}</span>
                  <span className="font-medium">{categoria.nombre}</span>
                </Link>
              ))}
            </div>
          </nav>

          {/* Footer del sidebar */}
          <div className="p-6 border-t bg-gray-50">
            <Link
              href="/cuenta"
              className="flex items-center justify-center w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
              onClick={onClose}
            >
              👤 Iniciar Sesión
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
