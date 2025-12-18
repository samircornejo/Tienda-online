export default function CuentaPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Mi Cuenta</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Menú lateral */}
        <div className="md:col-span-1">
          <nav className="bg-white rounded-lg shadow p-4 space-y-2">
            <a href="#" className="block p-3 rounded hover:bg-gray-100 font-semibold text-blue-600">
              Perfil
            </a>
            <a href="#" className="block p-3 rounded hover:bg-gray-100">
              Mis Pedidos
            </a>
            <a href="#" className="block p-3 rounded hover:bg-gray-100">
              Direcciones
            </a>
            <a href="#" className="block p-3 rounded hover:bg-gray-100">
              Métodos de Pago
            </a>
            <a href="#" className="block p-3 rounded hover:bg-gray-100 text-red-600">
              Cerrar Sesión
            </a>
          </nav>
        </div>
        
        {/* Contenido principal */}
        <div className="md:col-span-3">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-4">Información del Perfil</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nombre</label>
                <input 
                  type="text" 
                  className="w-full p-3 border rounded-lg"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full p-3 border rounded-lg"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Teléfono</label>
                <input 
                  type="tel" 
                  className="w-full p-3 border rounded-lg"
                  placeholder="+1234567890"
                />
              </div>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
