  /* ============================================================
   PRODUCTOS.JS
   Responsabilidad única: datos del catálogo + funciones puras
   para leerlos (filtrar, buscar, ordenar, formatear).
   No toca el DOM. Si mañana cambian de rubro, solo se edita
   el array "productos" de este archivo.
   ============================================================ */
 
// ── CATÁLOGO ───────────────────────────────────────────────────
// Campos de cada producto:
//   id, cat, nombre, precio, stock  → obligatorios (ya existían)
//   descripcion, material           → nuevos, para tarjeta/modal
//   foto / emoji                    → visual (uno de los dos)
//   badge                           → 'nuevo' | 'oferta' | 'vendido' | null
//   destacado                       → true = aparece en "Nuevos ingresos"
export const productos = [
  // ── AROS ──────────────────────────────────────────────────
  { id:'AR-001', cat:'aros', nombre:'Aros argollas rectangulares Blanco/Verde', descripcion:'pendientes retro en forma de U, con incrustaciones de resina en tono dorado', material:'Acero quirúrgico', precio:15000, stock:2, fotos:['./imagen/catalogo/retro blanco.png','./imagen/catalogo/retro verde.png'], badge:null, destacado:false },
  { id:'AR-002', cat:'aros', nombre:'Set x3 de argollas vintage con strass de colores', descripcion:'Conjuntos de Argollas doradas con strass de colores vintage.', material:'Chapado de oro 14 kilates', precio:8000, stock:4, fotos:['./imagen/catalogo/set3 colores1..jpeg','./imagen/catalogo/set3 colores2.jpeg','./imagen/catalogo/set3 colores3..jpeg','./imagen/catalogo/set3 colores4.jpeg'], badge:'nuevo', destacado:true },
  { id:'AR-003', cat:'aros', nombre:'Aros simples con strass',    descripcion:'Aros chapados en oro, cobre, circonita sintetica colorida.', material:'Baño de oro', precio:13000, stock:1, fotos:['./imagen/catalogo/aros simples colores.jpeg'], badge:null, destacado:false },
  { id:'AR-004', cat:'aros', nombre:'Set Corazones',               descripcion:'Set de pendiente de corazon con degradado doble cara y pulidos.', material:'Acero quirúrgico',  precio:8000,  stock:7, fotos:['./imagen/catalogo/set corazones1.jpeg','./imagen/catalogo/set corazones bordo.webp'], badge:'vendido', destacado:false },
  { id:'AR-005', cat:'aros', nombre:'Argollas retro Chinos Azules de Cerámica con Forma de Corazón',descripcion:'Argollas con dije en Porcelana Tsinghua de Acero Inoxidable.', material:'Cerámica y acero',  precio:15000, stock:1, fotos:['./imagen/catalogo/corazon ceramica.avif'], badge:null, destacado:false },
  { id:'AR-006', cat:'aros', nombre:'Argollas retro incrustadas',         descripcion:'Aros Retro en Forma de U, Incrustados con Zirconia Cúbica Sintética',       material:'Baño de oro', precio:10500, stock:3, fotos:['./imagen/catalogo/con incrustaciones.avif','./imagen/catalogo/con incrustaciones2.avif'], badge:null, destacado:false },
  { id:'AR-007', cat:'aros', nombre:'Argollas bicolor con argollas pequeñas', descripcion:'Aros Hipoaergénicos dorados con argollas mini plataeadas',          material:'Baño de oro',       precio:10500, stock:1, fotos:['./imagen/catalogo/aros argollitas plata.avif','./imagen/catalogo/aros con argolitas2.avif','./imagen/catalogo/aros con argollitas3.avif'], badge:null, destacado:false },
  { id:'AR-008', cat:'aros', nombre:'Argollas doradas', descripcion:'Argollas doradas con textura de arroz,tejidos y gota.',  material:'acero inoxidable',       precio:10500, stock:5, fotos:['./imagen/catalogo/argolla1.avif','./imagen/catalogo/argolla2.avif','./imagen/catalogo/argolla3.avif','./imagen/catalogo/aros gota.avif'], badge:null, destacado:false },
  { id:'AR-009', cat:'aros', nombre:'Combo Especial 3 piezas',            descripcion:'Set de 3 piezas .',        material:'Variado',           precio:15000, stock:2, fotos:['./imagen/catalogo/combox3.avif','./imagen/catalogo/combox3..avif'], badge:'oferta', destacado:true },
  { id:'AR-010', cat:'aros', nombre:'Aros de zirconia incrustadas',         descripcion:'Argollas de zirconia incrustadas chapadas en oro.', material:'chapadas en oro',       precio:10000, stock:2, fotos:['./imagen/catalogo/argollas doradas.jpeg','./imagen/catalogo/argollas doradas1.jpeg'], badge:null, destacado:false },
  { id:'AR-011', cat:'aros', nombre:'Juego 3 argollas ',         descripcion:'Set de 3 argollas retro para una sola oreja con Incrustaciones de Circonita Sintética en Forma de U.',        material:'Acero quirúrgico',  precio:13000, stock:2, fotos:['./imagen/catalogo/argollas rect3.png','./imagen/catalogo/argollas rectx3.avif'], badge:null, destacado:false },
  { id:'AR-012', cat:'aros', nombre:'Aros colgantes dorados',     descripcion:'Aros Superficie Ancha Calada Incrustado con Múltiples Filas de Piedras de Zirconia.', material:'Baño de oro', precio:16500, stock:1, fotos:['./imagen/catalogo/fashion dorados.jpeg'], badge:'nuevo', destacado:true },
  { id:'AR-013', cat:'aros', nombre:'Aros colgantes doble argolla',       descripcion:'Aros colgantes con doble argolla dorada con incrustaciones de circonita sintética y forma de cadena.',      material:'Baño de oro',       precio:12000, stock:1, fotos:['./imagen/catalogo/forma decadena1.avif','./imagen/catalogo/forma decadena.avif'], badge:null, destacado:false },
  { id:'AR-014', cat:'aros', nombre:'Aro Colgante cadena',          descripcion:'Aros colgantes cadena con borlas largas en forma de onda .',           material:'acero inoxidable',       precio:12000, stock:1, fotos:['./imagen/catalogo/colgante cadena0.avif','./imagen/catalogo/colgante cadena.avif','./imagen/catalogo/colgante cadena1.avif'], badge:null, destacado:false },
  { id:'AR-015', cat:'aros', nombre:'Aros abeja dorados',    descripcion:'Diseño de abeja dorada colgante con incrustaciones.',           material:'chapado en oro',       precio:16500, stock:1, fotos:['./imagen/catalogo/abeja.png','./imagen/catalogo/abeja1.jpeg'], badge:null, destacado:false },
  { id:'AR-016', cat:'aros', nombre:'Aros dorados con incrustaciones',     descripcion:'Aros dorados retro en forma de U con tres garras y pedrería incrustada en forma de copo de nieve.',   material:'enchapado en oro',       precio:15000, stock:1, fotos:['./imagen/catalogo/copo garra0.jpeg','./imagen/catalogo/copos garras.avif','./imagen/catalogo/copo garra1.avif'], badge:null, destacado:false },
  { id:'AR-017', cat:'aros', nombre:'Aros colgantes asimétricos', descripcion:'Diseño asimétrico estilo Pintura al Óleo Abstracta Literaria Vintage Francesa.',      material:'Enchapado en oro',       precio:14000, stock:1, fotos:['./imagen/catalogo/manitos pintura.avif','./imagen/catalogo/aros con mano.avif'], badge:null, destacado:false },
  { id:'AR-018', cat:'aros', nombre:'Aros colgantes plata y oro mate',    descripcion:'colgantes geométricos minimalistas de estilo retro.',        material:'Acero bicolor',     precio:18000, stock:1, fotos:['./imagen/catalogo/bicolor1.avif','./imagen/catalogo/bicolor.jpeg'], badge:null, destacado:false },
  { id:'AR-019', cat:'aros', nombre:'Argollas doradas tejidos',    descripcion:'colgantes Tejidos en Forma de Aro Curvado.',        material:'enchapado en oro',     precio:10500, stock:2, fotos:['./imagen/catalogo/tejidos curvados2.avif','./imagen/catalogo/tejidos en forma curvado.avif'], badge:null, destacado:false },
  // ── PULSERAS ───────────────────────────────────────────────
  // ── PULSERAS ───────────────────────────────────────────────
  { id:'PUL-001', cat:'pulseras', nombre:'Pulseras x3//x4', descripcion:'Set de 3 o 4 pulseras finas para combinar, varios modelos.', material:'varios', precio:8000,  stock:7, fotos:['./imagen/catalogo/pulx4.jpeg','./imagen/catalogo/pulx4..jpeg','./imagen/catalogo/pulx3p.jpeg','./imagen/catalogo/pulx3d.jpeg','./imagen/catalogo/pulx4.1.jpeg',
    './imagen/catalogo/pulx4.2.jpeg','./imagen/catalogo/pulx5.jpeg'], badge:'vendido', destacado:false },
  { id:'PUL-002', cat:'pulseras', nombre:'Pulseras 3 colores trenzada', descripcion:'Trío de pulseras en tonos dorados Trenzada de Acero Inoxidable .', material:'acero inoxidable', precio:16500, stock:1, fotos:['./imagen/catalogo/pulsera trenzada.jpeg','./imagen/catalogo/pulsera 3 colores.jpeg'], badge:null, destacado:false },
  { id:'PUL-003', cat:'pulseras', nombre:'Pulsera imantada de cueros', descripcion:'Pulsera trenzada de cuero sintético bohemio, de múltiples capas, hecha a mano, con broche magnético.', material:'Cuero sintetico', precio:15000, stock:1, fotos:['./imagen/catalogo/pulsera cuero1.jpeg','./imagen/catalogo/pulsera cuero.jpeg'], badge:null, destacado:false },
  { id:'PUL-004', cat:'pulseras', nombre:'Pulseras de puño abierto', descripcion:'Pulseras de puño abierto de múltiples hebras.', material:'enchapado en oro', precio:11500, stock:3, fotos:['./imagen/catalogo/pulsera hilo.avif','./imagen/catalogo/pulsera hilo1.avif','./imagen/catalogo/hilos negro.jpeg'], badge:null, destacado:false },
  // ── CADENAS ────────────────────────────────────────────────
  { id:'COL-001', cat:'cadenas', nombre:'Collar con dije corazón dorado', descripcion:'Cadena gruesa en forma de corazón de estilo minimalista, cadena con patrón trenzado.', material:'Enchapado en oro', precio:13500, stock:1, fotos:['./imagen/catalogo/cadena corazon dorado.avif','./imagen/catalogo/cadena corazon dorado1.avif'], badge:null, destacado:false },
  { id:'COL-002', cat:'cadenas', nombre:'Collar con corazones plateados', descripcion:'Collar con colgante de corazón estilo retro, cadena con múltiples diseños de corazones,.', material:'Acero plateado', precio:18500, stock:1, fotos:['./imagen/catalogo/cadena corazones plata.avif','./imagen/catalogo/cadena corazones plata2.avif'], badge:null, destacado:false },
  { id:'COL-003', cat:'cadenas', nombre:'Cadena con círculo dorado', descripcion:'Cadena minimalista con Placa Geométrica Redonda y Cadena de Hueso de Serpiente.', material:'Enchapado en oro', precio:19000, stock:1, fotos:['./imagen/catalogo/cadena circulo.avif','./imagen/catalogo/cadena ciirculo2.avif','./imagen/catalogo/cadena circulo2.avif'], badge:null, destacado:false },
  { id:'COL-004', cat:'cadenas', nombre:'Cadena dijes corazones NAIF dorado', descripcion:'Juego de 2 piezas de collares con dijes y collar multicolgante con cuentas de rocalla de colores.', material:'Baño de oro', precio:12000, stock:1, fotos:['./imagen/catalogo/cadena naif2.avif','./imagen/catalogo/cadena naif.avif','./imagen/catalogo/cadena naif1.avif'], badge:'oferta', destacado:false },
  { id:'COL-005', cat:'cadenas', nombre:'Gargantilla Stainless Steel', descripcion:'Gargantilla moderna, de metal, trenzado de tres hebras dorado.', material:'Acero quirúrgico', precio:24000, stock:1, fotos:['./imagen/catalogo/cadena stainless stel.avif','./imagen/catalogo/cadena stainless stel1.avif'], badge:'nuevo', destacado:true },
  { id:'COL-006', cat:'cadenas', nombre:'Gargantilla plumas negras', descripcion:'Cadena de Clavícula con Borla de Pluma Artificial Larga Negra.', material:'Acero y plumas', precio:16000, stock:1, fotos:['./imagen/catalogo/gargantilla pluma.jpeg','./imagen/catalogo/cadena plumas2.avif','./imagen/catalogo/collar plumas.avif'], badge:null, destacado:false },
  { id:'COL-007', cat:'cadenas', nombre:'Colgante dorado regulable', descripcion:'Collar largo de acero inoxidable de alta calidad con cadenita de serpiente dorada.', material:'Acero inoxidable y enchapado en oro', precio:19000, stock:1, fotos:['./imagen/catalogo/collar regulable.avif','./imagen/catalogo/collar regulable1.avif','./imagen/catalogo/collar regulable3.avif'], badge:null, destacado:false },
  // ── ACCESORIOS ─────────────────────────────────────────────
  { id:'ANI-001', cat:'accesorios', nombre:'Anillos varios', descripcion:'Anillos de acero inoxidable y acrilicos varios modelos.', material:'acrilico y acero inoxidable', precio:3000, stock:8, fotos:['./imagen/catalogo/anillos negros modelo varios.jpeg','./imagen/catalogo/anillos1.avif','./imagen/catalogo/anilllos.avif'], badge:null, destacado:false },
];
 
 
// ── HELPERS DE FORMATO ─────────────────────────────────────────
export function formatearPrecio(n) {
  return '$' + n.toLocaleString('es-AR');
}
 
// Devuelve el estado visual del stock: texto, color y clase CSS.
// Reglas: 0 = agotado · 1-2 = últimas unidades · 3+ = disponible
export function obtenerEstadoStock(stock) {
  if (stock <= 0)  return { texto: 'Agotado',           clase: 'stock-agotado'   };
  if (stock <= 2)  return { texto: 'Últimas unidades',  clase: 'stock-ultimas'   };
  return              { texto: 'Disponible',            clase: 'stock-disponible' };
}
 
export function obtenerBadgeInfo(badge) {
  const mapa = {
    nuevo:   { texto: 'Nuevo',        clase: 'badge-nuevo'   },
    oferta:  { texto: 'Oferta',       clase: 'badge-oferta'  },
    vendido: { texto: 'Más vendido',  clase: 'badge-vendido' },
  };
  return mapa[badge] || null;
}
 
 
// ── HELPERS DE LISTADO (filtrar + buscar + ordenar) ────────────
// Una sola función central: evita repetir la misma lógica en
// distintos lugares de la interfaz.
export function obtenerProductosVisibles({ categoria = 'all', busqueda = '', orden = '' } = {}) {
  let lista = categoria === 'all'
    ? [...productos]
    : productos.filter(p => p.cat === categoria);
 
  if (busqueda.trim()) {
    const q = busqueda.trim().toLowerCase();
    lista = lista.filter(p =>
      p.nombre.toLowerCase().includes(q) ||
      p.descripcion.toLowerCase().includes(q) ||
      p.cat.toLowerCase().includes(q)
    );
  }
 
  switch (orden) {
    case 'precio-asc':  lista.sort((a, b) => a.precio - b.precio); break;
    case 'precio-desc': lista.sort((a, b) => b.precio - a.precio); break;
    case 'nombre-asc':  lista.sort((a, b) => a.nombre.localeCompare(b.nombre)); break;
    case 'nombre-desc': lista.sort((a, b) => b.nombre.localeCompare(a.nombre)); break;
    case 'novedades':   lista.sort((a, b) => (b.destacado === true) - (a.destacado === true)); break;
    default: break; // sin orden = orden natural del catálogo
  }
 
  return lista;
}
 
export function obtenerProductoPorId(id) {
  return productos.find(p => p.id === id);
}
 
export function obtenerDestacados() {
  return productos.filter(p => p.destacado);
}
 
export function obtenerMasVendidos() {
  return productos.filter(p => p.badge === 'vendido');
}
 
