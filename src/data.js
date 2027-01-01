// =====================================================
// DATOS DEL NEGOCIO: aquí se edita todo el contenido
// =====================================================

export const business = {
  name: 'R8 Distribuidores',
  whatsapp: '51971380158', // código de país + número, sin + ni espacios
  email: 'ventas@r8distribuidores.com',
  ruc: '10400359640',
  direccion: 'Comas, Lima, Perú',
  zone: 'Delivery en Lima y Callao. Envíos a todo el Perú',
  hours: 'Atención por WhatsApp las 24 horas',
  // Contador de visitas: funciona solo, sin cuenta. Opcional: si creas una cuenta gratis en
  // goatcounter.com, pon aquí tu código para ver además estadísticas (países, celular, etc.).
  goatcounter: '',
}

// Crea el enlace de WhatsApp con el mensaje ya escrito
export const waLink = (text) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`

// La lista de productos del catálogo está en src/inventory.js

export const reasons = [
  { title: 'Trato directo', text: 'Hablas con quien te atiende, sin intermediarios.' },
  { title: 'Respuesta rápida', text: 'Cotizamos y confirmamos disponibilidad por WhatsApp.' },
  { title: 'Entrega coordinada', text: 'Delivery en Lima y Callao y envíos a todo el Perú.' },
  { title: 'Calidad verificable', text: 'Cada producto con lote y fecha de vencimiento. Certificado de análisis (COA) a pedido.' },
]

export const steps = [
  { title: 'Escríbenos', text: 'Cuéntanos qué producto necesitas y la cantidad aproximada.' },
  { title: 'Recibe tu cotización', text: 'Te enviamos precio y disponibilidad.' },
  { title: 'Confirma y recibe', text: 'Coordinamos el pago y te lo llevamos por delivery.' },
]

// Carrusel de la portada. Para usar fotos propias, reemplaza los archivos de
// public/carrusel/ (puedes usar .jpg: cambia también el nombre en "image").
// "category" es la categoría del catálogo que se abre con "Ver productos".
export const slides = [
  {
    tag: 'Insumos químicos',
    title: 'Activos y materias primas de alta calidad',
    text: 'Principios activos, ácidos, vitaminas y excipientes para farmacia y cosmética.',
    image: 'carrusel/insumos-quimicos.svg',
    alt: 'Matraces y frascos de laboratorio con insumos químicos',
    category: 'Activos farmacéuticos y cosméticos',
    tone: 'blue',
  },
  {
    tag: 'Preparados magistrales',
    title: 'Todo para tus fórmulas magistrales',
    text: 'Bases, emulsionantes, ceras y excipientes para cremas, cápsulas y geles.',
    image: 'carrusel/preparados-magistrales.svg',
    alt: 'Mortero, cápsulas y potes de crema para preparados magistrales',
    category: 'Excipientes',
    tone: 'red',
  },
  {
    tag: 'Material médico',
    title: 'Material para consultorios ecográficos',
    text: 'Gel para ecografía, guantes, papel sabanilla, papel térmico y preservativos.',
    image: 'carrusel/material-medico.jpg',
    alt: 'Gel para ecografía, guantes, papel sabanilla, papel térmico Durico y preservativos',
    category: 'Material médico',
    tone: 'deep',
    fit: 'contain', // muestra la foto completa, sin recortar
  },
]

// =====================================================
// MISIÓN, VISIÓN Y VALORES (sección "Quiénes somos")
// =====================================================
export const mision =
  'Abastecer a farmacias magistrales, laboratorios, emprendimientos cosméticos y consultorios con insumos químicos y material médico de calidad, con atención directa, precios justos y entregas puntuales.'

export const vision =
  'Ser el distribuidor de confianza en insumos para preparados magistrales y cosmética en el Perú, reconocido por la calidad de sus productos y la cercanía con cada cliente.'

export const valores = [
  { title: 'Calidad', text: 'Trabajamos con insumos de proveedores confiables.' },
  { title: 'Honestidad', text: 'Precios claros y disponibilidad real.' },
  { title: 'Compromiso', text: 'Cumplimos lo que acordamos con cada cliente.' },
  { title: 'Rapidez', text: 'Respondemos y entregamos a tiempo.' },
]

// =====================================================
// ALERTA DE NUEVO INGRESO (aviso en el centro al entrar a la página)
// Para quitarla pon activa: false. Para cambiarla, edita los textos.
// "productos" son los nombres que el cliente marca para cotizar.
// "buscar" es la palabra que se busca en el catálogo al pulsar "Ver en el catálogo".
// =====================================================
export const alerta = {
  activa: true,
  etiqueta: 'Nuevo ingreso · Stock disponible',
  titulo: 'Nuevo ingreso:',
  resaltado: 'Icaridina',
  texto: 'Llegó la Icaridina, activo repelente de insectos inodoro y de textura ligera, ideal para lociones y sprays. También tenemos DEET y citronela: separa tu stock hoy.',
  nuevos: ['Icaridina'],
  productos: ['Icaridina', 'DEET', 'Aceite esencial de citronela'],
  // Código de cada producto: al marcarlo se abre su ficha con la especificación
  codigos: { Icaridina: 'R8-1054', DEET: 'R8-0719', 'Aceite esencial de citronela': 'R8-1053' },
  cantidades: ['1 kg', '5 kg', '10 kg', '25 kg o más'],
  beneficios: ['Respuesta en minutos', 'Envíos a todo el Perú', 'Factura o boleta'],
  buscar: 'icaridina',
}

// =====================================================
// CONTADORES (números que suben solos al llegar a la sección)
// "valor" es el número; "mas" agrega un + al final.
// =====================================================
export const contadores = [
  { valor: 1050, mas: true, texto: 'productos en catálogo' },
  { valor: 14, texto: 'categorías de insumos' },
  { valor: 24, sufijo: ' h', texto: 'de atención por WhatsApp' },
  { valor: 2, texto: 'líneas de WhatsApp para atenderte' },
]

// =====================================================
// TESTIMONIOS: escribe aquí opiniones REALES de tus clientes
// (con su permiso). Mientras la lista esté vacía, la sección no se muestra.
// Ejemplo: { texto: 'Me atendieron rápido y el producto llegó al día.', nombre: 'María P.', lugar: 'Botica en Lima' },
// =====================================================
export const testimonios = []

// =====================================================
// PREGUNTAS FRECUENTES (se abren al tocarlas)
// =====================================================
export const preguntas = [
  { p: '¿Cómo hago un pedido?', r: 'Marca los productos en el catálogo y pide tu cotización, o escríbenos por WhatsApp. Te respondemos con precio y disponibilidad.' },
  { p: '¿Hacen delivery?', r: 'Sí. Enviamos por delivery a tu planta, botica o consultorio. El costo depende de la distancia.' },
  { p: '¿Qué medios de pago aceptan?', r: 'Transferencia a nuestras cuentas BCP en soles o dólares y Yape. Te enviamos los datos al confirmar tu pedido.' },
  { p: '¿Emiten factura o boleta?', r: 'Sí, emitimos factura o boleta según lo que necesites. Indícalo al hacer tu pedido.' },
  { p: '¿En qué horario atienden?', r: 'Atendemos por WhatsApp las 24 horas. Escríbenos y te respondemos lo antes posible.' },
  { p: '¿No encuentras un producto?', r: 'Escríbenos por WhatsApp con el nombre del insumo: lo consultamos con nuestros proveedores y te confirmamos.' },
]
