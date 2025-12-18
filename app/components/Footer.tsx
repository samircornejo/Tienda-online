import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Información de la tienda */}
          <div>
            <h3 className="text-xl font-bold mb-4">TiendaOnline</h3>
            <p className="text-gray-400">
              Tu tienda de confianza para todo lo que necesitas.
            </p>
          </div>
          
          {/* Enlaces rápidos */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/productos" className="text-gray-400 hover:text-white transition">
                  Productos
                </Link>
              </li>
              <li>
                <Link href="/categorias" className="text-gray-400 hover:text-white transition">
                  Categorías
                </Link>
              </li>
              <li>
                <Link href="/cuenta" className="text-gray-400 hover:text-white transition">
                  Mi Cuenta
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Atención al cliente */}
          <div>
            <h4 className="font-semibold mb-4">Atención al Cliente</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  Ayuda
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  Envíos
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  Devoluciones
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Suscríbete</h4>
            <p className="text-gray-400 mb-4">
              Recibe ofertas exclusivas
            </p>
            <input
              type="email"
              placeholder="Tu email"
              className="w-full px-4 py-2 rounded-lg text-gray-900"
            />
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 TiendaOnline. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
