export default function CategoriasPage() {
  const categorias = [
    { id: 1, nombre: "Electrónica", cantidad: 150 },
    { id: 2, nombre: "Ropa", cantidad: 320 },
    { id: 3, nombre: "Hogar", cantidad: 200 },
    { id: 4, nombre: "Deportes", cantidad: 180 },
    { id: 5, nombre: "Libros", cantidad: 500 },
    { id: 6, nombre: "Juguetes", cantidad: 120 },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Categorías</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categorias.map((categoria) => (
          <a
            key={categoria.id}
            href={`/categorias/${categoria.id}`}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition text-center"
          >
            <div className="bg-gray-200 w-20 h-20 mx-auto rounded-full mb-4 flex items-center justify-center">
              <span className="text-2xl">📦</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">{categoria.nombre}</h3>
            <p className="text-sm text-gray-600">{categoria.cantidad} productos</p>
          </a>
        ))}
      </div>
    </div>
  );
}
