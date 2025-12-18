import Link from 'next/link';
import ProductCard from './components/ProductCard';
import { products } from './data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Bienvenido a TiendaOnline
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Encuentra los mejores productos al mejor precio. Envíos rápidos y seguros.
          </p>
          <Link
            href="/productos"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition inline-block"
          >
            Ver Productos
          </Link>
        </div>
      </section>

      {/* Categorías destacadas */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Categorías Populares
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "Electrónica", icon: "💻" },
            { name: "Ropa", icon: "👕" },
            { name: "Hogar", icon: "🏠" },
            { name: "Deportes", icon: "⚽" },
          ].map((categoria) => (
            <Link
              key={categoria.name}
              href="/categorias"
              className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">{categoria.icon}</div>
              <h3 className="font-semibold text-lg">{categoria.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Productos destacados */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Productos Destacados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/productos"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Ver Todos los Productos
            </Link>
          </div>
        </div>
      </section>

      {/* Banner de promoción */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            ¡Ofertas Especiales!
          </h2>
          <p className="text-xl mb-8">
            Hasta 50% de descuento en productos seleccionados
          </p>
          <Link
            href="/productos"
            className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition inline-block"
          >
            Ver Ofertas
          </Link>
        </div>
      </section>
    </div>
  );
}

