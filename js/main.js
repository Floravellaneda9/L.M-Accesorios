/* ============================================================
   MAIN.JS
   Punto de entrada. Conecta los módulos y expone en window
   las funciones que el HTML necesita para sus atributos onclick
   (tanto los del index.html como los generados dinámicamente
   por ui.js). Es la única parte del proyecto que "sabe" que
   existe un HTML con onclick; el resto de los módulos son
   independientes del DOM concreto.
   ============================================================ */
 
import {
  filtrarProductos, abrirModalProducto, cerrarModalProducto,
  cambiarCantidadModal, agregarDesdeModal, manejarAgregar,
  manejarQuitar, manejarCambioCantidad, abrirCerrarCarrito,
  toggleFaq, inicializarUI, cambiarImagenModal, seleccionarImagenModal,
} from './ui.js';
 
// Exponer al scope global: necesario porque los onclick del HTML
// (estático y generado) llaman a estas funciones por nombre.
window.filtrarProductos      = filtrarProductos;
window.abrirModalProducto    = abrirModalProducto;
window.cerrarModalProducto   = cerrarModalProducto;
window.cambiarCantidadModal  = cambiarCantidadModal;
window.agregarDesdeModal     = agregarDesdeModal;
window.manejarAgregar        = manejarAgregar;
window.manejarQuitar         = manejarQuitar;
window.manejarCambioCantidad = manejarCambioCantidad;
window.abrirCerrarCarrito    = abrirCerrarCarrito;
window.toggleFaq             = toggleFaq;
window.cambiarImagenModal    = cambiarImagenModal;
window.seleccionarImagenModal = seleccionarImagenModal;
 
// Cerrar modal con la tecla Escape (accesibilidad)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') cerrarModalProducto();
});
 
document.addEventListener('DOMContentLoaded', inicializarUI);
 
