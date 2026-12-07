import {
  BadgeCheck,
  Calculator,
  CheckCircle2,
  Database,
  GraduationCap,
  Microscope,
  Sigma,
  TrendingUp,
  Binary,
} from 'lucide-react'

import { seccionPaginaApi } from './seccionPaginaService'

export const pregradoHero = {
  eyebrow: 'Carrera de Licenciatura · UMSA',
  title: ['Forjando los líderes', 'del análisis de datos', 'en Bolivia.'],
  description:
    'La incertidumbre es el caos; la estadística es la ley que lo gobierna. Únete a una formación científica con enfoque cuantitativo, tecnológico y ético.',
  imageUrl:
    '/images/pregrado/pregrado_hero.jpg',
  primaryCta: { label: 'Ver plan de estudios', href: '/pregrado/malla-curricular' },
}

export const graduateCompetencies = {
  tag: 'Excelencia',
  title: 'Competencias del Egresado',
  sub: 'Formación rigurosa para liderar la ciencia de datos en sectores estratégicos de Bolivia.',
  degree: {
    icon: GraduationCap,
    title: 'Licenciado en Estadística',
    subtitle: 'Acreditación nacional vigente',
    decorationIcon: Sigma,
  },
  accordions: [
    {
      id: 'modelamiento',
      title: 'Modelamiento y Análisis Estadístico',
      icon: Calculator,
      bullets: [
        {
          icon: CheckCircle2,
          title: 'Fundamentación Matemática',
          text: 'Formula, valida y resuelve problemas usando probabilidad e inferencia.',
        },
        {
          icon: CheckCircle2,
          title: 'Inferencia y Predicción',
          text: 'Explica fenómenos y proyecta escenarios bajo incertidumbre.',
        },
        {
          icon: CheckCircle2,
          title: 'Análisis Multivariante',
          text: 'Identifica patrones complejos en grandes volúmenes de variables.',
        },
      ],
    },
    {
      id: 'innovacion',
      title: 'Gestión de Datos e Innovación',
      icon: Database,
      bullets: [
        {
          icon: CheckCircle2,
          title: 'Arquitectura de Datos',
          text: 'Administra datos relacionales y dimensionales con enfoque de seguridad.',
        },
        {
          icon: CheckCircle2,
          title: 'Data Science y Big Data',
          text: 'Extrae valor estratégico con minería de datos y aprendizaje automático.',
        },
        {
          icon: CheckCircle2,
          title: 'Procesos Estocásticos',
          text: 'Modela series de tiempo y dinámicas aleatorias en distintos dominios.',
        },
      ],
    },
    {
      id: 'investigacion',
      title: 'Investigación Científica',
      icon: Microscope,
      bullets: [
        {
          icon: CheckCircle2,
          title: 'Diseño Metodológico',
          text: 'Planifica encuestas y muestras para estudios de alcance nacional.',
        },
        {
          icon: CheckCircle2,
          title: 'Comunicación de Hallazgos',
          text: 'Traduce resultados estadísticos en informes ejecutivos de decisión.',
        },
      ],
    },
  ],
}

export const careerOutcomes = {
  tag: 'Proyección',
  title: 'Salidas Laborales',
  sub: 'Nuestros graduados ocupan puestos de decisión en la economía del dato.',
  featured: {
    badge: 'Más demandado',
    title: 'Científico de Datos',
    subtitle: 'Data Scientist',
    description:
      'Optimiza procesamientos y predice tendencias con analítica avanzada, modelos estadísticos e IA aplicada.',
    icon: Binary,
    ctaLabel: 'Ver perfil',
  },
  cards: [
    {
      title: 'Consultor Actuarial',
      description: 'Seguros, pensiones y modelos de riesgo financiero.',
      icon: Calculator,
      variant: 'light',
    },
    {
      title: 'Investigador Senior',
      description: 'Especialista en demografía y diseño de experimentos sociales.',
      icon: Microscope,
      variant: 'dark',
    },
    {
      title: 'Líder Estratégico',
      description:
        'Dirección de estadística en corporaciones, banca y entidades de gobierno.',
      icon: TrendingUp,
      variant: 'wide',
    },
  ],
}

export const occupationalField = {
  tag: 'Ubicación',
  title: 'Campo Ocupacional',
  sectors: {
    Estatales: [
      {
        name: 'INE Bolivia',
        line: 'Instituto Nacional de Estadística',
        description: 'Diseño de muestras maestras, censos y análisis demográfico avanzado.',
      },
      {
        name: 'Ministerios',
        line: 'Economía y Planificación',
        description: 'Modelamiento de políticas públicas y seguimiento de indicadores sociales.',
      },
      {
        name: 'Reguladores',
        line: 'ASFI, ANH y APS',
        description: 'Control técnico de mercados mediante auditoría de datos y riesgos.',
      },
    ],
    Finanzas: [
      {
        name: 'Banca Privada',
        line: 'Entidades Financieras',
        description: 'Modelos de credit scoring, fraude y evaluación de cartera.',
      },
      {
        name: 'Seguros',
        line: 'Mercado Asegurador',
        description: 'Cálculo actuarial de primas y estimación de reservas técnicas.',
      },
      {
        name: 'Inversiones',
        line: 'Mercado de Capitales',
        description: 'Proyección de activos y optimización de portafolios.',
      },
    ],
    Ciencia: [
      {
        name: 'Epidemiología',
        line: 'Salud Pública',
        description: 'Vigilancia de brotes, bioestadística y análisis de ensayos.',
      },
      {
        name: 'Investigación',
        line: 'Universidades y ONG',
        description: 'Diseño experimental y evaluación de impacto social.',
      },
      {
        name: 'Biomedicina',
        line: 'Genómica y Clínica',
        description: 'Análisis de datos genéticos y validación de protocolos.',
      },
    ],
    Corporativo: [
      {
        name: 'Big Data',
        line: 'Tech y E-commerce',
        description: 'Predicción de consumo y optimización de logística.',
      },
      {
        name: 'Marketing',
        line: 'Inteligencia de Mercados',
        description: 'Segmentación, minería de opiniones y analítica digital.',
      },
      {
        name: 'Industria',
        line: 'Control de Calidad',
        description: 'Metodologías seis sigma y mejora de procesos.',
      },
    ],
  },
  cta: {
    title: '¿Listo para transformar la realidad con datos?',
    buttonLabel: 'Inicia tu carrera hoy',
    status: {
      icon: BadgeCheck,
      label: 'Alta demanda profesional',
      metric: '',
    },
  },
}

function buildSectionMap(sections) {
  const map = {}
  if (Array.isArray(sections)) {
    for (const s of sections) {
      const key = s.claveCampo || s.clave_campo
      if (key) map[key] = s.valor
    }
  }
  return {
    get: (key) => map[key],
  }
}

export async function loadProfilePageData() {
  try {
    const sections = await seccionPaginaApi.list('/pregrado/perfil-profesional').catch(() => [])
    const secMap = buildSectionMap(sections)

    const hero = {
      ...pregradoHero,
      eyebrow: secMap.get('perfil_hero_etiqueta') || pregradoHero.eyebrow,
      title: [
        secMap.get('perfil_hero_titulo_01') || pregradoHero.title[0],
        secMap.get('perfil_hero_titulo_02') || pregradoHero.title[1],
        secMap.get('perfil_hero_titulo_03') || pregradoHero.title[2],
      ],
      description: secMap.get('perfil_hero_descripcion') || pregradoHero.description,
      imageUrl: secMap.get('perfil_hero_imagen') || pregradoHero.imageUrl,
      primaryCta: {
        ...pregradoHero.primaryCta,
        label: secMap.get('perfil_hero_cta_principal') || pregradoHero.primaryCta.label,
      },
    }

    const competencies = {
      ...graduateCompetencies,
      tag: secMap.get('perfil_competencias_etiqueta') || graduateCompetencies.tag,
      title: secMap.get('perfil_competencias_titulo') || graduateCompetencies.title,
      sub: secMap.get('perfil_competencias_subtitulo') || graduateCompetencies.sub,
      degree: {
        ...graduateCompetencies.degree,
        title: secMap.get('perfil_competencias_grado_titulo') || graduateCompetencies.degree.title,
        subtitle: secMap.get('perfil_competencias_grado_subtitulo') || graduateCompetencies.degree.subtitle,
      },
      accordions: graduateCompetencies.accordions.map((item, idx) => {
        const num = String(idx + 1).padStart(2, '0')
        return {
          ...item,
          title: secMap.get(`perfil_competencias_tarjeta_${num}_titulo`) || item.title,
          bullets: item.bullets.map((bullet, bIdx) => {
            const bNum = String(bIdx + 1).padStart(2, '0')
            return {
              ...bullet,
              title: secMap.get(`perfil_competencias_tarjeta_${num}_punto_${bNum}_titulo`) || bullet.title,
              text: secMap.get(`perfil_competencias_tarjeta_${num}_punto_${bNum}_texto`) || bullet.text,
            }
          }),
        }
      }),
    }

    const career = {
      ...careerOutcomes,
      tag: secMap.get('perfil_salidas_etiqueta') || careerOutcomes.tag,
      title: secMap.get('perfil_salidas_titulo') || careerOutcomes.title,
      sub: secMap.get('perfil_salidas_subtitulo') || careerOutcomes.sub,
      featured: {
        ...careerOutcomes.featured,
        badge: secMap.get('perfil_salidas_destacado_badge') || careerOutcomes.featured.badge,
        title: secMap.get('perfil_salidas_destacado_titulo') || careerOutcomes.featured.title,
        subtitle: secMap.get('perfil_salidas_destacado_subtitulo') || careerOutcomes.featured.subtitle,
        description: secMap.get('perfil_salidas_destacado_desc') || careerOutcomes.featured.description,
      },
      cards: careerOutcomes.cards.map((c, idx) => {
        const num = String(idx + 1).padStart(2, '0')
        return {
          ...c,
          title: secMap.get(`perfil_salidas_card_${num}_titulo`) || c.title,
          description: secMap.get(`perfil_salidas_card_${num}_desc`) || c.description,
        }
      }),
    }

    const pad = (i) => String(i + 1).padStart(2, '0')
    const field = {
      ...occupationalField,
      tag: secMap.get('perfil_campo_etiqueta') || occupationalField.tag,
      title: secMap.get('perfil_campo_titulo') || occupationalField.title,
      sectors: Object.fromEntries(
        Object.entries(occupationalField.sectors).map(([name, items], si) => [
          secMap.get(`perfil_campo_sector_${pad(si)}_nombre`) || name,
          items.map((item, ii) => {
            const k = `perfil_campo_sector_${pad(si)}_item_${pad(ii)}`
            return {
              ...item,
              name: secMap.get(`${k}_nombre`) || item.name,
              line: secMap.get(`${k}_linea`) || item.line,
              description: secMap.get(`${k}_descripcion`) || item.description,
            }
          }),
        ]),
      ),
    }

    return { hero, competencies, career, field }
  } catch (err) {
    console.error('Error cargando datos de perfil:', err)
    return {
      hero: pregradoHero,
      competencies: graduateCompetencies,
      career: careerOutcomes,
      field: occupationalField,
    }
  }
}
