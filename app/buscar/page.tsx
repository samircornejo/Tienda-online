export default function BuscarPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q || '';

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Resultados de Búsqueda</h1>
      
      {query ? (
        <>
          <p className="text-gray-600 mb-6">
            Mostrando resultados para: <strong>{query}</strong>
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <p className="col-span-full text-gray-500">
              No se encontraron resultados
            </p>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            Ingresa un término de búsqueda para comenzar
          </p>
        </div>
      )}
    </div>
  );
}
