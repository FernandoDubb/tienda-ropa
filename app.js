// PRODUCTOS
const productos = [
  { id: 1, nombre: "Tee Oversize Black", categoria: "camisetas", precio: 350, precioAntes: null, emoji: "🖤", badge: "new" },
  { id: 2, nombre: "Cargo Pants Wide", categoria: "pantalones", precio: 850, precioAntes: 1100, emoji: "👖", badge: "sale" },
  { id: 3, nombre: "Hoodie Classic Drop", categoria: "hoodies", precio: 750, precioAntes: null, emoji: "🧥", badge: "new" },
  { id: 4, nombre: "Tee Graphic Vol.3", categoria: "camisetas", precio: 380, precioAntes: null, emoji: "👕", badge: null },
  { id: 5, nombre: "Bucket Hat Urban", categoria: "accesorios", precio: 280, precioAntes: null, emoji: "🧢", badge: "new" },
  { id: 6, nombre: "Jogger Slim Fit", categoria: "pantalones", precio: 620, precioAntes: 780, emoji: "👟", badge: "sale" },
  { id: 7, nombre: "Zip Hoodie Oversized", categoria: "hoodies", precio: 890, precioAntes: 1200, emoji: "🧤", badge: "sale" },
  { id: 8, nombre: "Chain Necklace Gold", categoria: "accesorios", precio: 420, precioAntes: null, emoji: "📿", badge: null },
  { id: 9, nombre: "Tee Tie-Dye Edition", categoria: "camisetas", precio: 440, precioAntes: null, emoji: "🌀", badge: "new" },
  { id: 10, nombre: "Wide Leg Denim", categoria: "pantalones", precio: 950, precioAntes: null, emoji: "🔵", badge: null },
  { id: 11, nombre: "Shoulder Bag Mini", categoria: "accesorios", precio: 380, precioAntes: null, emoji: "👜", badge: "new" },
  { id: 12, nombre: "Hoodie Zip Colorblock", categoria: "hoodies", precio: 820, precioAntes: 1000, emoji: "🎨", badge: "sale" },
];

// CARRITO
let carrito = [];

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  if (!producto) return;
  const existe = carrito.find(i => i.id === id);
  if (existe) { existe.cantidad++; }
  else { carrito.push({ ...producto, cantidad: 1 }); }
  actualizarCarrito();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(i => i.id !== id);
  actualizarCarrito();
}

function actualizarCarrito() {
  const total = carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
  const cantidad = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  document.getElementById('cart-count').textContent = cantidad;
  document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
  const cartItems = document.getElementById('cart-items');
  const cartFooter = document.getElementById('cart-footer');
  if (carrito.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty">Tu carrito está vacío 🛒</div>';
    cartFooter.style.display = 'none';
  } else {
    cartFooter.style.display = 'block';
    cartItems.innerHTML = carrito.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.nombre} ${item.cantidad > 1 ? `<strong>x${item.cantidad}</strong>` : ''}</div>
          <div class="cart-item-price">$${(item.precio * item.cantidad).toFixed(2)}</div>
        </div>
        <button class="cart-item-remove" onclick="eliminarDelCarrito(${item.id})">✕</button>
      </div>
    `).join('');
  }
}

function toggleCart() {
  const panel = document.getElementById('cart-panel');
  const overlay = document.getElementById('cart-overlay');
  panel.classList.toggle('open');
  overlay.classList.toggle('open');
  document.body.style.overflow = panel.classList.contains('open') ? 'hidden' : '';
}

function checkout() {
  if (carrito.length === 0) return;
  alert('¡Gracias por tu compra! 🎉\nEn breve te contactaremos para confirmar tu pedido.');
  carrito = [];
  actualizarCarrito();
  toggleCart();
}

function renderProductos(lista) {
  const grid = document.getElementById('productos-grid');
  if (lista.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:40px;grid-column:1/-1;">No hay productos.</p>';
    return;
  }
  grid.innerHTML = lista.map((p, i) => `
    <div class="producto-card" style="animation-delay:${i * 0.06}s">
      <div class="card-img">
        <div class="card-img-placeholder">${p.emoji}</div>
        ${p.badge ? `<span class="card-badge ${p.badge === 'new' ? 'new' : ''}">${p.badge === 'new' ? 'Nuevo' : 'Oferta'}</span>` : ''}
      </div>
      <div class="card-body">
        <div class="card-cat">${p.categoria}</div>
        <div class="card-name">${p.nombre}</div>
        <div class="card-footer">
          <div>
            <span class="card-price">$${p.precio}</span>
            ${p.precioAntes ? `<span class="card-price-old">$${p.precioAntes}</span>` : ''}
          </div>
          <button class="add-cart-btn" onclick="agregarAlCarrito(${p.id})">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filtrar(categoria, btn) {
  document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtrados = categoria === 'todos' ? productos : productos.filter(p => p.categoria === categoria);
  renderProductos(filtrados);
}

function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

function enviarForm(e) {
  e.preventDefault();
  const success = document.getElementById('form-success');
  success.classList.add('show');
  e.target.reset();
  setTimeout(() => success.classList.remove('show'), 4000);
}

window.addEventListener('scroll', () => {
  const sections = ['inicio', 'catalogo', 'contacto'];
  const links = document.querySelectorAll('.nav-link');
  let current = 'inicio';
  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section && window.scrollY >= section.offsetTop - 100) current = id;
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

document.addEventListener('DOMContentLoaded', () => {
  renderProductos(productos);
});
// CURSOR PERSONALIZADO
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
if (cursor && ring) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
    ring.style.left   = e.clientX + 'px';
    ring.style.top    = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .filtro-btn, .producto-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
}

// SCROLL REVEAL
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15 });
document.querySelectorAll('.feature, .section-header, .contacto-info, .contacto-form, .promo-content').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// NAVBAR SCROLL
window.addEventListener('scroll', () => {
  document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 60);
});