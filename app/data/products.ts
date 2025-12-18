export const products = [
  {
    id: 1,
    nombre: "Laptop HP 15.6\"",
    precio: 599.99,
    imagen: "💻",
    descripcion: "Laptop HP con procesador Intel Core i5, 8GB RAM, 256GB SSD",
    categoria: "Electrónica"
  },
  {
    id: 2,
    nombre: "iPhone 14 Pro",
    precio: 999.99,
    imagen: "📱",
    descripcion: "iPhone 14 Pro 128GB, pantalla OLED, chip A16 Bionic",
    categoria: "Electrónica"
  },
  {
    id: 3,
    nombre: "Samsung Smart TV 55\"",
    precio: 699.99,
    imagen: "📺",
    descripcion: "Smart TV Samsung 55 pulgadas, 4K UHD, HDR",
    categoria: "Electrónica"
  },
  {
    id: 4,
    nombre: "Auriculares Sony WH-1000XM5",
    precio: 349.99,
    imagen: "🎧",
    descripcion: "Auriculares inalámbricos con cancelación de ruido",
    categoria: "Electrónica"
  },
  {
    id: 5,
    nombre: "Camiseta Nike Deportiva",
    precio: 29.99,
    imagen: "👕",
    descripcion: "Camiseta deportiva Nike, tecnología Dri-FIT",
    categoria: "Ropa"
  },
  {
    id: 6,
    nombre: "Zapatillas Adidas Running",
    precio: 89.99,
    imagen: "👟",
    descripcion: "Zapatillas para running con tecnología Boost",
    categoria: "Ropa"
  },
  {
    id: 7,
    nombre: "Jeans Levi's 501",
    precio: 79.99,
    imagen: "👖",
    descripcion: "Jeans clásicos Levi's 501, corte regular",
    categoria: "Ropa"
  },
  {
    id: 8,
    nombre: "Chaqueta The North Face",
    precio: 149.99,
    imagen: "🧥",
    descripcion: "Chaqueta impermeable para exteriores",
    categoria: "Ropa"
  },
  {
    id: 9,
    nombre: "Sofá 3 Plazas",
    precio: 799.99,
    imagen: "🛋️",
    descripcion: "Sofá cómodo de 3 plazas, tapizado en tela",
    categoria: "Hogar"
  },
  {
    id: 10,
    nombre: "Lámpara LED Moderna",
    precio: 45.99,
    imagen: "💡",
    descripcion: "Lámpara LED de escritorio con control táctil",
    categoria: "Hogar"
  },
  {
    id: 11,
    nombre: "Cafetera Nespresso",
    precio: 179.99,
    imagen: "☕",
    descripcion: "Cafetera Nespresso con sistema de cápsulas",
    categoria: "Hogar"
  },
  {
    id: 12,
    nombre: "Aspiradora Robot",
    precio: 299.99,
    imagen: "🤖",
    descripcion: "Aspiradora robot inteligente con mapeo láser",
    categoria: "Hogar"
  },
  {
    id: 13,
    nombre: "Balón de Fútbol Nike",
    precio: 34.99,
    imagen: "⚽",
    descripcion: "Balón oficial Nike tamaño 5",
    categoria: "Deportes"
  },
  {
    id: 14,
    nombre: "Raqueta de Tenis Wilson",
    precio: 129.99,
    imagen: "🎾",
    descripcion: "Raqueta de tenis profesional Wilson Pro Staff",
    categoria: "Deportes"
  },
  {
    id: 15,
    nombre: "Bicicleta de Montaña",
    precio: 549.99,
    imagen: "🚴",
    descripcion: "Bicicleta de montaña 21 velocidades",
    categoria: "Deportes"
  },
  {
    id: 16,
    nombre: "Pesas Ajustables 20kg",
    precio: 89.99,
    imagen: "🏋️",
    descripcion: "Set de pesas ajustables hasta 20kg",
    categoria: "Deportes"
  },
  {
    id: 17,
    nombre: "El Quijote - Cervantes",
    precio: 24.99,
    imagen: "📕",
    descripcion: "Don Quijote de la Mancha, edición completa",
    categoria: "Libros"
  },
  {
    id: 18,
    nombre: "Cien Años de Soledad",
    precio: 19.99,
    imagen: "📗",
    descripcion: "Gabriel García Márquez, edición de bolsillo",
    categoria: "Libros"
  },
  {
    id: 19,
    nombre: "Harry Potter Colección",
    precio: 89.99,
    imagen: "📚",
    descripcion: "Colección completa 7 libros Harry Potter",
    categoria: "Libros"
  },
  {
    id: 20,
    nombre: "1984 - George Orwell",
    precio: 16.99,
    imagen: "📘",
    descripcion: "1984, novela distópica de George Orwell",
    categoria: "Libros"
  },
  {
    id: 21,
    nombre: "PlayStation 5",
    precio: 499.99,
    imagen: "🎮",
    descripcion: "Consola PlayStation 5 con lector de discos",
    categoria: "Juguetes"
  },
  {
    id: 22,
    nombre: "LEGO Star Wars",
    precio: 79.99,
    imagen: "🧱",
    descripcion: "Set LEGO Star Wars Millennium Falcon",
    categoria: "Juguetes"
  },
  {
    id: 23,
    nombre: "Drone con Cámara 4K",
    precio: 399.99,
    imagen: "🚁",
    descripcion: "Drone DJI con cámara 4K y estabilización",
    categoria: "Juguetes"
  },
  {
    id: 24,
    nombre: "Monopoly Edición Especial",
    precio: 39.99,
    imagen: "🎲",
    descripcion: "Juego de mesa Monopoly edición especial",
    categoria: "Juguetes"
  },
];

export const getProductById = (id: number) => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (categoria: string) => {
  return products.filter(p => p.categoria === categoria);
};

export const getCategoryName = (id: string) => {
  const categories: { [key: string]: string } = {
    '1': 'Electrónica',
    '2': 'Ropa',
    '3': 'Hogar',
    '4': 'Deportes',
    '5': 'Libros',
    '6': 'Juguetes',
  };
  return categories[id] || 'Productos';
};
