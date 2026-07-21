/* ============================================================
   UI.JS
   Responsabilidad única: todo lo que toca el DOM.
   Lee datos de productos.js y estado de carrito.js,
   pero la lógica de negocio vive en esos archivos, no acá.
   ============================================================ */
 
import {
  productos, formatearPrecio, obtenerEstadoStock, obtenerBadgeInfo,
  obtenerProductosVisibles, obtenerProductoPorId,
  obtenerDestacados, obtenerMasVendidos,
} from './productos.js';
 
import {
  obtenerCarrito, obtenerCantidadTotal, obtenerTotal,
  agregarAlCarrito, quitarDelCarrito, cambiarCantidad,
  construirLinkWhatsapp,
} from './carrito.js';
 
// ── ESTADO LOCAL DE LA VISTA (solo filtros de catálogo) ────────
let filtroActivo   = 'all';
let busquedaActiva = '';
let ordenActivo    = '';
 
// ── VISUAL DE PRODUCTO (imagen o emoji) — un solo lugar ────────
// Usa la primera foto del arreglo fotos[] como miniatura (tarjetas y carrito).
function visualProducto(p, claseImg = '') {
  const primera = p.fotos && p.fotos.length ? p.fotos[0] : null;
  return primera
    ? `<img class="${claseImg}" src="${primera}" alt="${p.nombre}">`
    : `<div class="producto-emoji ${claseImg}">${p.emoji || '✦'}</div>`;
}
 
// ── TARJETA DE PRODUCTO ─────────────────────────────────────────
function tarjetaProducto(p) {
  const estado = obtenerEstadoStock(p.stock);
  const badge  = obtenerBadgeInfo(p.badge);
 
  return `
    <div class="card-producto reveal" data-id="${p.id}">
      ${badge ? `<span class="badge ${badge.clase}">${badge.texto}</span>` : ''}
      <div class="producto-img" onclick="abrirModalProducto('${p.id}')">
        ${visualProducto(p)}
        <div class="producto-overlay">
          <button class="btn-agregar" onclick="event.stopPropagation(); manejarAgregar('${p.id}')">
            Agregar
          </button>
        </div>
      </div>
      <div class="producto-info" onclick="abrirModalProducto('${p.id}')">
        <div class="producto-codigo">${p.id}</div>
        <div class="producto-nombre">${p.nombre}</div>
        <p class="producto-desc">${p.descripcion}</p>
        <div class="producto-precio">${formatearPrecio(p.precio)}</div>
        <div class="producto-material">${p.material}</div>
        <div class="producto-stock ${estado.clase}">● ${estado.texto}</div>
      </div>
    </div>
  `;
}
 
function renderizarLista(contenedorId, lista, vacioTexto = 'No hay productos para mostrar.') {
  const cont = document.getElementById(contenedorId);
  if (!cont) return;
  cont.innerHTML = lista.length
    ? lista.map(tarjetaProducto).join('')
    : `<p class="lista-vacia">${vacioTexto}</p>`;
  observarReveals();
}
 
// ── CATÁLOGO: aplica filtro + búsqueda + orden juntos ──────────
function actualizarCatalogo() {
  const lista = obtenerProductosVisibles({
    categoria: filtroActivo,
    busqueda: busquedaActiva,
    orden: ordenActivo,
  });
  renderizarLista('grillaProductos', lista, 'No encontramos productos con ese criterio.');
}
 
export function filtrarProductos(cat, btn) {
  filtroActivo = cat;
  document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('activo'));
  btn.classList.add('activo');
  actualizarCatalogo();
}
 
function inicializarBuscadorYOrden() {
  const input = document.getElementById('buscadorInput');
  const select = document.getElementById('ordenSelect');
 
  if (input) {
    let timer;
    input.addEventListener('input', (e) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        busquedaActiva = e.target.value;
        actualizarCatalogo();
      }, 250); // debounce: evita re-renderizar en cada tecla
    });
  }
 
  if (select) {
    select.addEventListener('change', (e) => {
      ordenActivo = e.target.value;
      actualizarCatalogo();
    });
  }
}
 
// ── SECCIONES DESTACADAS ────────────────────────────────────────
function renderizarDestacados() {
  renderizarLista('grillaNuevos', obtenerDestacados(), 'Pronto nuevos ingresos.');
  renderizarLista('grillaMasVendidos', obtenerMasVendidos(), 'Pronto novedades de más vendidos.');
}
 
// ── MODAL DE PRODUCTO ────────────────────────────────────────────
let cantidadModal = 1;
 
// ── GALERÍA DEL MODAL (múltiples fotos: imagen principal + miniaturas) ──
let galeriaFotos = [];
let galeriaIndice = 0;
 
function renderizarGaleria() {
  const wrap = document.getElementById('modalImg');
 
  // Sin fotos: se mantiene el fallback de emoji, sin flechas ni miniaturas
  if (galeriaFotos.length === 0) {
    wrap.innerHTML = `
      <div class="galeria-principal">
        <div class="producto-emoji modal-visual">${document.getElementById('modalProducto').dataset.emoji || '✦'}</div>
      </div>`;
    return;
  }
 
  const hayVarias = galeriaFotos.length > 1;
 
  wrap.innerHTML = `
    <div class="galeria-principal">
      ${hayVarias ? `<button class="galeria-flecha galeria-flecha-izq" onclick="cambiarImagenModal(-1)" aria-label="Foto anterior">‹</button>` : ''}
      <img class="modal-visual" src="${galeriaFotos[galeriaIndice]}" alt="Foto ${galeriaIndice + 1}">
      ${hayVarias ? `<button class="galeria-flecha galeria-flecha-der" onclick="cambiarImagenModal(1)" aria-label="Foto siguiente">›</button>` : ''}
      ${hayVarias ? `<span class="galeria-contador">${galeriaIndice + 1} / ${galeriaFotos.length}</span>` : ''}
    </div>
    ${hayVarias ? `
      <div class="galeria-miniaturas">
        ${galeriaFotos.map((f, i) => `
          <button class="galeria-mini ${i === galeriaIndice ? 'activa' : ''}" onclick="seleccionarImagenModal(${i})" aria-label="Ver foto ${i + 1}">
            <img src="${f}" alt="Miniatura ${i + 1}">
          </button>
        `).join('')}
      </div>` : ''}
  `;
  inicializarSwipeGaleria();
}
 
export function cambiarImagenModal(delta) {
  if (galeriaFotos.length === 0) return;
  galeriaIndice = (galeriaIndice + delta + galeriaFotos.length) % galeriaFotos.length;
  renderizarGaleria();
}
 
export function seleccionarImagenModal(i) {
  galeriaIndice = i;
  renderizarGaleria();
}
 
// Swipe táctil simple, sin librerías: compara posición inicial y final del toque
function inicializarSwipeGaleria() {
  const principal = document.querySelector('#modalImg .galeria-principal');
  if (!principal || galeriaFotos.length <= 1) return;
 
  let xInicio = null;
  principal.addEventListener('touchstart', (e) => { xInicio = e.touches[0].clientX; }, { passive: true });
  principal.addEventListener('touchend', (e) => {
    if (xInicio === null) return;
    const diferencia = e.changedTouches[0].clientX - xInicio;
    if (Math.abs(diferencia) > 40) cambiarImagenModal(diferencia < 0 ? 1 : -1);
    xInicio = null;
  }, { passive: true });
}
 
export function abrirModalProducto(id) {
  const p = obtenerProductoPorId(id);
  if (!p) return;
  cantidadModal = 1;
  galeriaFotos = p.fotos && p.fotos.length ? p.fotos : [];
  galeriaIndice = 0;
 
  const estado = obtenerEstadoStock(p.stock);
  const modal = document.getElementById('modalProducto');
  modal.dataset.emoji = p.emoji || '✦';
 
  renderizarGaleria();
  document.getElementById('modalNombre').textContent = p.nombre;
  document.getElementById('modalDescripcion').textContent = p.descripcion;
  document.getElementById('modalMaterial').textContent = p.material;
  document.getElementById('modalPrecio').textContent = formatearPrecio(p.precio);
  document.getElementById('modalStock').textContent = estado.texto;
  document.getElementById('modalStock').className = `producto-stock ${estado.clase}`;
  document.getElementById('modalCantidad').textContent = cantidadModal;
  modal.dataset.id = id;
 
  modal.classList.add('abierto');
  document.getElementById('modalOverlay').classList.add('abierto');
}
 
export function cerrarModalProducto() {
  document.getElementById('modalProducto').classList.remove('abierto');
  document.getElementById('modalOverlay').classList.remove('abierto');
}
 
// Flechas del teclado navegan la galería solo con el modal abierto
document.addEventListener('keydown', (e) => {
  const modalAbierto = document.getElementById('modalProducto')?.classList.contains('abierto');
  if (!modalAbierto) return;
  if (e.key === 'ArrowRight') cambiarImagenModal(1);
  if (e.key === 'ArrowLeft')  cambiarImagenModal(-1);
});
 
export function cambiarCantidadModal(delta) {
  const modal = document.getElementById('modalProducto');
  const p = obtenerProductoPorId(modal.dataset.id);
  if (!p) return;
  cantidadModal = Math.min(Math.max(cantidadModal + delta, 1), p.stock);
  document.getElementById('modalCantidad').textContent = cantidadModal;
}
 
export function agregarDesdeModal() {
  const modal = document.getElementById('modalProducto');
  const id = modal.dataset.id;
  manejarAgregar(id, cantidadModal);
  cerrarModalProducto();
}
 
// ── TOAST ────────────────────────────────────────────────────────
let timerToast;
export function mostrarToast(msg) {
  if (!msg) return;
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('visible');
  clearTimeout(timerToast);
  timerToast = setTimeout(() => t.classList.remove('visible'), 2400);
}
 
// ── ACCIONES DE CARRITO (conectan carrito.js con la interfaz) ──
export function manejarAgregar(id, cantidad = 1) {
  const { ok, mensaje } = agregarAlCarrito(id, cantidad);
  mostrarToast(mensaje);
  if (ok) actualizarCarritoUI();
}
 
export function manejarQuitar(id) {
  quitarDelCarrito(id);
  actualizarCarritoUI();
}
 
export function manejarCambioCantidad(id, delta) {
  const { mensaje } = cambiarCantidad(id, delta);
  if (mensaje) mostrarToast(mensaje);
  actualizarCarritoUI();
}
 
export function actualizarCarritoUI() {
  const carrito = obtenerCarrito();
  document.getElementById('cartCount').textContent = obtenerCantidadTotal();
  document.getElementById('carritoTotal').textContent = formatearPrecio(obtenerTotal());
 
  const itemsEl = document.getElementById('carritoItems');
  const footer  = document.getElementById('carritoFooter');
 
  if (carrito.length === 0) {
    itemsEl.innerHTML = `
      <div class="carrito-vacio">
        <div class="icono">🛍</div>
        <p>Tu carrito está vacío</p>
      </div>`;
    footer.style.display = 'none';
    return;
  }
 
  footer.style.display = 'block';
  itemsEl.innerHTML = carrito.map(c => `
    <div class="carrito-item">
      <div class="carrito-item-icono">${visualProducto(c)}</div>
      <div class="carrito-item-info">
        <div class="carrito-item-nombre">${c.nombre}</div>
        <div class="carrito-item-precio">${formatearPrecio(c.precio)}</div>
        <div class="controles-qty">
          <button class="qty-btn" onclick="manejarCambioCantidad('${c.id}', -1)">−</button>
          <span class="qty-num">${c.qty}</span>
          <button class="qty-btn" onclick="manejarCambioCantidad('${c.id}', +1)">+</button>
        </div>
      </div>
      <button class="btn-eliminar" onclick="manejarQuitar('${c.id}')">✕</button>
    </div>
  `).join('');
 
  document.getElementById('waLink').href = construirLinkWhatsapp();
}
 
export function abrirCerrarCarrito() {
  document.getElementById('carritoOverlay').classList.toggle('abierto');
  document.getElementById('carritoDrawer').classList.toggle('abierto');
}
 
// ── FAQ (acordeón) ───────────────────────────────────────────────
export function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const abierto = item.classList.contains('abierto');
 
  document.querySelectorAll('.faq-item.abierto').forEach(i => {
    i.classList.remove('abierto');
    i.querySelector('.faq-pregunta').setAttribute('aria-expanded', 'false');
  });
 
  if (!abierto) {
    item.classList.add('abierto');
    btn.setAttribute('aria-expanded', 'true');
  }
}
 
// ── ANIMACIONES AL HACER SCROLL (sutiles, sin librerías) ────────
let observer;
function observarReveals() {
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}
 
// ── INICIALIZACIÓN GENERAL DE LA INTERFAZ ───────────────────────
export function inicializarUI() {
  actualizarCatalogo();
  renderizarDestacados();
  actualizarCarritoUI();
  inicializarBuscadorYOrden();
  observarReveals();
}