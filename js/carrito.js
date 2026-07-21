/* ============================================================
   CARRITO.JS
   Responsabilidad única: estado del carrito y armado del
   mensaje de WhatsApp. No toca el DOM (eso es tarea de ui.js).
   ============================================================ */

import { obtenerProductoPorId, formatearPrecio } from './productos.js';

// ⚠️ Cambiá este número por el del emprendimiento
export const WHATSAPP = '5493816553102';

let carrito = [];

export function obtenerCarrito() {
  return carrito;
}

export function obtenerCantidadTotal() {
  return carrito.reduce((s, c) => s + c.qty, 0);
}

export function obtenerTotal() {
  return carrito.reduce((s, c) => s + c.precio * c.qty, 0);
}

// Devuelve { ok, mensaje } para que la interfaz muestre el toast correspondiente
export function agregarAlCarrito(id, cantidad = 1) {
  const prod = obtenerProductoPorId(id);
  if (!prod) return { ok: false, mensaje: 'Producto no encontrado' };

  const enCarrito = carrito.find(c => c.id === id);
  const qtyActual = enCarrito ? enCarrito.qty : 0;

  if (qtyActual + cantidad > prod.stock) {
    return { ok: false, mensaje: 'No hay más stock disponible' };
  }

  if (enCarrito) {
    enCarrito.qty += cantidad;
  } else {
    carrito.push({ ...prod, qty: cantidad });
  }

  return { ok: true, mensaje: `✓ ${prod.nombre.split(' ').slice(0, 3).join(' ')} agregado` };
}

export function quitarDelCarrito(id) {
  carrito = carrito.filter(c => c.id !== id);
}

// Devuelve { ok, mensaje } igual que agregarAlCarrito, para feedback consistente
export function cambiarCantidad(id, delta) {
  const item = carrito.find(c => c.id === id);
  const prod = obtenerProductoPorId(id);
  if (!item || !prod) return { ok: false, mensaje: '' };

  item.qty += delta;

  if (item.qty <= 0) {
    quitarDelCarrito(id);
    return { ok: true, mensaje: '' };
  }
  if (item.qty > prod.stock) {
    item.qty = prod.stock;
    return { ok: false, mensaje: 'Stock máximo alcanzado' };
  }
  return { ok: true, mensaje: '' };
}

// Arma el link de WhatsApp con el detalle del pedido
export function construirLinkWhatsapp() {
  const lineas = carrito.map(c =>
    `• ${c.nombre} x${c.qty} — ${formatearPrecio(c.precio * c.qty)}`
  ).join('\n');

  const total = obtenerTotal();
  const mensaje = `🛍 *Pedido L.M. Accesorios*\n\n${lineas}\n\n*Total: ${formatearPrecio(total)}*\n\n¡Hola! Acabo de agregar productos al carrito y quiero finalizar mi compra ✨`;

  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}
