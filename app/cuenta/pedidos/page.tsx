export default function PedidosPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Mis Pedidos</h1>
      
      <div className="space-y-4">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-500">No tienes pedidos aún</p>
        </div>
        
        {/* Ejemplo de pedido */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-semibold text-lg">Pedido #12345</h3>
              <p className="text-sm text-gray-600">Realizado el 1 de enero de 2024</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              Entregado
            </span>
          </div>
          <div className="border-t pt-4">
            <p className="text-gray-700">3 productos</p>
            <p className="font-semibold mt-2">Total: $149.97</p>
          </div>
        </div>
      </div>
    </div>
  );
}
