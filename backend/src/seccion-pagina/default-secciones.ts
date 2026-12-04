import { SeccionPaginaData } from './seccion-pagina.service';

/**
 * Claves por defecto que se aseguran automáticamente al arrancar el backend
 * usando `skipDuplicates: true` (ON CONFLICT DO NOTHING).
 *
 * Esto garantiza que en despliegues existentes (Dokploy con volumen persistente)
 * aparezcan los nuevos campos en el editor sin sobrescribir ningún texto
 * que los administradores ya hayan modificado en producción.
 */
export const DEFAULT_SECCIONES_PAGINA: SeccionPaginaData[] = [
  // ── /institucional/acerca · Historia y Contexto ──────────────────────────
  {
    claveCampo: 'nosotros_historia_etiqueta',
    paginaSlug: '/institucional/acerca',
    valor: 'Compendio académico',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_historia_titulo',
    paginaSlug: '/institucional/acerca',
    valor: 'Contexto e Impacto',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_historia_parrafo_01',
    paginaSlug: '/institucional/acerca',
    valor:
      'La Carrera de Estadística de la UMSA nace de la necesidad de cuantificar el desarrollo nacional. Desde su fundación oficial en 1984, ha evolucionado de métodos puramente matemáticos a la integración de Ciencia de Datos y Machine Learning.',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_historia_parrafo_02',
    paginaSlug: '/institucional/acerca',
    valor:
      'Somos la unidad académica encargada de formar cuadros técnicos que lideran el INE y unidades de planificación del país, transformando datos en conocimiento estratégico para el desarrollo de Bolivia.',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_historia_graduacion_titulo',
    paginaSlug: '/institucional/acerca',
    valor: 'Modalidades de Graduación',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_historia_graduacion_descripcion',
    paginaSlug: '/institucional/acerca',
    valor:
      'La carrera trabaja en solucionar la brecha de titulación con Tesis de Grado, Trabajo Dirigido y Graduación por Excelencia.',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_historia_graduacion_badge_01',
    paginaSlug: '/institucional/acerca',
    valor: 'Plan de Estudios 2021',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_historia_graduacion_badge_02',
    paginaSlug: '/institucional/acerca',
    valor: 'Maestría Terminal',
    tipo: 'texto',
  },

  // ── /institucional/acerca · Encabezados de Hitos, Valores y Objetivos ────
  {
    claveCampo: 'nosotros_hito_seccion_etiqueta',
    paginaSlug: '/institucional/acerca',
    valor: 'Evolución histórica',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_hito_seccion_titulo',
    paginaSlug: '/institucional/acerca',
    valor: 'Hitos del desarrollo',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_hito_seccion_subtitulo',
    paginaSlug: '/institucional/acerca',
    valor:
      'Una trayectoria construida junto a las necesidades estadísticas de Bolivia.',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_valor_seccion_etiqueta',
    paginaSlug: '/institucional/acerca',
    valor: 'Nuestros principios',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_valor_seccion_titulo',
    paginaSlug: '/institucional/acerca',
    valor: 'Valores rectores',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_objetivo_seccion_etiqueta',
    paginaSlug: '/institucional/acerca',
    valor: 'Ejes de acción',
    tipo: 'texto',
  },
  {
    claveCampo: 'nosotros_objetivo_seccion_titulo',
    paginaSlug: '/institucional/acerca',
    valor: 'Fines institucionales',
    tipo: 'texto',
  },

  // ── /pregrado/malla-curricular · Ciclos Formativos ───────────────────────
  {
    claveCampo: 'malla_ciclos_boton_texto',
    paginaSlug: '/pregrado/malla-curricular',
    valor: 'Descargar Malla (JPG)',
    tipo: 'texto',
  },
  {
    claveCampo: 'malla_ciclos_imagen_url',
    paginaSlug: '/pregrado/malla-curricular',
    valor: '/images/pregrado/malla_curricular.jpg',
    tipo: 'imagen',
  },
  {
    claveCampo: 'malla_ciclos_etiqueta',
    paginaSlug: '/pregrado/malla-curricular',
    valor: 'Visión Longitudinal de la Carrera',
    tipo: 'texto',
  },
  {
    claveCampo: 'malla_ciclos_ruta_titulo',
    paginaSlug: '/pregrado/malla-curricular',
    valor: 'Ruta de Aprendizaje por Ciclos',
    tipo: 'texto',
  },
  {
    claveCampo: 'malla_ciclos_ruta_descripcion',
    paginaSlug: '/pregrado/malla-curricular',
    valor:
      'Estructura curricular de 8 semestres organizada en 3 ciclos formativos, complementada con materias optativas de especialización para el dominio de la Ciencia de Datos y Estadística.',
    tipo: 'texto',
  },
  {
    claveCampo: 'malla_ciclos_01_nombre',
    paginaSlug: '/pregrado/malla-curricular',
    valor: 'Ciclo Básico',
    tipo: 'texto',
  },
  {
    claveCampo: 'malla_ciclos_01_descripcion',
    paginaSlug: '/pregrado/malla-curricular',
    valor:
      'Fundamentos de cálculo, álgebra, lógica de programación y estadística descriptiva.',
    tipo: 'texto',
  },
  {
    claveCampo: 'malla_ciclos_02_nombre',
    paginaSlug: '/pregrado/malla-curricular',
    valor: 'Ciclo de Formación',
    tipo: 'texto',
  },
  {
    claveCampo: 'malla_ciclos_02_descripcion',
    paginaSlug: '/pregrado/malla-curricular',
    valor:
      'Teoría de probabilidades, inferencia matemática, ecuaciones diferenciales y muestreo inicial.',
    tipo: 'texto',
  },
  {
    claveCampo: 'malla_ciclos_03_nombre',
    paginaSlug: '/pregrado/malla-curricular',
    valor: 'Ciclo Profesional y de Titulación',
    tipo: 'texto',
  },
  {
    claveCampo: 'malla_ciclos_03_descripcion',
    paginaSlug: '/pregrado/malla-curricular',
    valor:
      'Modelos lineales, procesos estocásticos, estadística computacional, métodos multivariados, diseño experimental, minería de datos y taller de titulación profesional.',
    tipo: 'texto',
  },

  // ── /institucional/reglamentos · Enlaces editables de Marco Normativo ────
  {
    claveCampo: 'reglamentos_marco_01_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_marco_02_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_marco_03_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_marco_04_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },

  // ── /institucional/reglamentos · Enlaces editables de Reglamentos Internos
  {
    claveCampo: 'reglamentos_interno_academica_item_01_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_academica_item_02_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_academica_item_03_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_academica_item_04_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_graduacion_item_01_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_graduacion_item_02_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_graduacion_item_03_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_graduacion_item_04_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_investigacion_item_01_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_investigacion_item_02_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_investigacion_item_03_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },
  {
    claveCampo: 'reglamentos_interno_investigacion_item_04_url',
    paginaSlug: '/institucional/reglamentos',
    valor: 'https://drive.google.com/',
    tipo: 'texto',
  },

  // ── /pregrado/calendario-academico · Documento / Imagen única ────────────
  {
    claveCampo: 'calendario_hero_badge',
    paginaSlug: '/pregrado/calendario-academico',
    valor: 'Cronograma principal',
    tipo: 'texto',
  },
  {
    claveCampo: 'calendario_hero_titulo',
    paginaSlug: '/pregrado/calendario-academico',
    valor: 'Calendario Académico',
    tipo: 'texto',
  },
  {
    claveCampo: 'calendario_hero_subtitulo',
    paginaSlug: '/pregrado/calendario-academico',
    valor:
      'Consulta el calendario académico oficial de la Carrera de Estadística y descárgalo.',
    tipo: 'texto',
  },
  {
    claveCampo: 'calendario_documento_archivo',
    paginaSlug: '/pregrado/calendario-academico',
    valor: '',
    tipo: 'archivo',
  },
  {
    claveCampo: 'calendario_descarga_cta_texto',
    paginaSlug: '/pregrado/calendario-academico',
    valor: 'Descargar calendario',
    tipo: 'texto',
  },

  // ── /institucional/autoridades · Honorable Consejo Facultativo (HCF) ─────
  {
    claveCampo: 'autoridades_hcf_titulo',
    paginaSlug: '/institucional/autoridades',
    valor: 'Honorable Consejo Facultativo (HCF)',
    tipo: 'texto',
  },
  {
    claveCampo: 'autoridades_hcf_subtitulo',
    paginaSlug: '/institucional/autoridades',
    valor: 'Órgano de Cogobierno Facultativo',
    tipo: 'texto',
  },
  {
    claveCampo: 'autoridades_hcf_descripcion',
    paginaSlug: '/institucional/autoridades',
    valor:
      'Representantes docentes de la Carrera de Estadística ante el Honorable Consejo Facultativo de la FCPN.',
    tipo: 'texto',
  },
  {
    claveCampo: 'autoridades_hcf_docente_titulo',
    paginaSlug: '/institucional/autoridades',
    valor: 'Estamento Docente',
    tipo: 'texto',
  },

  // ── /estudiantes/sociedad-cientifica · Encabezado de Miembros ────────────
  {
    claveCampo: 'est_sociedad_miembros_etiqueta',
    paginaSlug: '/estudiantes/sociedad-cientifica',
    valor: 'Equipo Científico',
    tipo: 'texto',
  },
  {
    claveCampo: 'est_sociedad_miembros_titulo',
    paginaSlug: '/estudiantes/sociedad-cientifica',
    valor: 'Miembros de la Sociedad Científica',
    tipo: 'texto',
  },
  {
    claveCampo: 'est_sociedad_miembros_descripcion',
    paginaSlug: '/estudiantes/sociedad-cientifica',
    valor:
      'Estudiantes e investigadores que integran actualmente la Sociedad Científica de Estudiantes de Estadística.',
    tipo: 'texto',
  },
];
