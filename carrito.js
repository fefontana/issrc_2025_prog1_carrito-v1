

// ACLARACION: código en revisión por el estudiante, generado por chat-gpt en función de las especificaciones
/*
Consideraciones de la implementacion:

 Declaración adecuada de const y let
 Uso de arrays y objetos
 Implementación de las estructuras condicionales (if, switch)
 Uso correcto de bucles (forEach, do-while)
 Métodos de array requeridos: push(), pop(), reduce(), filter()
 Verificación de stock y lógica de interacción
 Salida con console.log() y alert()
 Uso de prompt() para la entrada del usuario
*/

// a. Array de productos (repuestos de autos)
const productos = [
  { id: 1, nombre: "Filtro de aire", precio: 20, stock: 10 },
  { id: 2, nombre: "Bujía", precio: 8, stock: 25 },
  { id: 3, nombre: "Pastillas de freno", precio: 45, stock: 5 },
  { id: 4, nombre: "Aceite de motor", precio: 30, stock: 15 },
  { id: 5, nombre: "Batería 12V", precio: 120, stock: 3 }
];

// b. Carrito vacío
let carrito = [];

// c.a. Agregar producto al carrito verificando stock
function agregarAlCarrito(idProducto) {
  const producto = productos.find(p => p.id === idProducto);
  if (producto) {
    if (producto.stock > 0) {
      carrito.push({ ...producto });
      producto.stock--;
      alert(`✅ ${producto.nombre} agregado al carrito. Stock restante: ${producto.stock}`);
      console.log(`Stock actualizado de ${producto.nombre}: ${producto.stock}`);
    } else {
      alert(`❌ No hay stock de ${producto.nombre}.`);
    }
  } else {
    alert("❌ Producto no encontrado.");
  }
}

// c.b. Eliminar último producto del carrito
function eliminarUltimoProducto() {
  if (carrito.length > 0) {
    const productoEliminado = carrito.pop();
    const original = productos.find(p => p.id === productoEliminado.id);
    original.stock++; // Devolver stock
    alert(`🗑️ ${productoEliminado.nombre} eliminado del carrito. Stock devuelto: ${original.stock}`);
    console.log(`Stock devuelto de ${original.nombre}: ${original.stock}`);
  } else {
    alert("❌ El carrito está vacío.");
  }
}

// c.c. Mostrar productos y carrito
function mostrarProductos() {
  let lista = "🔧 Repuestos disponibles:\n";
  productos.forEach(p => {
    lista += `ID: ${p.id} | ${p.nombre} - $${p.precio} | Stock: ${p.stock}\n`;
  });
  alert(lista);
}

function mostrarCarrito() {
  if (carrito.length === 0) {
    alert("🛒 El carrito está vacío.");
  } else {
    let lista = "📦 Productos en el carrito:\n";
    carrito.forEach((p, i) => {
      lista += `${i + 1}. ${p.nombre} - $${p.precio}\n`;
    });
    lista += `\n🧮 Total de productos: ${carrito.length}`;
    alert(lista);
  }
}

// c.d. Calcular total a pagar
function calcularTotal() {
  const total = carrito.reduce((acc, producto) => acc + producto.precio, 0);
  alert(`💰 Total a pagar: $${total}`);
}

// c.e. Filtrar productos según stock usando switch-case
function filtrarPorStock(nivel) {
  let filtrados = [];
  switch (nivel) {
    case "bajo":
      filtrados = productos.filter(p => p.stock <= 2);
      break;
    case "medio":
      filtrados = productos.filter(p => p.stock > 2 && p.stock <= 10);
      break;
    case "alto":
      filtrados = productos.filter(p => p.stock > 10);
      break;
    default:
      alert("❌ Opción no válida. Escribe: bajo, medio o alto.");
      return;
  }

  if (filtrados.length > 0) {
    let lista = `🔎 Productos con stock ${nivel}:\n`;
    filtrados.forEach(p => {
      lista += `${p.nombre} - Stock: ${p.stock}\n`;
    });
    alert(lista);
  } else {
    alert(`❌ No hay productos con stock ${nivel}.`);
  }
}

// d. Bucle principal con do-while
let opcion;
do {
  opcion = prompt(
    "🔧 MENÚ DE OPCIONES - Repuestos Auto Market:\n" +
    "1. Ver repuestos\n" +
    "2. Agregar repuesto al carrito\n" +
    "3. Eliminar último repuesto\n" +
    "4. Ver carrito\n" +
    "5. Calcular total\n" +
    "6. Filtrar repuestos por stock\n" +
    "0. Salir"
  );

  switch (opcion) {
    case "1":
      mostrarProductos();
      break;

    case "2":
      let listaProductos = "📋 Lista de repuestos disponibles:\n";
      productos.forEach(p => {
        listaProductos += `ID: ${p.id} | Producto: ${p.nombre} | Precio: $${p.precio} | Stock: ${p.stock}\n`;
      });

      const id = parseInt(prompt(listaProductos + "\n🔢 Ingresa el ID del repuesto que deseas agregar al carrito:"));

      if (!isNaN(id)) {
        const existe = productos.some(p => p.id === id);
        if (existe) {
          agregarAlCarrito(id);
        } else {
          alert("❌ El ID ingresado no corresponde a ningún repuesto.");
        }
      } else {
        alert("❌ Debes ingresar un número válido de ID.");
      }
      break;

    case "3":
      eliminarUltimoProducto();
      break;

    case "4":
      mostrarCarrito();
      break;

    case "5":
      calcularTotal();
      break;

    case "6":
      const nivel = prompt("Filtrar stock (bajo, medio, alto):").toLowerCase();
      filtrarPorStock(nivel);
      break;

    case "0":
      alert("Gracias por visitar Repuestos Auto Market 🛠️");
      break;

    default:
      alert("❗ Opción no válida. Intenta nuevamente.");
  }

} while (opcion !== "0");
