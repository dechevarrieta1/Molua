export interface TastingNotes {
  color: string;
  aroma: string;
  sabor: string;
  maridaje: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'aove' | 'saborizado';
  categoryLabel: string;
  badge: string;
  hasIGMendoza?: boolean;
  shortDesc: string;
  fullDesc: string;
  presentation: string;
  image: string;
  imageHD: string;
  pdfDoc: string;
  tastingNotes: TastingNotes;
  intensity: 'Media' | 'Intensa' | 'Suave';
}

export const MOLUA_DATA = {
  brand: {
    name: 'Olivícola Moluá',
    tagline: 'Aceite de Oliva Virgen Extra Premium de Terruño',
    since: 2009,
    founders: 'Vanina y Pablo',
    locationShort: 'Lunlunta, Maipú, Mendoza',
    address: 'La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina',
    email: 'aceitemolua@gmail.com',
    phoneDisplay: '+54 (0261) 156811168',
    phoneRaw: '+5492616811168',
    whatsappLink: 'https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20quisiera%20consultar%20por...',
    coordinates: '33°01\'24.6"S 68°49\'29.3"W',
    distanceToCity: '25 km de la Ciudad de Mendoza',
    googleRating: '5.0',
    googleReviewCount: 78,
  },
  
  hero: {
    pretitle: '[ LUNLUNTA • MENDOZA • DESDE 2009 ]',
    title: 'La expresión viva del terruño en cada gota.',
    subtitle: 'Somos una empresa familiar comprometida con la máxima pureza del aceite de oliva virgen extra. Partidas limitadas elaboradas con pasión, cosecha manual y tecnología de extracción en frío.',
    ctaCatalogue: 'Descubrir Catálogo',
    ctaTourism: 'Visitas & Catas Guiadas',
    features: [
      { label: 'Acidez Garantizada', value: '< 0.3%' },
      { label: 'Extracción en Frío', value: '100% Mecánica' },
      { label: 'Origen Protegido', value: 'Sello IG Mendoza' },
      { label: 'Energía Sustentable', value: 'Proceso Limpio' },
    ]
  },

  nosotros: {
    badge: '[ NUESTRA HISTORIA ]',
    title: 'Partidas limitadas nacidas de la tierra mendocina.',
    lead: 'Ubicados en Lunlunta, Maipú, una de las zonas olivícolas más prestigiosas de Argentina, producimos aceite de oliva virgen extra desde el año 2009.',
    bodyP1: 'Elaboramos partidas limitadas con materia prima recolectada a mano en su punto exacto de envero. Esto, sumado al uso de tecnología de última generación en extracción centrífuga y a la formación continua, da como resultado aceites con aromas expresivos y perfiles galardonados.',
    bodyP2: 'Cuidamos activamente nuestro entorno: incorporamos energías naturales renovables en nuestra planta, reducimos los residuos orgánicos para compostaje y generamos un ciclo productivo verdaderamente sustentable.',
    quote: '«Los esperamos con mucho gusto para compartir nuestra pasión por el olivo.»',
    signature: 'Vanina y Pablo',
    foundersRole: 'Fundadores & Productores — Olivícola Moluá',
  },

  sostenibilidad: {
    badge: '[ INNOVACIÓN & SUSTENTABILIDAD ]',
    title: 'Extracción en frío, respeto por la tierra y huella limpia.',
    desc: 'Nuestro proceso productivo combina la tradición agronómica con equipamiento moderno de molienda inmediata que preserva todos los polifenoles y antioxidantes naturales.',
    pillars: [
      {
        title: 'Molienda Inmediata en Frío',
        desc: 'Las aceitunas son recolectadas manualmente y molidas en pocas horas a menos de 27°C, garantizando una acidez inferior al 0.3% y máxima frescura.',
      },
      {
        title: 'Energías Renovables',
        desc: 'Incorporamos energía limpia para el funcionamiento de nuestras instalaciones, reduciendo activamente el consumo y la huella de carbono.',
      },
      {
        title: 'Economía Circular',
        desc: 'Reutilizamos el residuo vegetal del olivar y la molienda para el enriquecimiento del suelo de nuestras propias fincas en Lunlunta.',
      },
    ]
  },

  products: [
    {
      id: 'corte-unico',
      name: 'Moluá Corte Único',
      category: 'aove',
      categoryLabel: 'Aceite de Oliva Virgen Extra',
      badge: 'Blend Insignia',
      hasIGMendoza: true,
      intensity: 'Media',
      shortDesc: 'Blend armonioso de Nevadillo, Frantoio y Arauco. Distinguido con el prestigioso sello de Indicación Geográfica Mendoza.',
      fullDesc: 'Cada año realizamos un corte especial de nuestros aceites varietales Nevadillo, Frantoio y Arauco logrando un blend que combina a la perfección con verduras, pastas, arroces, setas, carnes blancas o rojas. Este blend posee el sello distintivo de calidad de la Indicación Geográfica Mendoza.',
      presentation: 'Botella de vidrio 500 ml (caja 6 x 500ml o 12 x 500ml)',
      image: '/images/products/Aceite corte unico.png',
      imageHD: '/images/products/Aceite corte unico.png',
      pdfDoc: '/docs/ficha-tecnica-corte-unico.pdf',
      tastingNotes: {
        color: 'Amarillo dorado con reflejos verdes.',
        aroma: 'En nariz presenta un frutado medio con notas herbáceas. Su aroma recuerda al tomate maduro, lechuga y fruta exótica, con notas de cáscara de banana y manzana verde.',
        sabor: 'Equilibrado frutado, amargo y picante de intensidad media. Se caracteriza por sus notas de almendra verde y pimienta negra en el cierre.',
        maridaje: 'Combina a la perfección con verduras asadas, pastas frescas, arroces, setas y carnes blancas o rojas.'
      }
    },
    {
      id: 'arauco',
      name: 'Moluá Varietal Arauco',
      category: 'aove',
      categoryLabel: 'Aceite de Oliva Virgen Extra',
      badge: 'Varietal Argentino',
      hasIGMendoza: false,
      intensity: 'Intensa',
      shortDesc: 'La variedad emblemática de Argentina. Intenso, rico en polifenoles y con carácter marcado de pasto recién cortado y alcachofa.',
      fullDesc: 'Obtenido por molienda directa de aceitunas variedad Arauco en su óptimo estado de madurez. Rico en polifenoles. Su frutado a aceituna intenso con notas herbáceas, amargo y picante lo hace especial para marinar carnes asadas y carnes de caza, para quesos fuertes y ensaladas de carácter.',
      presentation: 'Botella de vidrio 500 ml (caja 6 x 500ml o 12 x 500ml)',
      image: '/images/products/Aceite Arauco.png',
      imageHD: '/images/products/Aceite Arauco.png',
      pdfDoc: '/docs/ficha-tecnica-arauco.pdf',
      tastingNotes: {
        color: 'Límpido e intenso dorado con tonalidad hacia los verdes.',
        aroma: 'Gran expresión aromática y complejidad de atributos positivos. Característico aroma a alcachofa y planta de tomate, hierba fresca recién cortada y hoja de olivo.',
        sabor: 'Frutado a aceituna intenso con notas herbáceas. Amargo y picante intenso. Muy complejo con notas verdes a pasto recién cortado y almendra fresca al final.',
        maridaje: 'Carnes a la parrilla, carnes de caza, quesos maduros y curados, ensaladas amargas de carácter.'
      }
    },
    {
      id: 'nevadillo',
      name: 'Moluá Varietal Nevadillo',
      category: 'aove',
      categoryLabel: 'Aceite de Oliva Virgen Extra',
      badge: 'Elegancia & Sutileza',
      hasIGMendoza: false,
      intensity: 'Media',
      shortDesc: 'Frutado elegante con aromas a hierbas recién cortadas y frutos secos. Perfil delicado y versátil.',
      fullDesc: 'Obtenido por molienda directa de aceitunas variedad Nevadillo en su óptimo estado de madurez. Su frutado complejo con aromas a hierbas recién cortadas y frutos secos, con picante medio lo convierte ideal para ensaladas, pizzas y pastas, exquisito con pan tostado y embutidos.',
      presentation: 'Botella de vidrio 500 ml (caja 6 x 500ml o 12 x 500ml)',
      image: '/images/products/Aceite Nevadillo.png',
      imageHD: '/images/products/Aceite Nevadillo.png',
      pdfDoc: '/docs/ficha-tecnica-nevadillo.pdf',
      tastingNotes: {
        color: 'Límpido e intenso dorado con reflejos verdes.',
        aroma: 'En nariz presenta un frutado medio, complejo y elegante, con aroma a hierbas recién cortadas y frutos secos.',
        sabor: 'Entra amplio y decidido en boca, caracterizado por notas de almendra verde, alcaucil, hoja de tomate y notas frescas de manzana verde.',
        maridaje: 'Ensaladas mixtas, pizzas al horno de barro, pastas secas, tostadas de masa madre y tabla de embutidos.'
      }
    },
    {
      id: 'bag-in-box',
      name: 'Moluá Bag in Box (3 Litros)',
      category: 'aove',
      categoryLabel: 'Aceite de Oliva Virgen Extra',
      badge: 'Frutado Medio',
      hasIGMendoza: false,
      intensity: 'Media',
      shortDesc: 'Aceite virgen extra de envero protegido al vacío con barrera anti-oxígeno y anti-luz hasta la última gota.',
      fullDesc: 'Cada año realizamos un corte de nuestros aceites para obtener este virgen extra de intensidad media. Debido a la cosecha en su punto óptimo de maduración (el envero) y a su inmediata molienda obtenemos un frutado fresco y herbáceo, con amargor y picante equilibrados. El envase Bag in Box conserva todas sus propiedades intactas gracias a su bolsa hermética que colapsa sin ingreso de aire.',
      presentation: 'Bag in Box de 3 litros con dosificador hermético antigoteo',
      image: '/images/products/Caja de aceite de oliva Moluá.png',
      imageHD: '/images/products/Caja de aceite de oliva Moluá.png',
      pdfDoc: '/docs/ficha-tecnica-bag-in-box.pdf',
      tastingNotes: {
        color: 'Amarillo dorado con intensos reflejos verdes.',
        aroma: 'Frutado medio complejo y elegante. Presenta una sensación que recuerda a la almendra fresca, cáscara de banana y hoja de tomate.',
        sabor: 'Frutado complejo con aromas a hierbas recién cortadas y frutos secos. Amargos y picantes decididos muy bien equilibrados.',
        maridaje: 'Cocina diaria de excelencia, salteados de vegetales, pastas, ensaladas y frituras de alta gastronomía.'
      }
    },
    {
      id: 'albahaca',
      name: 'Moluá a la Albahaca',
      category: 'saborizado',
      categoryLabel: 'Aceite Saborizado',
      badge: 'Molienda Conjunta',
      hasIGMendoza: false,
      intensity: 'Media',
      shortDesc: 'Aceitunas y albahaca fresca molidas juntas en el almazara. Aromático, herbáceo y evocador al pesto tradicional.',
      fullDesc: 'Obtenido por molienda directa de aceitunas y albahaca fresca seleccionada, logrando un aderezo natural donde el aceite absorbe los aceites esenciales puros de la planta sin aditivos ni esencias artificiales.',
      presentation: 'Botella de vidrio 250 ml (caja 12 x 250ml)',
      image: '/images/products/Aceite a la Albahaca.png',
      imageHD: '/images/products/Aceite a la Albahaca.png',
      pdfDoc: '/docs/ficha-tecnica-albahaca.pdf',
      tastingNotes: {
        color: 'Amarillo dorado con reflejos verdes vivos.',
        aroma: 'Combina aromáticamente el aroma de la albahaca fresca y el frutado de aceituna con delicada persistencia.',
        sabor: 'Recuerda intensamente a la hoja de albahaca fresca que, junto con el amargor y picante medio, evoca el perfil del pesto clásico.',
        maridaje: 'Pastas al dente, burratas, caprese, sopas frías, arroces y bruschettas.'
      }
    },
    {
      id: 'limon',
      name: 'Moluá al Limón',
      category: 'saborizado',
      categoryLabel: 'Aceite Saborizado',
      badge: 'Frescura Cítrica',
      hasIGMendoza: false,
      intensity: 'Media',
      shortDesc: 'Molienda conjunta de aceitunas y limones enteros. Exquisito contraste cítrico para pescados y platos frescos.',
      fullDesc: 'Obtenido por molienda directa de aceitunas y limones frescos, obteniéndose un aderezo vibrante con la acidez aromática de los aceites de la cáscara de limón y la untuosidad del virgen extra.',
      presentation: 'Botella de vidrio 250 ml (caja 12 x 250ml)',
      image: '/images/products/Aceite al limon.png',
      imageHD: '/images/products/Aceite al limon.png',
      pdfDoc: '/docs/ficha-tecnica-limon.pdf',
      tastingNotes: {
        color: 'Amarillo dorado con reflejos verdes brillantes.',
        aroma: 'Sensación olfativa directa a cáscara de limón recién rallada y al frutado herbáceo de aceitunas maduras.',
        sabor: 'Amargo y picante medio con un destello fresco a cítricos de estación muy armónico.',
        maridaje: 'Ensaladas verdes, carpaccios, pescados a la plancha, pechugas de ave y recetas de pastelería.'
      }
    },
    {
      id: 'finas-hierbas',
      name: 'Moluá a las Finas Hierbas',
      category: 'saborizado',
      categoryLabel: 'Aceite Saborizado',
      badge: 'Maceración Botánica',
      hasIGMendoza: false,
      intensity: 'Media',
      shortDesc: 'Macerado artesanal con tomillo, laurel, orégano y romero. Perfil mediterráneo profundo y persistente.',
      fullDesc: 'Obtenido por molienda de aceitunas y macerado pausado con una selección de hierbas aromáticas secas y frescas (tomillo, laurel, orégano y romero), enriqueciendo la mesa con notas campestres.',
      presentation: 'Botella de vidrio 250 ml (caja 12 x 250ml)',
      image: '/images/products/Aceite a las finas hierbas.png',
      imageHD: '/images/products/Aceite a las finas hierbas.png',
      pdfDoc: '/docs/ficha-tecnica-finas-hierbas.pdf',
      tastingNotes: {
        color: 'Amarillo dorado con sutiles tonalidades verdes.',
        aroma: 'Evoca inmediatamente hierbas secadas al sol: tomillo de monte, laurel, orégano y romero.',
        sabor: 'Amargo y picante medio. En boca el frutado de aceituna se funde con las aromáticas en un cierre persistente.',
        maridaje: 'Arroces de campo, guisados, pizzas a la leña, pescados al horno y carnes asadas.'
      }
    }
  ] as ProductItem[],

  vinoRenill: {
    badge: '[ PROYECTO PARALELO • LUNLUNTA 2026 ]',
    name: 'Renill de Lunlunta',
    varietal: 'Malbec 2026',
    edition: 'Partida Limitada de Autor',
    specs: '750 ml • Alc. 13.4% vol. • Vino Tinto Elaborado y Envasado en Origen',
    manifestoTitle: 'Hay vinos que nacen de la tierra. Otros, de una amistad.',
    manifestoBody: 'Este Malbec nació en Lunlunta, tierra de caballos, vides y olivos. Desde el primer paso, amigos unidos por una misma pasión dieron el origen a este vino. Con paciencia, dedicación y el entusiasmo de quienes disfrutan tanto del camino como del resultado.\n\nRenill evoca el relincho: fuerza, libertad y carácter. Una voz que encuentra en este terruño su lugar y en la amistad, su origen.',
    invText: 'Producto de Mendoza. Beber con moderación. Prohibida su venta a menores de 18 años.',
    image: '/images/products/vino-renill.webp',
  },

  turismo: {
    badge: '[ EXPERIENCIAS EN EL OLIVAR ]',
    title: 'Viví el mundo del olivo guiado por sus propios dueños.',
    intro: 'Una propuesta de turismo rural auténtica en Lunlunta, Maipú, a tan sólo 25 km de la Ciudad de Mendoza. Los invitamos a recorrer nuestras fincas, conocer la almazara de extracción en frío y participar de una cata guiada para aprender a reconocer un verdadero aceite virgen extra de calidad.',
    experiences: [
      {
        id: 'visita-individual-grupal',
        title: 'Visitas Individuales o Grupales',
        duration: '40 minutos',
        features: [
          'Paseo guiado por el cultivo y los olivares centenarios',
          'Explicación del proceso tecnológico de extracción en frío',
          'Visita a la sala de guarda y tanques de acero inoxidable',
          'Cata técnica dirigida: aromas, defectos, atributos positivos y maridaje',
        ],
        bookingNotice: 'Horarios a coordinar previamente por teléfono, WhatsApp o mail.',
      },
      {
        id: 'visita-familiar-ninos',
        title: 'Visitas Familiares para Niños',
        duration: '30 minutos',
        features: [
          'Experiencia didáctica y lúdica sobre el árbol del olivo',
          'Descubrimiento sensorial adaptado para todas las edades',
          'Degustación con panes caseros y aceite virgen extra suave',
          'Espacio abierto al aire libre con entorno natural seguro',
        ],
        bookingNotice: 'Horarios a coordinar previamente por teléfono, WhatsApp o mail.',
      }
    ],
    gallery: [
      { src: '/images/finca/cata-cucharas-degustacion.webp', title: 'Sala de degustación', caption: 'Copas profesionales y mise en place para la cata técnica.' },
      { src: '/images/finca/almazara-extraccion-en-frio.webp', title: 'Planta de extracción', caption: 'Tecnología moderna en frío Mori-Tem y tanques de guarda.' },
      { src: '/images/finca/finca-patio-olivo.webp', title: 'Paseo por el olivar', caption: 'Caminatas guiadas por el cultivo bajo el sol mendocino.' },
      { src: '/images/finca/espacio-chimenea-degustacion.webp', title: 'Calidez en finca', caption: 'Encuentro y degustación junto a la salamandra.' },
      { src: '/images/finca/fuente-azulejos-cosecha.webp', title: 'Portal y azulejos', caption: 'Mural tradicional de la cosecha en Lunlunta.' },
      { src: '/images/finca/almazara-recepcion-molienda.webp', title: 'Recepción y molienda', caption: 'Tolva y sinfín de recepción inmediata en almazara.' },
    ]
  },

  reviews: [
    {
      author: 'Martín G.',
      origin: 'Buenos Aires',
      rating: 5,
      date: 'Hace 2 semanas',
      text: 'Excelente experiencia de la mano de Pablo y Vanina. Te explican todo el proceso con una calidez inigualable. El aceite Arauco es sencillamente de otro planeta.',
    },
    {
      author: 'Carolina & Julien',
      origin: 'Mendoza / Francia',
      rating: 5,
      date: 'Hace 1 mes',
      text: 'Hermoso lugar en Lunlunta. La cata guiada te abre los ojos sobre lo que es un verdadero aceite virgen extra. El Bag in Box se convirtió en infaltable en casa.',
    },
    {
      author: 'Santiago R.',
      origin: 'Córdoba',
      rating: 5,
      date: 'Hace 2 meses',
      text: 'Visita obligada si estás en la zona de Maipú. Cero comercial, muy familiar, personalizado y el Corte Único con sello IG Mendoza es soberbio.',
    }
  ],

  instagramFeed: [
    { id: 'ig-1', image: '/images/finca/cata-cucharas-degustacion.webp', tag: '@aceitemolua', title: 'Cata técnica oficial' },
    { id: 'ig-2', image: '/images/finca/olivos-frutos-cosecha.webp', tag: '@aceitemolua', title: 'Frutos en envero: el punto exacto' },
    { id: 'ig-3', image: '/images/finca/finca-patio-olivo.webp', tag: '@aceitemolua', title: 'La fuerza de nuestros olivos' },
    { id: 'ig-4', image: '/images/finca/maridaje-arauco-quesos.webp', tag: '@aceitemolua', title: 'Maridaje y notas de cata' },
  ]
};
