// PRODUCTOS DE EJEMPLO — 2 POR CADA CATEGORÍA
const productos = [
    // ⭐ ALMACÉN
    { id: 1, nombre: "Aceite Soya", precio: 5.60, categoria: "almacen", img: "aceite.png" },
    { id: 2, nombre: "Arroz Costeño", precio: 4.20, categoria: "almacen", img: "arroz.png" },

    // ⭐ SUPERMERCADO
    { id: 3, nombre: "Leche Gloria", precio: 15.90, categoria: "supermercado", img: "leche.png" },
    { id: 4, nombre: "Huevo Bell's", precio: 12.90, categoria: "supermercado", img: "huevo.png" },

    // ⭐ NAVIDAD
    { id: 5, nombre: "Panetón D'Onofrio", precio: 19.90, categoria: "navidad", img: "paneton.png" },
    { id: 6, nombre: "Chocolate Navideño", precio: 6.90, categoria: "navidad", img: "casca.png" },

    // ⭐ TECNOLOGÍA
    { id: 7, nombre: "Audífonos Bluetooth", precio: 49.90, categoria: "tecnologia", img: "audifonos.png" },
    { id: 8, nombre: "Mouse Gamer RGB", precio: 39.90, categoria: "tecnologia", img: "mouse.png" },

    // ⭐ ELECTROHOGAR
    { id: 9, nombre: "Refrigeradora LG", precio: 1499.00, categoria: "electrohogar", img: "refri.png" },
    { id: 10, nombre: "Licuadora Oster", precio: 129.00, categoria: "electrohogar", img: "licuadora.png" },

    // ⭐ MUEBLES
    { id: 11, nombre: "Mesa de Centro", precio: 199.00, categoria: "muebles", img: "mueb.png" },
    { id: 12, nombre: "Sillón Moderno", precio: 399.00, categoria: "muebles", img: "mueb2.png" },

    // ⭐ DORMITORIO
    { id: 13, nombre: "Colchón Plaza 1½", precio: 499.00, categoria: "dormitorio", img: "col.png" },
    { id: 14, nombre: "Ropero de Madera", precio: 399.00, categoria: "dormitorio", img: "ropero.png" },

    // ⭐ MODA MUJER
    { id: 15, nombre: "Blusa Floral", precio: 35.90, categoria: "moda-mujer", img: "top.png" },
    { id: 16, nombre: "Falda Casual", precio: 42.90, categoria: "moda-mujer", img: "falda.png" },

    // ⭐ MODA HOMBRE
    { id: 17, nombre: "Camisa Denim", precio: 59.90, categoria: "moda-hombre", img: "camisa.png" },
    { id: 18, nombre: "Polo Oversize", precio: 29.90, categoria: "moda-hombre", img: "camisa.png" },

    // ⭐ MODA INFANTIL
    { id: 19, nombre: "Set de Niño Spiderman", precio: 49.90, categoria: "moda-infantil", img: "bb.png" },
    { id: 20, nombre: "Vestido Niña Rosa", precio: 39.90, categoria: "moda-infantil", img: "bb2.png" },

    // ⭐ ZAPATILLAS
    { id: 21, nombre: "Zapatillas Deportivas", precio: 89.90, categoria: "zapatillas", img: "zapatillas.png" },
    { id: 22, nombre: "Zapatillas Urbanas", precio: 99.90, categoria: "zapatillas", img: "zapatillas2.png" },

    // ⭐ ZAPATOS
    { id: 23, nombre: "Zapatos de Cuero", precio: 129.00, categoria: "zapatos", img: "zapato.png" },
    { id: 24, nombre: "Mocasines Elegantes", precio: 149.00, categoria: "zapatos", img: "zapato2.png" },
];



// ⭐ MAPA DE NOMBRES VISIBLES PARA LAS CATEGORÍAS
const categoriaNombre = {
    "almacen": "Almacén",
    "supermercado": "Supermercado",
    "frutas-verduras": "Navidad",
    "carnes-pescados": "Tecnología",
    "desayunos": "Electrohogar",
    "lacteos-huevos": "Muebles",
    "quesos-fiambres": "Dormitorio",
    "abarrotes": "Moda Mujer",
    "panaderia": "Moda Hombre",
    "comidas-preparadas": "Moda Infantil",
    "congelados": "Zapatillas",
    "bebidas": "Zapatos"
};


let carrito = [];


// MOSTRAR PRODUCTOS
function mostrarProductos(lista) {
    const cont = document.getElementById("product-list");
    cont.innerHTML = "";
    lista.forEach(p => {
        cont.innerHTML += `
            <div class="product">
                <img src="${p.img}">
                <h3>${p.nombre}</h3>
                <p>S/ ${p.precio.toFixed(2)}</p>
                <p class="categoria">Categoría: ${categoriaNombre[p.categoria]}</p>
                <button class="btn" onclick="agregarCarrito(${p.id})">Agregar</button>
            </div>
        `;
    });
}

mostrarProductos(productos);


// BUSCADOR
document.getElementById("search").addEventListener("input", e => {
    const texto = e.target.value.toLowerCase();
    const filtrados = productos.filter(p => p.nombre.toLowerCase().includes(texto));
    mostrarProductos(filtrados);
});


// FILTRO POR CATEGORÍA
document.getElementById("category-filter").addEventListener("change", e => {
    const categoria = e.target.value;
    if (categoria === "todos") mostrarProductos(productos);
    else mostrarProductos(productos.filter(p => p.categoria === categoria));
});


// AGREGAR AL CARRITO
function agregarCarrito(id) {
    const prod = productos.find(p => p.id === id);
    carrito.push(prod);
    actualizarCarrito();
}


// ACTUALIZAR CARRITO
function actualizarCarrito() {
    const cont = document.getElementById("cart-items");
    cont.innerHTML = "";

    carrito.forEach((p, i) => {
        cont.innerHTML += `
            <div>
                ${p.nombre} - S/ ${p.precio.toFixed(2)}
                <button onclick="eliminar(${i})">❌</button>
            </div>
        `;
    });

    document.getElementById("cart-count").textContent = carrito.length;

    const total = carrito.reduce((s, p) => s + p.precio, 0);
    document.getElementById("total").textContent = total.toFixed(2);
}


// ELIMINAR DEL CARRITO
function eliminar(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}


// --- SLIDE DEL CARRITO ---
function toggleCarrito() {
    const carritoPanel = document.getElementById("carrito");

    if (carritoPanel.classList.contains("oculto")) {
        carritoPanel.classList.remove("oculto");
        carritoPanel.style.transform = "translateX(0)";
    } else {
        carritoPanel.style.transform = "translateX(100%)";
        setTimeout(() => {
            carritoPanel.classList.add("oculto");
        }, 300);
    }
}
