export const SITE_CONFIG = {
  name: 'Equipamiento Comercial Orebol',
  shortName: 'Orebol',
  domain: 'orebol.com',
  phone: '956 14 14 15',
  phoneHref: 'tel:+34956141415',
  whatsapp: '+34956141415',
  whatsappMessage: 'Hola, me gustaría información sobre sus productos y servicios.',
  email: 'info@orebol.com',
  address: {
    street: 'Jerez de la Frontera',
    city: 'Jerez de la Frontera',
    province: 'Cádiz',
    country: 'España',
    postalCode: '11405',
    full: 'Jerez de la Frontera, Cádiz, España',
  },
  hours: {
    weekdays: 'Lunes a Viernes: 9:00 – 14:00 / 16:00 – 19:00',
    saturday: 'Sábado: 9:00 – 14:00',
    sunday: 'Domingo: Cerrado',
  },
  social: {
    facebook: 'https://facebook.com/orebol',
    instagram: 'https://instagram.com/orebol',
    linkedin: 'https://linkedin.com/company/orebol',
  },
  yearsInBusiness: 30,
}

export type Category = {
  slug: string
  name: string
  nameShort: string
  description: string
  longDescription: string
  icon: string
  products: Product[]
}

export type Product = {
  id: string
  name: string
  description: string
  brand?: string
  model?: string
  features?: string[]
}

export const CATEGORIES: Category[] = [
  {
    slug: 'maquinaria-hosteleria',
    name: 'Maquinaria de Hostelería',
    nameShort: 'Maquinaria',
    description: 'Cortadoras, picadoras, sierras y maquinaria profesional para hostelería',
    longDescription:
      'Ofrecemos una completa gama de maquinaria profesional para hostelería y restauración. Desde cortadoras de fiambre y embutidos hasta picadoras de carne industriales y sierras para huesos. Equipos de alto rendimiento pensados para el día a día de su negocio.',
    icon: 'Scissors',
    products: [
      {
        id: 'cortadora-fiambre-250',
        name: 'Cortadora de Fiambre 250mm',
        description: 'Cortadora profesional con hoja de acero inoxidable de 250mm, ideal para embutidos y quesos.',
        brand: 'Magriñá',
        model: 'CF-250',
        features: ['Hoja de 250mm en acero inoxidable', 'Motor de 150W', 'Bandeja de recogida desmontable', 'Regulación de grosor 0-15mm'],
      },
      {
        id: 'cortadora-fiambre-300',
        name: 'Cortadora de Fiambre 300mm Premium',
        description: 'Modelo profesional de alta capacidad con hoja de 300mm para establecimientos de gran volumen.',
        brand: 'Magriñá',
        model: 'CF-300P',
        features: ['Hoja de 300mm', 'Motor de 250W', 'Afilador integrado', 'Estructura en aluminio fundido'],
      },
      {
        id: 'picadora-carne-22',
        name: 'Picadora de Carne Nº22',
        description: 'Picadora industrial robusta con cabezal nº22, perfecta para carnicerías y restaurantes.',
        brand: 'Zanussi',
        model: 'PC-22',
        features: ['Capacidad 150 kg/h', 'Motor monofásico 0,75 CV', 'Incluye 3 discos', 'Cubeta de recepción grande'],
      },
      {
        id: 'picadora-carne-32',
        name: 'Picadora de Carne Industrial Nº32',
        description: 'Picadora de gran potencia para uso intensivo en carnicerías industriales y grandes establecimientos.',
        brand: 'Zanussi',
        model: 'PC-32',
        features: ['Capacidad 280 kg/h', 'Motor trifásico 1,5 CV', 'Cabezal nº32', 'Construcción en acero inoxidable'],
      },
      {
        id: 'sierra-huesos',
        name: 'Sierra para Huesos Vertical',
        description: 'Sierra de cinta vertical profesional para corte limpio de huesos y carne congelada.',
        brand: 'Magriñá',
        model: 'SH-420',
        features: ['Altura de corte 420mm', 'Motor 0,55 kW', 'Cinta bimetálica inoxidable', 'Mesa de trabajo en acero'],
      },
      {
        id: 'batidora-industrial',
        name: 'Batidora-Amasadora 10L',
        description: 'Amasadora planetaria de 10 litros con tres velocidades para uso profesional en cocinas y pastelerías.',
        brand: 'Teka',
        model: 'BA-10',
        features: ['Capacidad 10L', '3 velocidades + pulso', 'Accesorios: gancho, pala y globo', 'Motor 0,7 kW'],
      },
    ],
  },
  {
    slug: 'cocinas-industriales',
    name: 'Cocinas Industriales',
    nameShort: 'Cocinas',
    description: 'Cocinas, freidoras, planchas y hornos industriales para restauración profesional',
    longDescription:
      'Equipamos cocinas profesionales con la mejor maquinaria de cocción. Cocinas industriales a gas o eléctricas, freidoras de alta capacidad, planchas y hornos de convección para satisfacer las necesidades de cualquier negocio de restauración.',
    icon: 'Flame',
    products: [
      {
        id: 'cocina-gas-6-fuegos',
        name: 'Cocina Industrial a Gas 6 Fuegos',
        description: 'Cocina profesional a gas con 6 quemadores de alta potencia sobre horno piloto.',
        brand: 'Zanussi',
        model: 'CG-6F',
        features: ['6 quemadores de 4,5 kW c/u', 'Horno piloto inferior', 'Estructura en acero inoxidable AISI 304', 'Parrillas en fundición'],
      },
      {
        id: 'cocina-electrica-4-fuegos',
        name: 'Cocina Eléctrica 4 Fuegos con Horno',
        description: 'Cocina eléctrica de cuatro placas vitrocerámicas con horno de convección incorporado.',
        brand: 'Teka',
        model: 'CE-4F',
        features: ['4 placas vitrocerámicas', 'Horno convección 67L', 'Potencia total 12 kW', 'Panel de control digital'],
      },
      {
        id: 'freidora-electrica-10l',
        name: 'Freidora Eléctrica 10+10 Litros',
        description: 'Freidora doble cubeta eléctrica de alto rendimiento, ideal para frituras de gran volumen.',
        brand: 'Zanussi',
        model: 'FE-2x10',
        features: ['2 cubetas de 10L', 'Potencia 2x6 kW', 'Termostato de seguridad', 'Grifo de vaciado en cada cubeta'],
      },
      {
        id: 'plancha-lisa-acero',
        name: 'Plancha de Acero Lisa 60cm',
        description: 'Plancha profesional de acero rectificado de 60cm, para carnes, pescados y verduras.',
        brand: 'Zanussi',
        model: 'PL-600',
        features: ['Superficie 60x45cm en acero rectificado', 'Potencia 4,5 kW', 'Termostato regulable', 'Recogegrasas desmontable'],
      },
      {
        id: 'horno-conveccion',
        name: 'Horno de Convección 6 Bandejas',
        description: 'Horno profesional de convección con humidificador para 6 bandejas GN 1/1.',
        brand: 'Teka',
        model: 'HC-6B',
        features: ['6 bandejas GN 1/1', 'Humidificador incorporado', 'Control digital táctil', 'Temperatura hasta 280°C'],
      },
      {
        id: 'grill-parrilla',
        name: 'Grill de Piedra Volcánica',
        description: 'Grill profesional con piedra volcánica para un asado auténtico con aroma natural.',
        brand: 'Zanussi',
        model: 'GP-600',
        features: ['Superficie 60x40cm', 'Potencia gas 9 kW', 'Parrillas en fundición', 'Resistente a temperaturas extremas'],
      },
    ],
  },
  {
    slug: 'equipos-frio',
    name: 'Equipos de Frío',
    nameShort: 'Frío',
    description: 'Refrigeradores, congeladores y expositores frigoríficos para hostelería y comercio',
    longDescription:
      'Conserve sus productos en perfectas condiciones con nuestros equipos de frío profesionales. Desde cámaras frigoríficas y armarios refrigerados hasta vitrinas expositoras y congeladores industriales, todos certificados y con garantía.',
    icon: 'Thermometer',
    products: [
      {
        id: 'camara-frigorifica-8m2',
        name: 'Cámara Frigorífica Modular 8m²',
        description: 'Cámara frigorífica modular de 8m² con equipo de frío integrado, ideal para almacenamiento profesional.',
        brand: 'General Electric',
        model: 'CF-8M',
        features: ['Capacidad 8m²', 'Temperatura 0°C a +4°C', 'Paneles de 80mm PIR', 'Equipo frigorífico integrado'],
      },
      {
        id: 'armario-refrigerado-600',
        name: 'Armario Refrigerado 600L',
        description: 'Armario frigorífico vertical de acero inoxidable con 600L de capacidad para hostelería.',
        brand: 'Zanussi',
        model: 'AR-600',
        features: ['Capacidad 600L', 'Temperatura +2°C a +8°C', 'Puerta de cristal panorámico', '3 estantes regulables'],
      },
      {
        id: 'vitrina-exposicion',
        name: 'Vitrina Exposición Refrigerada 1,5m',
        description: 'Vitrina exposición refrigerada de 1,5 metros para mostrador de carnicería, charcutería o pastelería.',
        brand: 'General Electric',
        model: 'VR-150',
        features: ['Longitud 1,5m', 'Iluminación LED interior', 'Temperatura 0°C a +4°C', 'Cristal curvado panorámico'],
      },
      {
        id: 'congelador-horizontal',
        name: 'Congelador Horizontal 400L',
        description: 'Arcón congelador horizontal de 400L para conservación de productos congelados en establecimientos.',
        brand: 'General Electric',
        model: 'CH-400',
        features: ['Capacidad 400L', 'Temperatura -18°C a -22°C', 'Tapa corredera de cristal', 'Control digital de temperatura'],
      },
      {
        id: 'mesa-refrigerada',
        name: 'Mesa Refrigerada con 3 Puertas',
        description: 'Mesa de trabajo refrigerada con tres puertas y encimera en acero inoxidable para cocina profesional.',
        brand: 'Zanussi',
        model: 'MR-3P',
        features: ['3 puertas y 3 cajones', 'Encimera en acero AISI 304', 'Temperatura +2°C a +8°C', 'Incluye 6 estantes'],
      },
      {
        id: 'expositor-bebidas',
        name: 'Expositor Refrigerado para Bebidas',
        description: 'Expositor frigorífico vertical para bebidas con iluminación LED y temperatura regulable.',
        brand: 'General Electric',
        model: 'EB-600',
        features: ['Capacidad 600L', 'Puerta de cristal con marco negro', 'Iluminación LED', 'Temperatura regulable 2°C-10°C'],
      },
    ],
  },
  {
    slug: 'balanzas-basculas',
    name: 'Balanzas y Básculas',
    nameShort: 'Balanzas',
    description: 'Balanzas homologadas, básculas comerciales y equipos de pesaje certificados',
    longDescription:
      'Disponemos de una amplia gama de balanzas y básculas para uso comercial e industrial, todas homologadas y con control metrológico oficial. Desde balanzas de mostrador para comercio hasta básculas industriales de gran capacidad.',
    icon: 'Scale',
    products: [
      {
        id: 'balanza-mostrador-15kg',
        name: 'Balanza de Mostrador 15kg',
        description: 'Balanza electrónica de mostrador homologada para venta directa al público, con visor dual.',
        brand: 'Magriñá',
        model: 'BM-15',
        features: ['Capacidad 15kg / 5g de precisión', 'Visor doble (cliente y vendedor)', 'Homologada clase III', 'Impresora de tickets opcional'],
      },
      {
        id: 'balanza-precio',
        name: 'Balanza con Impresión de Etiquetas',
        description: 'Balanza con impresora de etiquetas integrada, ideal para supermercados y carnicerías.',
        brand: 'Magriñá',
        model: 'BIE-30',
        features: ['Capacidad 30kg', 'Impresora de etiquetas integrada', 'Base de 2.000 PLUs', 'Pantalla táctil 7"'],
      },
      {
        id: 'bascula-industrial-150kg',
        name: 'Báscula Industrial 150kg',
        description: 'Báscula de plataforma industrial con plato en acero inoxidable, para almacenes y recepción de mercancía.',
        brand: 'Magriñá',
        model: 'BI-150',
        features: ['Capacidad 150kg / 50g', 'Plato 40x50cm en acero inox', 'Indicador digital externo', 'IP65 para zonas húmedas'],
      },
      {
        id: 'bascula-suelo-600kg',
        name: 'Báscula de Suelo 600kg',
        description: 'Báscula de suelo de gran capacidad con plataforma de acero pintado para uso industrial.',
        brand: 'Magriñá',
        model: 'BS-600',
        features: ['Capacidad 600kg', 'Plataforma 60x80cm', 'Indicador con cable 2m', 'Pies niveladores de acero'],
      },
    ],
  },
  {
    slug: 'registradoras-tpv',
    name: 'Registradoras y TPV',
    nameShort: 'Registradoras',
    description: 'Cajas registradoras, terminales punto de venta y sistemas TPV para comercios',
    longDescription:
      'Moderniza tu punto de venta con nuestros sistemas de caja registradora y TPV. Desde sencillas cajas registradoras para pequeños comercios hasta completos sistemas TPV táctiles para restaurantes, con gestión de mesas, comandas y stock.',
    icon: 'Monitor',
    products: [
      {
        id: 'caja-registradora-ec-410',
        name: 'Caja Registradora Electrónica',
        description: 'Caja registradora electrónica con cajón portamonedas, ideal para pequeños y medianos comercios.',
        brand: 'General Electric',
        model: 'EC-410',
        features: ['30 departamentos programables', 'Cajón portamonedas incluido', 'Impresora térmica 58mm', 'Memoria no volátil'],
      },
      {
        id: 'tpv-tactil-15',
        name: 'Terminal TPV Táctil 15"',
        description: 'Sistema TPV completo con pantalla táctil de 15", software de gestión y cajón de cobro incluido.',
        brand: 'General Electric',
        model: 'TPV-15T',
        features: ['Pantalla táctil resistiva 15"', 'Software TPV hostelería/retail', 'Cajón portamonedas 8 billetes/8 monedas', 'Impresora tickets 80mm'],
      },
      {
        id: 'tpv-hosteleria',
        name: 'Sistema TPV Hostelería Completo',
        description: 'Sistema TPV completo para restaurantes con gestión de mesas, comandas e informes de ventas.',
        brand: 'General Electric',
        model: 'TPV-REST',
        features: ['Gestión de mesas visual', 'Comandas en cocina (KDS)', 'Informes de ventas detallados', 'Soporte multi-usuario'],
      },
    ],
  },
  {
    slug: 'estanterias-mobiliario',
    name: 'Estanterías y Mobiliario',
    nameShort: 'Mobiliario',
    description: 'Estanterías de acero, mesas de trabajo y mobiliario de acero inoxidable para hostelería',
    longDescription:
      'Equipe su establecimiento con mobiliario profesional duradero. Estanterías de acero galvanizado para almacén y cámaras frigoríficas, mesas de trabajo en acero inoxidable para cocinas, y todo tipo de mobiliario auxiliar para hostelería y comercio.',
    icon: 'LayoutGrid',
    products: [
      {
        id: 'estanteria-acero-galvanizado',
        name: 'Estantería de Acero Galvanizado 5 Niveles',
        description: 'Estantería modular de acero galvanizado con 5 bandejas, ideal para almacenes y cámaras frigoríficas.',
        brand: undefined,
        model: 'EAG-5N',
        features: ['5 niveles regulables', 'Capacidad 200kg/balda', 'Medidas: 180x90x40cm', 'Tornillería incluida'],
      },
      {
        id: 'mesa-trabajo-acero-inox',
        name: 'Mesa de Trabajo Acero Inoxidable 120x60',
        description: 'Mesa de trabajo profesional en acero inoxidable AISI 304 con estante inferior.',
        brand: undefined,
        model: 'MT-120',
        features: ['120x60x85cm', 'Acero inoxidable AISI 304', 'Estante inferior', 'Patas regulables'],
      },
      {
        id: 'carrito-transporte',
        name: 'Carrito de Transporte Inoxidable',
        description: 'Carro de transporte en acero inoxidable con 3 bandejas y ruedas con freno.',
        brand: undefined,
        model: 'CT-3B',
        features: ['3 bandejas en acero inox', 'Capacidad 150kg', 'Ruedas 125mm con freno', 'Medidas: 90x55x95cm'],
      },
      {
        id: 'cubertero-cuchillero',
        name: 'Cubertero y Cuchillero Mural',
        description: 'Sistema mural de organización de utensilios de cocina en acero inoxidable.',
        brand: undefined,
        model: 'CCM-60',
        features: ['Longitud 60cm', 'Acero inoxidable AISI 430', 'Incluye 10 ganchos', 'Fácil limpieza'],
      },
    ],
  },
  {
    slug: 'pequeno-electrodomestico',
    name: 'Pequeño Electrodoméstico',
    nameShort: 'Electrodoméstico',
    description: 'Pequeño equipamiento eléctrico profesional para hostelería y comercio',
    longDescription:
      'Completa la dotación de tu cocina o establecimiento con nuestra selección de pequeño equipamiento profesional. Tostadoras, licuadoras, batidoras de brazo, cafeteras, exprimidores y muchos más artículos de calidad profesional.',
    icon: 'Zap',
    products: [
      {
        id: 'licuadora-industrial',
        name: 'Licuadora Industrial 2L',
        description: 'Licuadora de vaso profesional de 2 litros, perfecta para smoothies, salsas y cremas.',
        brand: 'Teka',
        model: 'LI-2000',
        features: ['Vaso de 2L en tritán BPA-free', 'Motor 1.200W', '3 velocidades + pulse', 'Base antivibración'],
      },
      {
        id: 'turmix-brazo',
        name: 'Batidora de Brazo Profesional',
        description: 'Batidora de brazo de alto rendimiento para preparación de purés, sopas y salsas en grandes cantidades.',
        brand: 'Teka',
        model: 'BB-700',
        features: ['Potencia 700W', 'Varilla desmontable de 35cm', 'Velocidad variable', 'Cabezal lavable en lavavajillas'],
      },
      {
        id: 'cafetera-profesional',
        name: 'Cafetera Expresso Profesional 2 Grupos',
        description: 'Máquina de café expresso profesional de 2 grupos para bares y restaurantes.',
        brand: 'Teka',
        model: 'CE-2G',
        features: ['2 grupos de extracción', 'Caldera 12L en cobre', 'Vaporizador y agua caliente', 'Presión 15 bar'],
      },
      {
        id: 'tostadora-conveyor',
        name: 'Tostadora de Cinta Continua',
        description: 'Tostadora de paso continuo para pan de molde y bocadillos, ideal para desayunos en hoteles y cafeterías.',
        brand: 'Teka',
        model: 'TC-300',
        features: ['Capacidad 300 unidades/hora', 'Ancho de cinta 23cm', 'Control de velocidad', 'Resistencias en cuarzo'],
      },
    ],
  },
  {
    slug: 'repuestos-reparacion',
    name: 'Repuestos y Reparación',
    nameShort: 'Repuestos',
    description: 'Recambios y piezas originales para maquinaria de hostelería. Servicio técnico oficial.',
    longDescription:
      'Disponemos de un extenso almacén de recambios y piezas originales para las principales marcas de maquinaria de hostelería. Además, ofrecemos un servicio técnico especializado para reparación y mantenimiento de toda la maquinaria que comercializamos.',
    icon: 'Wrench',
    products: [
      {
        id: 'hojas-cortadoras',
        name: 'Hojas de Repuesto para Cortadoras',
        description: 'Hojas de acero inoxidable de repuesto para cortadoras de fiambre. Compatibles con las principales marcas.',
        brand: 'Magriñá',
        features: ['Acero inoxidable templado', 'Diámetros: 220, 250, 300mm', 'Compatibles con múltiples modelos', 'Incluye tornillos de fijación'],
      },
      {
        id: 'discos-picadora',
        name: 'Discos y Cuchillas para Picadoras',
        description: 'Set de discos y cuchillas de repuesto para picadoras de carne. Distintas granulometrías disponibles.',
        brand: 'Zanussi',
        features: ['Acero endurecido cromo-vanadio', 'Diámetros: nº12, nº22, nº32', 'Agujeros: 3, 5, 8, 12mm', 'Fácil sustitución'],
      },
      {
        id: 'rollos-papel-ticket',
        name: 'Rollos de Papel Térmico para TPV',
        description: 'Rollos de papel térmico de alta calidad para impresoras de ticket y cajas registradoras.',
        features: ['Formato 80mm x 80m', 'Papel térmico premium', 'Caja de 10 unidades', 'Compatible con la mayoría de impresoras'],
      },
      {
        id: 'servicio-mantenimiento',
        name: 'Contrato de Mantenimiento Anual',
        description: 'Contrato de mantenimiento preventivo y correctivo para maquinaria de hostelería. Revisiones periódicas y prioridad en reparaciones.',
        features: ['2 revisiones anuales preventivas', 'Descuento en piezas de repuesto', 'Prioridad en llamadas urgentes', 'Asesoramiento técnico ilimitado'],
      },
    ],
  },
]

export const BRANDS = [
  {
    slug: 'zanussi',
    name: 'Zanussi Professional',
    description:
      'Zanussi Professional es una de las marcas líderes mundiales en equipamiento profesional para la hostelería. Sus productos destacan por la fiabilidad, eficiencia energética e innovación tecnológica en cocinas y equipos de frío industriales.',
    logo: 'Z',
    color: '#0033A0',
    categories: ['Cocinas industriales', 'Equipos de frío', 'Maquinaria hostelería'],
    website: 'https://www.electroluxprofessional.com',
  },
  {
    slug: 'general-electric',
    name: 'General Electric',
    description:
      'General Electric es sinónimo de calidad y tecnología punta en electrodomésticos y equipos comerciales. Distribuidor oficial en Jerez de la Frontera, ofrecemos su completa gama de soluciones para hostelería y comercio.',
    logo: 'GE',
    color: '#0066B3',
    categories: ['Refrigeración', 'Registradoras', 'Equipos de cocina'],
    website: 'https://www.geappliances.com',
  },
  {
    slug: 'teka',
    name: 'Teka',
    description:
      'Teka, marca española de referencia internacional en equipamiento profesional, nos ofrece soluciones completas para cocinas industriales y pequeño electrodoméstico profesional con la calidad y el diseño que caracterizan a esta firma.',
    logo: 'T',
    color: '#E30613',
    categories: ['Cocinas industriales', 'Pequeño electrodoméstico', 'Hornos'],
    website: 'https://www.teka.com',
  },
  {
    slug: 'magrina',
    name: 'Magriñá',
    description:
      'Magriñá es la marca española líder en balanzas y maquinaria de corte profesional. Con décadas de experiencia, sus productos son la elección de carnicerías, charcuterías y establecimientos de hostelería de toda España.',
    logo: 'M',
    color: '#1A5276',
    categories: ['Balanzas y básculas', 'Cortadoras', 'Maquinaria de corte'],
    website: '#',
  },
]

export const SERVICES = [
  {
    id: 'servicio-tecnico',
    title: 'Servicio Técnico Oficial',
    description:
      'Disponemos de un equipo de técnicos especializados y certificados para la reparación de toda la maquinaria que comercializamos. Servicio rápido y garantizado con piezas originales.',
    icon: 'Wrench',
    features: [
      'Diagnóstico gratuito en tienda',
      'Reparación en taller y a domicilio',
      'Técnicos certificados por las marcas',
      'Piezas originales en stock',
      'Garantía en todas las reparaciones',
      'Asistencia urgente disponible',
    ],
  },
  {
    id: 'control-metrologico',
    title: 'Control Metrológico Oficial',
    description:
      'Realizamos el control metrológico y la verificación de balanzas y equipos de pesaje, conforme a la normativa OIML y la legislación española vigente. Tramitación de documentación incluida.',
    icon: 'Scale',
    features: [
      'Verificación inicial y periódica de balanzas',
      'Tramitación ante Metrología del Estado',
      'Certificado de conformidad',
      'Servicio para balanzas comerciales',
      'Báscula de suelo e industriales',
      'Asesoramiento en normativa vigente',
    ],
  },
  {
    id: 'instalacion',
    title: 'Instalación y Puesta en Marcha',
    description:
      'Nos encargamos de la instalación profesional y puesta en marcha de todos los equipos adquiridos en nuestro establecimiento, garantizando el correcto funcionamiento desde el primer día.',
    icon: 'Settings',
    features: [
      'Instalación por técnicos especializados',
      'Puesta en marcha y pruebas',
      'Formación al personal del negocio',
      'Coordinación con instaladores de gas',
      'Tramitación de boletines eléctricos',
      'Servicio en toda la provincia de Cádiz',
    ],
  },
  {
    id: 'mantenimiento',
    title: 'Contratos de Mantenimiento',
    description:
      'Ofrecemos contratos de mantenimiento preventivo y correctivo adaptados a las necesidades de su negocio. Evite averías imprevistas y prolongue la vida útil de sus equipos.',
    icon: 'ClipboardList',
    features: [
      'Revisiones periódicas programadas',
      'Limpieza y engrase de componentes',
      'Detección temprana de averías',
      'Descuento prioritario en repuestos',
      'Informe técnico tras cada revisión',
      'Atención telefónica preferente',
    ],
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Manuel García',
    business: 'Restaurante El Mesón de Jerez',
    text: 'Llevamos más de 15 años trabajando con Orebol. Siempre nos han asesorado perfectamente y el servicio técnico es rápidísimo. Totalmente recomendables.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Carmen Ruiz',
    business: 'Carnicería Ruiz e Hijos',
    text: 'Compramos toda nuestra maquinaria de corte y las balanzas en Orebol. El trato es excelente y los precios muy competitivos. El mejor proveedor de la zona.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Antonio Fernández',
    business: 'Hotel Palacio Garvey',
    text: 'Equipamos nuestra cocina industrial completa con Orebol. El equipo fue impecable desde el diseño hasta la instalación. Muy profesionales en todo momento.',
    rating: 5,
  },
  {
    id: 4,
    name: 'María López',
    business: 'Supermercado La Despensa',
    text: 'El control metrológico de nuestras balanzas siempre lo hacemos con Orebol. Rápidos, eficientes y muy al día con toda la normativa. Sin duda los mejores.',
    rating: 5,
  },
]

export const BLOG_POSTS = [
  {
    slug: 'como-elegir-cortadora-fiambre',
    title: 'Cómo elegir la cortadora de fiambre perfecta para tu negocio',
    excerpt: 'Guía completa para seleccionar la cortadora de fiambre adecuada según el volumen de tu negocio, el tipo de producto y tu presupuesto.',
    category: 'Guías de compra',
    date: '2024-05-15',
    readTime: '5 min',
    image: null,
  },
  {
    slug: 'mantenimiento-camara-frigorifica',
    title: 'Mantenimiento preventivo de cámaras frigoríficas: todo lo que debes saber',
    excerpt: 'Aprende a mantener en óptimas condiciones tu equipo de frío con estos consejos básicos que alargarán su vida útil y reducirán consumo energético.',
    category: 'Consejos',
    date: '2024-04-28',
    readTime: '7 min',
    image: null,
  },
  {
    slug: 'novedades-zanussi-professional-2024',
    title: 'Novedades Zanussi Professional 2024: Lo mejor en cocinas industriales',
    excerpt: 'Presentamos las últimas novedades del catálogo Zanussi Professional para 2024. Más eficiencia energética, mayor conectividad y diseño renovado.',
    category: 'Novedades',
    date: '2024-04-10',
    readTime: '4 min',
    image: null,
  },
  {
    slug: 'normativa-balanzas-comerciales',
    title: 'Normativa de balanzas comerciales en España: lo que todo comercio debe saber',
    excerpt: 'Explicamos la normativa vigente sobre verificación metrológica de balanzas y cómo asegurarte de cumplir con la legislación en tu negocio.',
    category: 'Consejos',
    date: '2024-03-22',
    readTime: '6 min',
    image: null,
  },
]
