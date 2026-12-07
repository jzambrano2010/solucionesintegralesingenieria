export type ProjectCategory =
  | 'todos'
  | 'energia-eolica'
  | 'hormigon-armado'
  | 'montaje-industrial';

export interface ProjectPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'todos'>;
  categoryLabel: string;
  year: string;
  dateLabel: string;
  location: string;
  description: string;
  technicalHighlights: string[];
  inquiryArea: string;
  orientation: 'landscape' | 'portrait';
  bentoSpan: string;
}

export interface EngineeringApp {
  id: string;
  title: string;
  kicker: string;
  description: string;
  url: string;
  ctaLabel: string;
  icon: 'scale' | 'zap' | 'building' | 'layers' | 'map';
  featured?: boolean;
}

export interface ConsultingService {
  number: string;
  title: string;
  description: string;
  inquiryArea: string;
}

export interface InstitutionalPortal {
  name: string;
  shortNote: string;
  url: string;
}

export const PROFESSIONAL_INFO = {
  fullName: 'Ing. Julio Zambrano',
  brandName: 'Julio Zambrano',
  firmName: 'Soluciones de Ingeniería',
  credentials: 'Ingeniero Civil y Especialista Ambiental',
  registration: 'MP 4097',
  council: 'Colegio de Ingenieros Civiles de Córdoba',
  region: 'Regional 9 Norte · Provincia de Córdoba',
  phoneDisplay: '3513-255398',
  whatsappBase: 'https://wa.me/5493513255398',
  instagramHandle: '@julio.a.zambrano',
  instagramUrl: 'https://instagram.com/julio.a.zambrano',
  partnerName: 'Mena Impresiones',
  partnerUrl: 'https://menaimpresiones.netlify.app/',
};

export const GALLERY_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'todos', label: 'Todos los proyectos' },
  { id: 'energia-eolica', label: 'Energía Eólica y Fundaciones' },
  { id: 'hormigon-armado', label: 'Hormigón Armado' },
  { id: 'montaje-industrial', label: 'Estructuras y Montaje' },
];

export const PROJECT_PHOTOS: ProjectPhoto[] = [
  {
    id: 'eolica-armadura-circular',
    src: '/assets/aistudio/20170210_094720_b3fa42bc.jpg',
    alt: 'Base circular de hormigón armado con armadura radial de alta densidad y jaula de anclaje central para aerogenerador',
    title: 'Armadura de Base Circular para Aerogenerador',
    subtitle: 'Ferralla radial y anular con control de jaula de anclaje central',
    category: 'energia-eolica',
    categoryLabel: 'Energía Eólica y Fundaciones',
    year: '2017',
    dateLabel: 'Febrero 2017',
    location: 'Parque Eólico · Obra de Infraestructura',
    description:
      'Ejecución y verificación en sitio de armadura inferior radial y anular de alta densidad sobre hormigón de limpieza, junto al montaje y alineación del conjunto central de pernos de anclaje previo al colado masivo de fundación.',
    technicalHighlights: [
      'Armadura radial y circunferencial de alta cuantía',
      'Nivelación de precisión de jaula de pernos',
      'Supervisión de obra e inspección previa a hormigonado',
    ],
    inquiryArea: 'Cálculo Estructural / Obra Civil',
    orientation: 'landscape',
    bentoSpan: 'lg:col-span-7 lg:row-span-2',
  },
  {
    id: 'torre-industrial-hormigon',
    src: '/assets/aistudio/DSCN6335_1__59393fcc.JPG',
    alt: 'Vista aérea de estructura industrial en hormigón armado con grúa torre, encofrados modulares rojos y posicionamiento de equipo cilíndrico',
    title: 'Torre Industrial y Montaje de Equipos en Altura',
    subtitle: 'Estructura aporticada de gran porte con encofrado trepante y grúa torre',
    category: 'hormigon-armado',
    categoryLabel: 'Hormigón Armado',
    year: '2008',
    dateLabel: 'Noviembre 2008',
    location: 'Planta Industrial · Obra Civil Pesada',
    description:
      'Construcción simultánea de columnas y vigas monumentales de hormigón armado mediante sistemas de encofrado modular y andamiaje industrial de gran altura, coordinada con el posicionamiento interior de un equipo de proceso cilíndrico.',
    technicalHighlights: [
      'Encofrados modulares en altura y torres de apuntalamiento',
      'Coordinación de obra civil con montaje electromecánico',
      'Logística integral de izaje con grúa torre',
    ],
    inquiryArea: 'Cálculo Estructural / Obra Civil',
    orientation: 'portrait',
    bentoSpan: 'lg:col-span-5 lg:row-span-2',
  },
  {
    id: 'grua-liebherr-jaula-anclaje',
    src: '/assets/aistudio/20170210_094859_d973041e.jpg',
    alt: 'Grúa móvil telescópica Liebherr LTM 1130-5.1 posicionada junto a jaula metálica de pernos de anclaje para aerogenerador',
    title: 'Maniobra de Izaje con Grúa Móvil de Gran Porte',
    subtitle: 'Preparación y verticalización de jaula de anclaje con Liebherr LTM 1130-5.1',
    category: 'energia-eolica',
    categoryLabel: 'Energía Eólica y Fundaciones',
    year: '2017',
    dateLabel: 'Febrero 2017',
    location: 'Parque Eólico · Plataforma de Grúa',
    description:
      'Planificación de plataforma estabilizada y maniobra de izaje pesado con grúa telescópica de 130 toneladas para la verticalización y traslado de la jaula metálica de pernos hacia la excavación de fundación.',
    technicalHighlights: [
      'Verificación de plataforma portante y estabilizadores',
      'Plan de izaje con grúa Liebherr LTM 1130-5.1',
      'Control de eslingado y seguridad operativa',
    ],
    inquiryArea: 'Cálculo Estructural / Obra Civil',
    orientation: 'landscape',
    bentoSpan: 'lg:col-span-6',
  },
  {
    id: 'montaje-jaula-excavacion',
    src: '/assets/aistudio/20170210_165257_2ec9b9c2.jpg',
    alt: 'Grúa Grove operando sobre excavación circular de parque eólico posicionando la jaula de anclaje central',
    title: 'Posicionamiento de Anclaje en Excavación Circular',
    subtitle: 'Asentamiento y aplomado central sobre hormigón de limpieza',
    category: 'energia-eolica',
    categoryLabel: 'Energía Eólica y Fundaciones',
    year: '2017',
    dateLabel: 'Febrero 2017',
    location: 'Parque Eólico · Frente de Fundaciones',
    description:
      'Descenso controlado y posicionamiento topográfico de la jaula de anclaje dentro de la excavación de fundación circular mediante grúa Grove todoterreno, garantizando tolerancias milimétricas para el montaje posterior de la torre.',
    technicalHighlights: [
      'Control topográfico de ejes, cotas y verticalidad',
      'Excavación en suelo granular y hormigón de limpieza',
      'Coordinación de frentes simultáneos de obra civil',
    ],
    inquiryArea: 'Cálculo Estructural / Obra Civil',
    orientation: 'landscape',
    bentoSpan: 'lg:col-span-6',
  },
  {
    id: 'portico-hormigon-gran-porte',
    src: '/assets/aistudio/DSCN6330_1__6acf6a9c.JPG',
    alt: 'Elevación exterior de pórticos de hormigón armado de múltiples niveles con apuntalamiento metálico y encofrados trepantes',
    title: 'Pórticos Monumentales de Hormigón Armado',
    subtitle: 'Estructura industrial multinivel, encofrados trepantes y galería inclinada',
    category: 'hormigon-armado',
    categoryLabel: 'Hormigón Armado',
    year: '2008',
    dateLabel: 'Noviembre 2008',
    location: 'Planta Industrial · Edificio de Proceso',
    description:
      'Vista exterior del avance estructural de pórticos de hormigón armado visto de gran sección y altura, integrando torres de apuntalamiento, encofrados trepantes perimetrales y vinculación con galería inclinada de transporte.',
    technicalHighlights: [
      'Columnas y vigas de gran sección en hormigón armado',
      'Apuntalamiento de grandes luces y cargas elevadas',
      'Vinculación con ductos y galerías metálicas industriales',
    ],
    inquiryArea: 'Cálculo Estructural / Obra Civil',
    orientation: 'landscape',
    bentoSpan: 'lg:col-span-4',
  },
  {
    id: 'izaje-modulo-reticulado',
    src: '/assets/aistudio/DSCN6396_06a2c99e.JPG',
    alt: 'Módulo estructural metálico reticulado suspendido por eslingas de acero desde grúa telescópica en montaje industrial',
    title: 'Izaje de Módulo Estructural Reticulado',
    subtitle: 'Montaje en altura de bastidor metálico con eslingas de acero',
    category: 'montaje-industrial',
    categoryLabel: 'Estructuras y Montaje',
    year: '2008',
    dateLabel: 'Septiembre 2008',
    location: 'Planta Industrial · Montaje de Estructura Metálica',
    description:
      'Maniobra de elevación y emplazamiento de subconjunto estructural metálico reticulado prearmado a nivel de piso, optimizando tiempos de montaje y reduciendo la exposición a trabajos en altura.',
    technicalHighlights: [
      'Prearmado en playa y montaje por módulos completos',
      'Verificación de puntos de izaje y estabilidad del reticulado',
      'Empalmes abulonados y control dimensional en altura',
    ],
    inquiryArea: 'Cálculo Estructural / Obra Civil',
    orientation: 'landscape',
    bentoSpan: 'lg:col-span-4',
  },
  {
    id: 'montaje-tolvas-planta',
    src: '/assets/aistudio/DSCN6403_fd432b65.JPG',
    alt: 'Montaje de tolvas industriales de acero y estructura metálica sobre losa de hormigón con playa de prearmado de fondo',
    title: 'Montaje de Tolvas y Equipos sobre Losa Industrial',
    subtitle: 'Emplazamiento de tolvas metálicas e integración con playa de prearmado',
    category: 'montaje-industrial',
    categoryLabel: 'Estructuras y Montaje',
    year: '2008',
    dateLabel: 'Septiembre 2008',
    location: 'Planta Industrial · Plataforma de Proceso',
    description:
      'Posicionamiento de tolvas metálicas de proceso y bastidores estructurales sobre losa de hormigón armado, articulando secuencia constructiva con la playa de prearmado de estructuras metálicas contigua.',
    technicalHighlights: [
      'Interfaz precisa entre anclajes de hormigón y equipos metálicos',
      'Gestión de playa de prearmado y secuencia de montaje',
      'Control de calidad en soldaduras y seguridad en altura',
    ],
    inquiryArea: 'Cálculo Estructural / Obra Civil',
    orientation: 'landscape',
    bentoSpan: 'lg:col-span-4',
  },
];

export const ENGINEERING_APPS: EngineeringApp[] = [
  {
    id: 'honorarios',
    title: 'Presupuesto de Honorarios (Córdoba)',
    kicker: 'DL 1332-C-56 · Visado CIC',
    description:
      'Liquidación integral de honorarios profesionales para Arquitectura, Ingeniería, Mensuras, Tasaciones y Pericias, incluyendo aportes Caja Ley 8470, visado CIC y exportación PDF ajustada a formato A4.',
    url: 'https://jzambrano2010.github.io/Ingenieros-Reg-9/',
    ctaLabel: 'Abrir calculadora',
    icon: 'scale',
  },
  {
    id: 'electricas',
    title: 'Instalaciones Eléctricas Certificadas',
    kicker: 'Instaladores y Profesionales',
    description:
      'Asistente técnico para el dimensionamiento, verificación normativa, generación de memoria descriptiva y documentación de respaldo para certificación de instalaciones eléctricas seguras.',
    url: 'https://instalaciones-jaz.vercel.app/',
    ctaLabel: 'Ingresar a Instalaciones JAZ',
    icon: 'zap',
  },
  {
    id: 'presupuestador-completo',
    title: 'Presupuestador Completo de Obras',
    kicker: 'Obras de Arquitectura e Ingeniería',
    description:
      'Sistema integral de cómputo métrico, análisis de precios unitarios, rendimientos de mano de obra y determinación de costos directos e indirectos para proyectos de obra completos.',
    url: 'https://jzambrano2010.github.io/presupuestador-completo/',
    ctaLabel: 'Abrir presupuestador',
    icon: 'building',
  },
  {
    id: 'materiales-simples',
    title: 'Cálculo de Materiales de Tareas Simples',
    kicker: 'Cómputo Rápido en Obra',
    description:
      'Estimación ágil y precisa de insumos para hormigón, mampostería, revoques, contrapisos y cubiertas orientada a resolver tareas puntuales y compras rápidas de obra.',
    url: 'https://jzambrano2010.github.io/presupuestador-y-c-mputo-de-obras-profesional/',
    ctaLabel: 'Calcular materiales',
    icon: 'layers',
  },
  {
    id: 'catastro-ia',
    title: 'Análisis Catastral, Informe Técnico y Descripción de Parcela',
    kicker: 'IA Aplicada · Agrimensura y Catastro',
    description:
      'Procesamiento asistido de documentación catastral, redacción técnica de descripciones de parcelas, balances de superficies e informes profesionales para trámites de mensura, loteos y subdivisión.',
    url: 'https://jzambrano2010.github.io/catastro/',
    ctaLabel: 'Iniciar módulo Catastro',
    icon: 'map',
    featured: true,
  },
];

export const CONSULTING_SERVICES: ConsultingService[] = [
  {
    number: '01',
    title: 'Cálculos Estructurales',
    description:
      'Diseño, verificación y memorias de cálculo en hormigón armado, estructuras metálicas de grandes luces, naves industriales, fundaciones especiales y obras civiles pesadas.',
    inquiryArea: 'Cálculo Estructural / Obra Civil',
  },
  {
    number: '02',
    title: 'Ingeniería Ambiental',
    description:
      'Avisos de Proyecto, Estudios de Impacto Ambiental (EIA), auditorías ambientales, gestión de efluentes y habilitaciones ante organismos provinciales y municipales.',
    inquiryArea: 'Ingeniería Ambiental / EIA',
  },
  {
    number: '03',
    title: 'Instalaciones Técnicas',
    description:
      'Proyecto, cálculo y certificación de instalaciones eléctricas, sanitarias, pluviales y redes de infraestructura para viviendas, comercios y plantas industriales.',
    inquiryArea: 'Instalaciones Eléctricas / Técnicas',
  },
  {
    number: '04',
    title: 'Cómputo y Presupuesto',
    description:
      'Elaboración de pliegos licitatorios, cómputo métrico detallado, curvas de inversión, redeterminación de precios y seguimiento económico de obra.',
    inquiryArea: 'Cómputo Métrico y Presupuesto',
  },
  {
    number: '05',
    title: 'Loteos, Catastro y Mensuras',
    description:
      'Factibilidad técnica y ambiental de urbanizaciones, infraestructura vial e hidráulica para loteos, informes catastrales y soporte a tareas topográficas.',
    inquiryArea: 'Loteos / Análisis Catastral',
  },
  {
    number: '06',
    title: 'IA Aplicada a la Ingeniería',
    description:
      'Desarrollo de flujos automatizados y aplicaciones web a medida con Inteligencia Artificial para análisis de pliegos, normativas y productividad de estudios técnicos.',
    inquiryArea: 'Soporte / Licencia Aplicaciones Web',
  },
];

export const INSTITUTIONAL_PORTALS: InstitutionalPortal[] = [
  {
    name: 'Colegio de Ingenieros Civiles',
    shortNote: 'CIC Córdoba',
    url: 'https://www.civiles.org.ar/',
  },
  {
    name: 'Caja Previsión Ley 8470',
    shortNote: 'Aportes y boletas',
    url: 'https://www.caja8470.com.ar/',
  },
  {
    name: 'Mapas Córdoba (IDECOR)',
    shortNote: 'Catastro y capas GIS',
    url: 'https://mapascordoba.gob.ar/#/mapas',
  },
  {
    name: 'Ciudadano Digital (CiDi)',
    shortNote: 'Trámites provinciales',
    url: 'https://cidi.cba.gov.ar/portal-publico/',
  },
  {
    name: 'Google Earth Web',
    shortNote: 'Relevamiento satelital',
    url: 'https://earth.google.com/web/',
  },
];

export const INQUIRY_AREAS = [
  'Cálculo Estructural / Obra Civil',
  'Ingeniería Ambiental / EIA',
  'Instalaciones Eléctricas / Técnicas',
  'Cómputo Métrico y Presupuesto',
  'Loteos / Análisis Catastral',
  'Soporte / Licencia Aplicaciones Web',
];

export const CLIENT_PROFILES = [
  'Colega Ingeniero / Arquitecto',
  'Instalador Matriculado',
  'Empresa Constructora / Desarrollista',
  'Comitente Particular',
];
