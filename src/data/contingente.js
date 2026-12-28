export const colectivo = {
  nombre: "CONTINGENTE",
  subtitulo: "Geografía crítica, investigación militante y cartografía desde abajo",
  manifiesto:
    "Un pie en la academia y un pie en la militancia. Agrupamos un colectivo interdisciplinario e interseccional para acompañar luchas y procesos colectivos de movimientos sociales en defensa de sus territorios.",
  mision:
    "Acompañar luchas y procesos colectivos de movimientos sociales para apoyar en la defensa de sus territorios mediante conocimiento situado y cartografía social.",
  vision:
    "Aportar en la transformación social del Perú desde la agencia de los habitantes de territorios amenazados por despojos, articulando redes de geografía crítica en América Latina.",
  principios: [
    {
      titulo: "Horizontalidad y acompañamiento",
      detalle: "Énfasis en los procesos antes que solo en los resultados, desde una mirada feminista, anticlasista y antirracista."
    },
    {
      titulo: "Rigurosidad académica y comprometida",
      detalle: "Investigación geográfica al servicio de la transformación social, con toma de postura y aporte a la opinión pública."
    },
    {
      titulo: "Justicia socioespacial y derechos de la Tierra",
      detalle: "Horizonte no antropocéntrico para visibilizar conflictos y fortalecer la agencia de organizaciones de base."
    },
    {
      titulo: "Articulación latinoamericana",
      detalle: "Diálogo con espacios hermanos como Ecorazonar (Perú), Colectivo de Geografía Crítica (Ecuador) e Iconoclasistas (Argentina)."
    }
  ]
};

export const ejes2026 = [
  {
    id: "activismo",
    numero: "01",
    titulo: "Activismo y Defensa Territorial",
    principio: "Principio militante",
    descripcion:
      "Acompañamiento comprometido con organizaciones de base territorial, reconociéndolas como actoras principales en la defensa de lo común.",
    acciones: [
      "Alianza con la Mesa de Trabajo de Parques Ecológicos (San Juan de Miraflores / Lima Sur).",
      "Diseño y aplicación de metodologías propias de cartografía social replicable.",
      "Hackatones, clínicas SIG y diálogos de saberes para incidencia local.",
      "Prácticas de cuidado, autocuidado y sostenimiento afectivo del colectivo."
    ],
    color: "bg-lime-300"
  },
  {
    id: "autosostenimiento",
    numero: "02",
    titulo: "Cursos de SIG y Geotecnología",
    principio: "Principio de auto-sostenimiento",
    descripcion:
      "Generación ética y autónoma de recursos mediante oferta formativa y servicios geotecnológicos alineados a necesidades territoriales.",
    acciones: [
      "Talleres de QGIS para defensa territorial, SIG e interculturalidad, y SIG y género (cuidados).",
      "Formación especializada: Google Earth Engine para ciudades, Power BI e IA aplicada a mapas.",
      "Geotecnología a medida: geovisores interactivos y mapas narrativos para organizaciones y ONGs.",
      "Tarifas solidarias y becas para activistas y organizaciones de base."
    ],
    color: "bg-amber-300"
  },
  {
    id: "investigacion",
    numero: "03",
    titulo: "Auto-formación e Investigación",
    principio: "Pensamiento y acción",
    descripcion:
      "Producción colectiva de conocimiento territorial con impacto público, laboratorio de métodos y cartoteca abierta.",
    acciones: [
      "Espacio interno de lectura crítica y revisión entre pares de tesis e investigaciones.",
      "Líneas temáticas: justicia socioambiental, minería/economías ilegales y territorialidad electoral.",
      "Repositorio abierto de capas (GeoJSON), tableros y diagnósticos curados.",
      "Desarrollo abierto de la plataforma web y geovisores de Contingente."
    ],
    color: "bg-sky-300"
  }
];

export const proyectosMapa = [
  {
    id: "parques-sjm",
    nombre: "Defensa de Parques Ecológicos – Lima Sur",
    territorio: "San Juan de Miraflores, Lima",
    eje: "Activismo",
    coords: [-12.163, -76.963],
    zoom: 14,
    resumen:
      "Mapeo colaborativo y diagnóstico socioespacial junto a la Mesa de Trabajo de Parques Ecológicos frente a riesgos de privatización y estancamientos legales."
  },
  {
    id: "amazonia-derrames",
    nombre: "Monitoreo Territorial y Derrames en la Amazonía",
    territorio: "Cuencas Amazónicas, Perú",
    eje: "Investigación y Alianzas",
    coords: [-4.52, -75.35],
    zoom: 8,
    resumen:
      "Sistematización cartográfica en articulación con Ecorazonar y organizaciones indígenas sobre pasivos ambientales y defensa del territorio."
  },
  {
    id: "mineria-ddhh",
    nombre: "Cartografía de Economías Ilegales y Derechos Humanos",
    territorio: "Territorios del interior, Perú",
    eje: "Investigación",
    coords: [-12.95, -70.55],
    zoom: 9,
    resumen:
      "Análisis espacial de conflictos socioambientales asociados a minería informal/artesanal con enfoque de derechos humanos."
  }
];

export const equipo = [
  {
    nombre: "Maca",
    rol: "Desarrollo Web y Comunicación",
    especialidad: "Geografía Crítica · SIG · Cartografía Web",
    bio: "Geógrafa enfocada en planificación territorial, sistemas de información geográfica y desarrollo de herramientas cartográficas abiertas para la defensa de lo común.",
    foto: "/img/equipo-placeholder.webp",
    enlace: "https://github.com"
  },
  {
    nombre: "Kike",
    rol: "Articulación Territorial y Urbano",
    especialidad: "Mapeos Comunitarios · Espacios Públicos",
    bio: "Acompañamiento de procesos organizativos urbanos y diseño de protocolos colaborativos junto a organizaciones de base en Lima Sur.",
    foto: "/img/equipo-placeholder.webp",
    enlace: ""
  },
  {
    nombre: "Kelly",
    rol: "Formación y Alianzas",
    especialidad: "SIG · Análisis Territorial · Redes",
    bio: "Articulación interinstitucional con colectivos hermanos y diseño de espacios formativos de geotecnología crítica.",
    foto: "/img/equipo-placeholder.webp",
    enlace: ""
  },
  {
    nombre: "Ana Paula",
    rol: "Investigación y Justicia Socioambiental",
    especialidad: "Conflictos Socioambientales · Derechos Humanos",
    bio: "Análisis espacial de economías ilegales, extractivismo y acompañamiento metodológico en líneas de investigación colectiva.",
    foto: "/img/equipo-placeholder.webp",
    enlace: ""
  },
  {
    nombre: "Kovi",
    rol: "Incidencia y Difusión",
    especialidad: "Ecología Política · Defensa Territorial",
    bio: "Sistematización de experiencias territoriales, diálogo de saberes y articulación con organizaciones amazónicas y urbanas.",
    foto: "/img/equipo-placeholder.webp",
    enlace: ""
  },
  {
    nombre: "Tania",
    rol: "Pedagogía y Teoría Crítica",
    especialidad: "Planificación Urbana · Debates Ambientales",
    bio: "Coordinación de espacios internos de lectura crítica, análisis de políticas ambientales y formación universitaria.",
    foto: "/img/equipo-placeholder.webp",
    enlace: ""
  }
];