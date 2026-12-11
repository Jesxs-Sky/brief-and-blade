export const SAMPLE_BRIEFS = [
  {
    id: "01",
    code: "BB-01",
    sector: "Tostaduría artesanal",
    category: "Editorial / Impresión",
    format: "Cartel A3 · 2:3",
    bleed: "3 mm",
    safeMargin: "12 mm",
    bladeRule:
      "Sangrado perimetral de 3 mm y margen de seguridad interno de 12 mm para que ningún texto o marca quede atrapado en el corte.",
    title: "Lanzamiento de cosecha de altura y cata abierta",
    brief:
      "Diseña un cartel informativo para cafetería de especialidad que destaque el origen del lote, el perfil de taza y la fecha de cata sin invadir los bordes de corte.",
    constraints: [
      "Máximo 2 tintas o 2 colores dominantes",
      "Sin fotografía de stock genérica",
      "Jerarquía tipográfica legible a distancia",
    ],
    checklist: [
      "Ningún texto o logotipo entra dentro del margen de seguridad",
      "Los fondos a borde cubren el sangrado de 3 mm",
      "El titular principal destaca antes que el detalle secundario",
    ],
  },
  {
    id: "02",
    code: "BB-02",
    sector: "Editorial independiente",
    category: "Empaque / Editorial",
    format: "Folleto díptico · 148 × 210 mm",
    bleed: "3 mm",
    safeMargin: "12 mm",
    bladeRule:
      "Reserva limpia en pliegues y margen perimetral para evitar quiebre de tinta, encabezados apretados o cortes imprecisos.",
    title: "Guía de lectura y cronograma de feria de libro",
    brief:
      "Organiza una pieza impresa compacta con índice de mesas, horarios y mapa esquemático del recinto manteniendo bloques de texto limpios y respirados.",
    constraints: [
      "Jerarquía clara entre programa, horarios y sedes",
      "Alineación estable en columnas o rejilla",
      "Extensión de fondos y pliegos hasta el sangrado",
    ],
    checklist: [
      "No hay títulos o cotas pegados al borde de corte",
      "El contraste se mantiene en cuerpos pequeños",
      "La lectura fluye sin saturar el espacio disponible",
    ],
  },
  {
    id: "03",
    sector: "Estudio de cerámica",
    category: "Identidad / Social",
    format: "Etiqueta de empaque · 85 × 120 mm",
    bleed: "3 mm",
    safeMargin: "12 mm",
    bladeRule:
      "Zona crítica centrada y margen libre de texto para que el troquel o recorte no afecte códigos ni notas clave.",
    title: "Serie numerada de piezas utilitarias de gres",
    brief:
      "Compón una etiqueta sobria para cajas de vajilla hecha a mano con código de pieza, cuidado de uso y acento bermellón medido.",
    constraints: [
      "Uso intencional de espacio negativo y proporción cálida",
      "Pesos tipográficos contenidos (400, 500 y 600)",
      "Sin bordes decorativos pegados al filo",
    ],
    checklist: [
      "El código de serie y las cotas son legibles con tabular-nums",
      "Los bordes respiran sin sensación de encierro",
      "El acento bermellón se reserva para puntos clave",
    ],
  },
];

export const sampleBriefs = SAMPLE_BRIEFS;