const productos = [
    { id: 1, nombre: "Smartphone Pro", precio: 500 },
    { id: 2, nombre: "Laptop Gamer", precio: 1200 },
    { id: 3, nombre: "Auriculares BT", precio: 80 }
];

let carrito = [];

// Cargar productos en pantalla
const productList = document.getElementById('product-list');
productos.forEach(p => {
    productList.innerHTML += `
        <div class="product-card">
            <h4>${p.nombre}</h4>
            <p>$${p.precio}</p>
            <button onclick="agregarAlCarrito(${p.id})">Agregar al carrito</button>
        </div>
    `;
});

function agregarAlCarrito(id) {
    const item = productos.find(p => p.id === id);
    carrito.push(item);
    actualizarInterfaz();
}

function actualizarInterfaz() {
    document.getElementById('cart-count').innerText = carrito.length;
    const itemsList = document.getElementById('cart-items');
    itemsList.innerHTML = '';
    let total = 0;
    
    carrito.forEach(item => {
        itemsList.innerHTML += `<li>${item.nombre} - $${item.precio}</li>`;
        total += item.precio;
    });
    document.getElementById('cart-total').innerText = total;
}

// Carrusel automático simple
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
setInterval(() => {
    slides[currentSlide].style.display = 'none';
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].style.display = 'block';
}, 3000);
