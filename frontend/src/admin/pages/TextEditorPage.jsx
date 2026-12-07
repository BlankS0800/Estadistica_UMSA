import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { seccionPaginaService } from '../services/seccion-pagina.service'
import { authStateService } from '../services/auth-state.service'
import { uploadService } from '../services/upload.service'
import PlantelCrud from '../components/PlantelCrud'
import EstudianteAutoridadCrud from '../components/EstudianteAutoridadCrud'
import ConvenioCrud from '../components/ConvenioCrud'
import MateriaPlanCrud from '../components/MateriaPlanCrud'
import DirectivoEstudianteCrud from '../components/DirectivoEstudianteCrud'
import ConvocatoriaAuxiliaturaCrud from '../components/ConvocatoriaAuxiliaturaCrud'
import PasantiaCrud from '../components/PasantiaCrud'
import PublicacionesEstudiantilesCrud from '../components/PublicacionesEstudiantilesCrud'
import MatrizCientificaCrud from '../components/MatrizCientificaCrud'
import MiembroSociedadCrud from '../components/MiembroSociedadCrud'
import AutorCrud from '../components/AutorCrud'
import LibroCrud from '../components/LibroCrud'
import RevistaCrud from '../components/RevistaCrud'
import DocumentoDigitalCrud from '../components/DocumentoDigitalCrud'
import TesisCrud from '../components/TesisCrud'
import BancoDatosCrud from '../components/BancoDatosCrud'
import DatosArchivoCrud from '../components/DatosArchivoCrud'
import NoticiaCrud from '../components/NoticiaCrud'
import UserCrud from '../components/UserCrud'
import CarouselEditor from '../components/CarouselEditor'

import {
  IconSearch,
  IconFileText,
  IconImage,
  IconHandshake,
  IconGraduationCap,
  IconUsers,
  IconChevronDown,
  IconArrowLeft,
  IconArrowRight,
  IconClose,
  IconSave,
  IconUpload,
  IconLogOut,
  IconLock,
  IconCheck,
  IconAlertCircle,
  IconBookOpen,
  IconCalendar,
  IconLayers,
  IconTrash,
  IconCopy,
  IconExternalLink,
} from '../components/Icons'

// ID del video de YouTube (el código después de ?v= en la URL). Video "No listado".
const TUTORIAL_VIDEO_ID = '6MDMkqInYbU'

const pageGroups = [
  { label: 'Inicio', items: [{ slug: '/', label: 'Inicio' }] },
  {
    label: 'Institucional',
    items: [
      { slug: '/institucional/acerca', label: 'Acerca de la carrera' },
      { slug: '/institucional/acreditacion', label: 'Acreditación y evaluación continua', aliases: ['/acreditacion'] },
      { slug: '/institucional/autoridades', label: 'Autoridades' },
      { slug: '/institucional/docentes', label: 'Plantel docente y administrativo' },
      { slug: '/institucional/convenios', label: 'Convenios interinstitucionales' },
      { slug: '/institucional/reglamentos', label: 'Reglamentos y resoluciones' },
    ],
  },
  {
    label: 'Pregrado',
    items: [
      { slug: '/pregrado/perfil-profesional', label: 'Perfil profesional' },
      { slug: '/pregrado/malla-curricular', label: 'Malla curricular' },
      { slug: '/pregrado/calendario-academico', label: 'Calendario académico' },
      { slug: '/pregrado/admisiones', label: 'Admisiones' },
      { slug: '/pregrado/convalidaciones', label: 'Convalidaciones' },
      { slug: '/pregrado/modalidades-graduacion', label: 'Modalidades de graduación' },
    ],
  },
  {
    label: 'Estudiantes',
    items: [
      { slug: '/estudiantes/guia-seguimiento-tramites', label: 'Trámites estudiantiles' },
      { slug: '/estudiantes/centro-estudiantes', label: 'Centro de estudiantes' },
      { slug: '/estudiantes/convocatorias-auxiliaturas', label: 'Auxiliaturas' },
      { slug: '/estudiantes/pasantias-bolsa-trabajo', label: 'Pasantías y bolsa de trabajo' },
      { slug: '/estudiantes/sociedad-cientifica', label: 'Sociedad científica' },
    ],
  },
  {
    label: 'Recursos',
    items: [
      { slug: '/recursos/biblioteca', label: 'Biblioteca' },
      { slug: '/recursos/banco-datos', label: 'Banco de datos' },
      { slug: '/recursos/revistas', label: 'Revistas' },
      { slug: '/recursos/tesis', label: 'Tesis' },
      { slug: '/recursos/documentos', label: 'Documentos' },

    ],
  },
  { label: 'Contacto', items: [{ slug: '/contacto', label: 'Contacto' }] },
]

const pageTabs = pageGroups.flatMap((group) => group.items)

const KNOWN_GROUP_LABELS = {
  acreditacion: 'Acreditación',
  historia: 'Historia y Contexto',
  hito: 'Hitos Históricos',
  egresado: 'Perfil del Titulado',
  ieta: 'IETA',
  inicio: 'Inicio',
  mision: 'Misión',
  vision: 'Visión',
  objetivo: 'Objetivos',
  valor: 'Valores',
  chip: 'Chips Informativos',
  credencial: 'Credenciales y Acreditaciones',
  cta: 'Llamado a la Acción (CTA)',
  impacto: 'Impacto Institucional',
  hero: 'Portada (Hero)',
  contacto: 'Contacto',
  perfil: 'Perfil Profesional',
  admision: 'Admisiones',
  admisiones: 'Admisiones',
  requisito: 'Requisitos',
  requisitos: 'Requisitos',
  malla: 'Malla Curricular',
  convenio: 'Convenios',
  reglamento: 'Reglamentos',
  tramite: 'Trámites',
  tramites: 'Trámites',
  pasantia: 'Pasantías',
  pasantias: 'Pasantías',
  revista: 'Revistas y Publicaciones',
  biblioteca: 'Biblioteca',
  aptitud: 'Aptitudes',
  competencias: 'Competencias de Grado',
  salidas: 'Salidas Laborales',
  campo: 'Campo Ocupacional',
  convalidacion: 'Convalidaciones',
  calendario: 'Calendario Académico',
  graduacion: 'Modalidades de Graduación',
  auxiliatura: 'Auxiliaturas',
  sociedad: 'Sociedad Científica',
  directiva: 'Directiva',
  cee: 'Centro de Estudiantes',
  ciclos: 'Ciclos Formativos',
  electivas: 'Materias Electivas',
  electiva: 'Seminarios Electivos',
  areas: 'Áreas de Especialidad',
  leyenda: 'Leyenda de Áreas',
  mesa: 'Mesa de Exámenes',
  regular: 'Semestre Regular',
  comunicado: 'Comunicados Oficiales',
  descarga: 'Descargas y Resoluciones',
  nota: 'Notas y Disposiciones',
  especial: 'Admisiones Especiales',
  cronograma: 'Cronograma y Gestiones',
  intro: 'Introducción',
  pasos: 'Pasos del Proceso',
  procedimiento: 'Procedimientos',
  taller: 'Taller de Titulación',
  regulares: 'Modalidades Regulares',
  psa: 'Vía Regular · PSA',
  preu: 'Vía Regular · Pre-U',
  paralelas: 'Especial · Carreras Paralelas',
  profesionales: 'Especial · Admisión de Profesionales',
  cambio: 'Especial · Cambio de Carrera',
  traspaso: 'Especial · Traspasos',
  olimpiadas: 'Especial · Olimpiadas Científicas',
  notas: 'Especial · Mejores Bachilleres',
  deportistas: 'Especial · Deportistas Destacados',
  discapacidad: 'Especial · Personas con Discapacidad',
  vias: 'Vías de Titulación',
  dirigido: 'Trabajo Dirigido',
  proyecto: 'Proyecto de Grado',
  optativas: 'Materias Optativas (Etapa 04)',
  area01: 'Optativas · Área 1',
  area02: 'Optativas · Área 2',
  area03: 'Optativas · Área 3',
  area04: 'Optativas · Área 4',
  area05: 'Optativas · Área 5',
  tabla: 'Tabla de Convalidaciones',
  modalidad: 'Modalidades de Titulación',
  modalidades: 'Modalidades de Práctica',
  excelencia: 'Graduación por Excelencia',
  curriculum: 'Plan Modular y Módulos',
  inversion: 'Inversión y Cuotas',
  oferta: 'Oferta Académica',
  ofertas: 'Bolsa de Plazas Activas',
  recursos: 'Recursos y Guías',
  documentos: 'Documentos Oficiales',
  sistema: 'Sistemas de Seguimiento',
  stats: 'Estadísticas y Métricas',
  servicios: 'Servicios Estudiantiles',
  estructura: 'Estructura Democrática',
  liderazgo: 'Representantes y Liderazgo',
  canal: 'Canales de Comunicación',
  footer: 'Pie de Página',
  guia: 'Guía de Postulación',
  alerta: 'Avisos y Comunicados',
  lineas: 'Líneas de Investigación',
  nodo: 'Nodos de Estudio',
  beneficios: 'Beneficios para Miembros',
  testimonio: 'Testimonios',
  catalogo: 'Catálogo de Libros',
  autores: 'Autores Destacados',
  varianza: 'Revista Varianza',
  directrices: 'Directrices para Autores',
  archivero: 'Archivero de Documentos',
  kardex: 'Formatos Kardex',
  sello: 'Legalizaciones y Sello',
  repositorio: 'Repositorio de Tesis',
  banco: 'Banco de Datos Estadísticos',
  archivos: 'Archivos y Descargas de Datos',
  descargas: 'Descarga de Datasets',
  biblio: 'Biblioteca',
  autor: 'Autores',
  libro: 'Libros',
  tesis: 'Tesis de Grado',
  datos: 'Banco de Datos',
  marco: 'Marco Normativo Universitario',
  interno: 'Reglamentos Internos',
  resolucion: 'Resolución Histórica',
  hcc: 'Honorable Consejo de Carrera (HCC)',
  hcf: 'Honorable Consejo Facultativo (HCF)',
  miembros: 'Miembros de la Sociedad Científica',
  documento: 'Documento / Imagen del Calendario',
}

function formatGroupLabel(groupKey) {
  if (KNOWN_GROUP_LABELS[groupKey]) {
    return KNOWN_GROUP_LABELS[groupKey]
  }
  if (!groupKey) return 'General'
  return groupKey.charAt(0).toUpperCase() + groupKey.slice(1)
}

const FIELD_WORD_MAP = {
  titulo: 'Título',
  subtitulo: 'Subtítulo',
  descripcion: 'Descripción',
  desc: 'Descripción',
  texto: 'Texto',
  contenido: 'Contenido',
  imagen: 'Imagen',
  img: 'Imagen',
  foto: 'Fotografía',
  banner: 'Banner',
  hero: 'Portada',
  badge: 'Etiqueta superior',
  etiqueta: 'Etiqueta',
  cta: 'Botón de acción',
  boton: 'Botón',
  btn: 'Botón',
  url: 'Enlace',
  link: 'Enlace',
  telefono: 'Teléfono',
  correo: 'Correo electrónico',
  email: 'Correo electrónico',
  direccion: 'Dirección',
  horario: 'Horario',
  ubicacion: 'Ubicación',
  mision: 'Misión',
  vision: 'Visión',
  objetivo: 'Objetivo',
  resumen: 'Resumen',
  nota: 'Nota',
  aviso: 'Aviso',
  alerta: 'Alerta',
  fecha: 'Fecha',
  periodo: 'Periodo',
  nombre: 'Nombre',
  cargo: 'Cargo',
  pie: 'Pie de página',
  kpi: 'Indicador',
  numero: 'Número',
  valor: 'Valor',
  label: 'Etiqueta',
  title: 'Título',
  subtitle: 'Subtítulo',
}

function formatFieldLabel(subKey, tipo) {
  if (!subKey) return tipo === 'imagen' ? 'Imagen' : 'Texto'
  const words = subKey
    .split('_')
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase()
      if (FIELD_WORD_MAP[lower]) {
        return index === 0
          ? FIELD_WORD_MAP[lower]
          : FIELD_WORD_MAP[lower].toLowerCase()
      }
      if (/^\d+$/.test(word)) return `#${word}`
      return index === 0
        ? lower.charAt(0).toUpperCase() + lower.slice(1)
        : lower
    })
  return words.join(' ')
}

const QUICK_ACCESS_ITEMS = [
  { id: 'noticias', label: 'Noticias', slug: '/', mode: 'crud', description: 'Publicar o editar noticias' },
  { id: 'banner', label: 'Banner Inicio', slug: '/', mode: 'textos', description: 'Slides, textos y fotos' },
  { id: 'auxiliaturas', label: 'Auxiliaturas', slug: '/estudiantes/convocatorias-auxiliaturas', mode: 'crud', description: 'Plazas y requisitos' },
  { id: 'docentes', label: 'Docentes', slug: '/institucional/docentes', mode: 'crud', description: 'Plantel docente' },
  { id: 'convalidaciones', label: 'Convalidaciones', slug: '/pregrado/convalidaciones', mode: 'textos', description: 'Tabla oficial y pasos' },
]

// Claves de Inicio que ya no se muestran en LandingPage.jsx
const HIDDEN_INICIO_PREFIXES = [
  'inicio_aliado_',
  'inicio_ieta_',
  'inicio_perfil_',
  'inicio_rol_',
  'inicio_stat_',
  'inicio_servicio_',
]

// Claves activas de Calendario Académico (versión simplificada con documento/imagen única)
const VISIBLE_CALENDARIO_KEYS = new Set([
  'calendario_hero_badge',
  'calendario_hero_titulo',
  'calendario_hero_subtitulo',
  'calendario_documento_archivo',
  'calendario_descarga_cta_texto',
])

function isVisibleSection(section) {
  const slug = normalizePageSlug(section.paginaSlug)
  if (slug === '/') {
    if (/^inicio_slide_\d+_stat_\d+$/.test(section.claveCampo)) return false
    if (/^inicio_acceso_\d+_stat$/.test(section.claveCampo)) return false
    return !HIDDEN_INICIO_PREFIXES.some((prefix) => section.claveCampo.startsWith(prefix))
  }
  if (slug.startsWith('/estudiantes/') && section.claveCampo.startsWith('inicio_')) return false
  if (slug === '/pregrado/calendario-academico') {
    return VISIBLE_CALENDARIO_KEYS.has(section.claveCampo)
  }
  return true
}

function isCarouselSection(section) {
  return section?.tipo === 'carrusel' || Boolean(section?.claveCampo?.endsWith('_carrusel'))
}

function isFileSection(section) {
  return section?.tipo === 'archivo' || section?.claveCampo === 'calendario_documento_archivo'
}

function isMediaSection(section) {
  return section?.tipo === 'imagen' || isFileSection(section) || isCarouselSection(section)
}

function isPdfValue(value) {
  return typeof value === 'string' && /\.pdf(\?|$)/i.test(value.trim())
}

function normalizeRawGroup(g) {
  if (g === 'serv') return 'servicios'
  if (g === 'mod') return 'modalidades'
  if (g === 'req') return 'requisitos'
  if (g === 'ben') return 'beneficios'
  if (g === 'paso') return 'pasos'
  if (g === 'linea') return 'lineas'
  if (g === 'tramite') return 'tramites'
  if (g === 'item') return 'tramites'
  if (g === 'rev') return 'revista'
  if (g === 'repo') return 'revista'
  if (g === 'doc') return 'documentos'
  if (g === 'proceso') return 'pasos'
  return g
}

// Orden de campos dentro de un grupo (según aparecen en la página pública)
const SUB_ORDER = [
  'etiqueta', 'eyebrow', 'badge', 'titulo', 'subtitulo', 'descripcion', 'nombre', 'linea', 'entidad',
  'panel', 'cupos_etiqueta', 'cupos', 'canal', 'carpeta', 'horario', 'requisito', 'proceso', 'punto',
  'highlight', 'horas', 'creditos', 'imagen', 'boton', 'url',
]

function subRank(sub) {
  const index = SUB_ORDER.findIndex((prefix) => sub.startsWith(prefix))
  return index === -1 ? 99 : index
}

// Agrupa por el primer segmento tras el prefijo: { segmento: [orden, etiqueta] }
function tokenLayout(prefix, map) {
  return (key) => {
    if (!key.startsWith(prefix)) return null
    const rest = key.slice(prefix.length)
    const cut = rest.indexOf('_')
    const token = cut === -1 ? rest : rest.slice(0, cut)
    const entry = map[token]
    if (!entry) return null
    return { key: token, label: entry[1], order: entry[0], sub: cut === -1 ? rest : rest.slice(cut + 1) }
  }
}

// Estudiantes: nombres cortos de campo -> nombres con orden y etiqueta estándar
const EST_SUB_ALIAS = { tag: 'etiqueta', sub: 'subtitulo', desc: 'descripcion', label: 'etiqueta', val: 'valor' }
function estSub(sub) {
  return sub.split('_').map((word) => EST_SUB_ALIAS[word] || word).join('_')
}
function estGroup(key, label, order, sub) {
  return { key, label, order, sub: estSub(sub) }
}
function prefixLayout(rules) {
  return (key) => {
    for (const [prefix, groupKey, label, order, rename] of rules) {
      if (key.startsWith(prefix)) {
        const sub = key.slice(prefix.length)
        return estGroup(groupKey, label, order, (rename && rename[sub]) || sub)
      }
    }
    return null
  }
}

function numbered(key, regex, build) {
  const match = key.match(regex)
  return match ? build(match, Number(match[1])) : null
}

// Páginas rehechas: grupos en el mismo orden en que aparecen en la página pública
const PAGE_LAYOUTS = {
  '/estudiantes/guia-seguimiento-tramites': (key) => {
    if (key.startsWith('est_tramites_hero_')) return estGroup('hero', 'Portada (Hero)', 10, key.slice(18))
    return (
      numbered(key, /^est_tramites_tarjeta_(\d+)_paso_(\d+_.+)$/, (m, n) =>
        estGroup(`flujo_${n}`, `Trámite ${n} · Flujo Operativo`, 21 + n * 2, m[2]),
      ) ||
      numbered(key, /^est_tramites_tarjeta_(\d+)_(.+)$/, (m, n) =>
        estGroup(`tarjeta_${n}`, `Trámite ${n} · Datos y Requisitos`, 20 + n * 2, m[2]),
      )
    )
  },
  '/estudiantes/centro-estudiantes': (key) => {
    if (key.startsWith('est_centro_hero_')) return estGroup('hero', 'Portada (Hero)', 10, key.slice(16))
    const rules = [
      [/^est_centro_canal_(\d+)_(.+)$/, (m, n) => estGroup(`canal_${n}`, `Portada · Botón de Canal ${n}`, 11 + n, m[2])],
      [/^est_centro_stats_(\d+)_(.+)$/, (m, n) => estGroup(`stat_${n}`, `Portada · Tarjeta ${n}`, 20 + n, m[2])],
      [/^est_centro_servicio_(\d+)_(.+)$/, (m, n) => estGroup(`servicio_${n}`, `Servicio ${n}`, 30 + n, m[2])],
    ]
    for (const [regex, build] of rules) {
      const hit = numbered(key, regex, build)
      if (hit) return hit
    }
    if (key.startsWith('est_centro_beneficios_')) return estGroup('beneficios', 'Servicios al Estudiante (encabezado)', 30, key.slice(22))
    const nivel = key.match(/^est_centro_nivel_(base|cee|hcc|hcf)_(.+)$/)
    if (nivel) {
      const names = { base: [41, 'Bases Estudiantiles'], cee: [42, 'Centro de Estudiantes (CEE)'], hcc: [43, 'Consejo de Carrera (HCC)'], hcf: [44, 'Consejo Facultativo (HCF)'] }
      return estGroup(`nivel_${nivel[1]}`, `Estructura · ${names[nivel[1]][1]}`, names[nivel[1]][0], nivel[2])
    }
    if (key.startsWith('est_centro_estructura_')) return estGroup('estructura', 'Estructura Democrática (encabezado)', 40, key.slice(22))
    if (key.startsWith('est_centro_directiva_')) return estGroup('directiva', 'Directiva Actual (encabezado)', 50, key.slice(21))
    return null
  },
  '/estudiantes/convocatorias-auxiliaturas': (key) => {
    if (key.startsWith('est_aux_hero_')) return estGroup('hero', 'Portada (Hero)', 10, key.slice(13))
    if (key.startsWith('est_aux_lista_')) return estGroup('lista', 'Convocatorias Vigentes (encabezado)', 20, key.slice(14))
    return (
      numbered(key, /^est_aux_proceso_paso_(\d+)_(.+)$/, (m, n) => estGroup(`paso_${n}`, `Guía de Postulación · Paso ${n}`, 30 + n, m[2])) ||
      (key.startsWith('est_aux_proceso_') ? estGroup('proceso', 'Guía de Postulación (encabezado)', 30, key.slice(16)) : null)
    )
  },
  '/estudiantes/pasantias-bolsa-trabajo': (key) => {
    if (key.startsWith('est_pasantias_hero_')) return estGroup('hero', 'Portada (Hero)', 10, key.slice(19))
    if (key.startsWith('est_pasantias_banco_')) return estGroup('banco', 'Banco de Plazas (encabezado y buscador)', 40, key.slice(20))
    if (key.startsWith('est_pasantias_convenios_')) return estGroup('convenios', 'Apartado de Convenios', 50, key.slice(24))
    return numbered(key, /^est_pasantias_modalidad_(\d+)_(.+)$/, (m, n) => estGroup(`modalidad_${n}`, `Modalidad ${n} · Tarjeta y Botón`, 20 + n, m[2]))
  },
  '/estudiantes/sociedad-cientifica': (key) => {
    if (key.startsWith('est_sociedad_hero_')) return estGroup('hero', 'Portada (Hero)', 10, key.slice(18))
    if (key.startsWith('est_sociedad_miembros_')) return estGroup('miembros', 'Miembros de la Sociedad Científica (encabezado)', 70, key.slice(22))
    const rules = [
      [/^est_sociedad_grupo_(\d+)_(.+)$/, (m, n) => estGroup(`grupo_${n}`, `Grupo de Estudio ${n}`, 20 + n, m[2])],
      [/^est_sociedad_ventaja_(\d+)_(.+)$/, (m, n) => estGroup(`ventaja_${n}`, `Ventaja ${n}`, 30 + n, m[2])],
      [/^est_sociedad_proceso_paso_(\d+)_(.+)$/, (m, n) => estGroup(`paso_${n}`, `Proceso de Admisión · Paso ${n}`, 40 + n, m[2])],
    ]
    for (const [regex, build] of rules) {
      const hit = numbered(key, regex, build)
      if (hit) return hit
    }
    if (key.startsWith('est_sociedad_grupos_')) return estGroup('grupos', 'Grupos de Estudio (encabezado)', 20, key.slice(20))
    if (key.startsWith('est_sociedad_ventajas_')) return estGroup('ventajas', 'Ventajas de Pertenecer (encabezado)', 30, key.slice(22))
    if (key.startsWith('est_sociedad_proceso_')) return estGroup('proceso', 'Proceso de Admisión (encabezado)', 40, key.slice(21))
    return null
  },
  '/recursos/biblioteca': prefixLayout([
    ['rec_biblio_hero_', 'hero', 'Portada (Hero)', 10],
    ['rec_biblio_buscador_', 'buscador', 'Barra de Búsqueda', 20, { libros: 'buscador_libros', autores: 'buscador_autores' }],
    ['rec_biblio_libros_', 'libros', 'Catálogo · Libros Destacados', 30],
    ['rec_biblio_indice_autores_', 'autores', 'Directorio · Índice de Autores', 40],
    ['rec_biblio_buscar_', 'buscar', 'Bloque «¿Buscas más libros?»', 50],
  ]),
  '/recursos/banco-datos': prefixLayout([
    ['rec_banco_hero_', 'hero', 'Portada (Hero)', 10],
    ['rec_banco_stats_c1_', 'indicador_1', 'Portada · Indicador 1', 11, { val: 'valor', lbl: 'etiqueta' }],
    ['rec_banco_stats_c2_', 'indicador_2', 'Portada · Indicador 2', 12, { val: 'valor', lbl: 'etiqueta' }],
    ['rec_banco_buscador_', 'resultados', 'Búsqueda y Resultados', 20, { placeholder: 'buscador' }],
    ['rec_banco_resultados_', 'resultados', 'Búsqueda y Resultados', 20],
  ]),
  '/recursos/revistas': prefixLayout([
    ['rec_revistas_hero_', 'hero', 'Portada (Hero)', 10],
    ['rec_revistas_ieta_', 'ieta', 'Bloque «¿Te interesa conocer más?»', 30],
  ]),
  '/recursos/tesis': prefixLayout([
    ['rec_tesis_hero_', 'hero', 'Portada (Hero)', 10],
    ['rec_tesis_buscador_', 'busqueda', 'Barra de Búsqueda', 20, { placeholder: 'buscador' }],
    ['rec_tesis_buscar_', 'buscar', 'Bloque «¿Buscas más tesis?»', 30],
  ]),
  '/recursos/documentos': prefixLayout([
    ['rec_docs_hero_', 'hero', 'Portada (Hero)', 10],
    ['rec_docs_buscador_', 'archivero', 'Archivero · Barra de Búsqueda', 20, { placeholder: 'buscador' }],
    ['rec_docs_sello_', 'sello', 'Sello de Validez Institucional', 30],
    ['rec_docs_dudas_', 'dudas', 'Panel «¿Dudas sobre Trámites?»', 40],
    ['rec_docs_kardex_', 'kardex', 'Panel · Datos de Contacto de Kárdex', 41],
  ]),
  '/pregrado/perfil-profesional': (key) => {
    if (key.startsWith('perfil_hero_')) return { key: 'hero', label: 'Portada (Hero)', order: 10, sub: key.slice(12) }
    const card = key.match(/^perfil_competencias_tarjeta_(\d+)_(.+)$/)
    if (card) {
      return { key: `tarjeta_${card[1]}`, label: `Competencias · Tarjeta ${Number(card[1])}`, order: 20 + Number(card[1]), sub: card[2] }
    }
    if (key.startsWith('perfil_competencias_')) return { key: 'competencias', label: 'Competencias del Egresado', order: 20, sub: key.slice(20) }
    if (key.startsWith('perfil_salidas_')) return { key: 'salidas', label: 'Salidas Profesionales', order: 40, sub: key.slice(15) }
    const sector = key.match(/^perfil_campo_sector_(\d+)_(.+)$/)
    if (sector) {
      return { key: `sector_${sector[1]}`, label: `Campo Ocupacional · Pestaña ${Number(sector[1])}`, order: 50 + Number(sector[1]), sub: sector[2] }
    }
    if (key.startsWith('perfil_campo_')) return { key: 'campo', label: 'Campo Ocupacional', order: 50, sub: key.slice(13) }
    return null
  },
  '/pregrado/malla-curricular': (key) => {
    if (key.startsWith('malla_hero_')) return { key: 'hero', label: 'Portada (Hero)', order: 10, sub: key.slice(11) }
    if (key === 'malla_ciclos_boton_texto') return { key: 'descarga', label: 'Botón de Descarga de la Malla', order: 20, sub: 'boton' }
    if (key === 'malla_ciclos_imagen_url') return { key: 'descarga', label: 'Botón de Descarga de la Malla', order: 20, sub: 'imagen' }
    const etapa = key.match(/^malla_ciclos_(\d+)_(nombre|descripcion)$/)
    if (etapa) {
      return { key: `etapa_${etapa[1]}`, label: `Etapa ${etapa[1]} · Ciclo Formativo`, order: 30 + Number(etapa[1]), sub: etapa[2] }
    }
    const head = key.match(/^malla_ciclos_(etiqueta|ruta_titulo|ruta_descripcion)$/)
    if (head) return { key: 'ciclos', label: 'Encabezado de Ciclos Formativos', order: 30, sub: head[1].replace('ruta_', '') }
    if (key.startsWith('malla_optativas_')) return { key: 'optativas', label: 'Etapa 04 · Materias Optativas', order: 40, sub: key.slice(16) }
    const area = key.match(/^malla_area(\d+)_(.+)$/)
    if (area) return { key: `area_${area[1]}`, label: `Etapa 04 · Área de Optativas ${Number(area[1])}`, order: 40 + Number(area[1]), sub: area[2] }
    return null
  },
  '/pregrado/admisiones': tokenLayout('admisiones_', {
    hero: [10, 'Portada (Hero)'],
    regulares: [20, 'Modalidades Regulares (encabezado)'],
    psa: [21, 'Vía Regular · PSA'],
    preu: [22, 'Vía Regular · Pre-U'],
    especial: [30, 'Modalidades Especiales (encabezado)'],
    paralelas: [31, 'Especial · Carreras Paralelas'],
    profesionales: [32, 'Especial · Admisión de Profesionales'],
    cambio: [33, 'Especial · Cambio de Carrera'],
    traspaso: [34, 'Especial · Traspasos (Sistema y Exterior)'],
    olimpiadas: [35, 'Especial · Olimpiadas Científicas'],
    notas: [36, 'Especial · Mejores Bachilleres (Por Notas)'],
    deportistas: [37, 'Especial · Deportistas Destacados'],
    discapacidad: [38, 'Especial · Personas con Discapacidad'],
  }),
  '/pregrado/convalidaciones': tokenLayout('convalidacion_', {
    hero: [10, 'Portada (Hero)'],
    tabla: [20, 'Tabla de Convalidaciones'],
    procedimiento: [30, 'Proceso de Homologación'],
    requisito: [31, 'Requisitos del Trámite Manual'],
  }),
  '/pregrado/modalidades-graduacion': tokenLayout('graduacion_', {
    hero: [10, 'Portada (Hero)'],
    vias: [20, 'Vías de Titulación (encabezado)'],
    tesis: [31, 'Tarjeta · Tesis de Grado'],
    dirigido: [32, 'Tarjeta · Trabajo Dirigido'],
    proyecto: [33, 'Tarjeta · Proyecto de Grado'],
    excelencia: [34, 'Tarjeta · Graduación por Excelencia'],
  }),
}

function buildSectionGroups(pageSections) {
  if (!pageSections || pageSections.length === 0) return []

  const pageLayout = PAGE_LAYOUTS[normalizePageSlug(pageSections[0].paginaSlug)]

  const keys = pageSections.map((s) => s.claveCampo)
  const p2Counts = {}
  const p1Counts = {}

  keys.forEach((key) => {
    const parts = key.split('_')
    if (parts.length >= 2) {
      const p2 = parts[0] + '_' + parts[1]
      p2Counts[p2] = (p2Counts[p2] || 0) + 1
    }
    if (parts.length >= 1) {
      const p1 = parts[0]
      p1Counts[p1] = (p1Counts[p1] || 0) + 1
    }
  })

  let commonPrefix = ''
  const sorted2 = Object.entries(p2Counts).sort((a, b) => b[1] - a[1])
  if (sorted2.length > 0 && sorted2[0][1] / keys.length >= 0.6) {
    commonPrefix = sorted2[0][0] + '_'
  } else {
    const sorted1 = Object.entries(p1Counts).sort((a, b) => b[1] - a[1])
    if (sorted1.length > 0 && sorted1[0][1] / keys.length >= 0.6) {
      commonPrefix = sorted1[0][0] + '_'
    }
  }

  const groupsMap = new Map()

  pageSections.forEach((section) => {
    let keyAfterPrefix = section.claveCampo
    if (commonPrefix && keyAfterPrefix.startsWith(commonPrefix)) {
      keyAfterPrefix = keyAfterPrefix.slice(commonPrefix.length)
    }

    const parts = keyAfterPrefix.split('_')
    let rawSegment = (parts[0] || 'general').toLowerCase()
    let rawGroup = normalizeRawGroup(rawSegment)
    let subKey = parts.length > 1 ? parts.slice(1).join('_') : parts[0]
    let groupLabel = formatGroupLabel(rawGroup)

    // Agrupar cada slide de Inicio por separado (Slide 1, Slide 2, Slide 3)
    const slideMatch = section.claveCampo.match(/^inicio_slide_(\d+)_(.+)$/)
    if (slideMatch) {
      const slideNum = Number(slideMatch[1])
      rawGroup = `slide_${slideMatch[1]}`
      groupLabel = `Banner · Slide ${slideNum}`
      subKey = slideMatch[2]
    } else if (section.claveCampo.startsWith('inicio_acceso_')) {
      rawGroup = 'accesos'
      groupLabel = 'Accesos Rápidos'
      subKey = section.claveCampo.replace(/^inicio_acceso_/, '')
    } else if (
      section.claveCampo.startsWith('inicio_noticias_') ||
      section.claveCampo === 'inicio_hero_noticias_boton'
    ) {
      rawGroup = 'noticias_ui'
      groupLabel = 'Sección Noticias'
      subKey = section.claveCampo.replace(/^inicio_/, '')
    }

    const custom = pageLayout ? pageLayout(section.claveCampo) : null
    if (custom) {
      rawGroup = custom.key
      groupLabel = custom.label
      subKey = custom.sub
    }

    const enhancedSection = {
      ...section,
      groupKey: rawGroup,
      subKey,
    }

    if (!groupsMap.has(rawGroup)) {
      groupsMap.set(rawGroup, {
        key: rawGroup,
        label: groupLabel,
        order: custom ? custom.order : 999,
        sections: [],
      })
    }

    groupsMap.get(rawGroup).sections.push(enhancedSection)
  })

  // Colocar imágenes y carruseles primero dentro de cada grupo para encontrarlos de inmediato
  const groups = Array.from(groupsMap.values()).map((group) => ({
    ...group,
    sections: [...group.sections].sort(
      (a, b) =>
        Number(isMediaSection(b)) - Number(isMediaSection(a)) ||
        (pageLayout ? subRank(a.subKey) - subRank(b.subKey) : 0),
    ),
  }))

  return pageLayout ? groups.sort((a, b) => a.order - b.order) : groups
}

export default function TextEditorPage() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const navRef = useRef(null)
  const [sections, setSections] = useState([])
  const [savedValues, setSavedValues] = useState({})
  const [activePageSlug, setActivePageSlug] = useState('/')
  const [activeAdminSection, setActiveAdminSection] = useState('contenido')
  const [showTutorial, setShowTutorial] = useState(false)
  const [openNavGroup, setOpenNavGroup] = useState(null)
  const [activeKey, setActiveKey] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savingAll, setSavingAll] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [copiedUrl, setCopiedUrl] = useState(false)
  const [previewError, setPreviewError] = useState(false)
  const [showAdvancedImageUrl, setShowAdvancedImageUrl] = useState(false)
  const [message, setMessage] = useState(null)
  const [error, setError] = useState('')
  const [toast, setToast] = useState(null)

  // UI state for group organization, search, type filter, and collapsible accordions
  const [openSectionGroups, setOpenSectionGroups] = useState({})
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const showToast = (type, text) => {
    setToast({ type, text })
  }

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  // Cerrar menú desplegable superior al hacer clic fuera
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenNavGroup(null)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  useEffect(() => {
    let isMounted = true

    seccionPaginaService
      .findAll()
      .then((data) => {
        if (!isMounted) return
        setSections(data)
        const initialSaved = {}
        data.forEach((s) => {
          initialSaved[s.claveCampo] = s.valor ?? ''
        })
        setSavedValues(initialSaved)
        const initialPageSlug = findInitialPage(data)
        setActivePageSlug(initialPageSlug)
        const initialPageSections = data.filter(
          (section) => normalizePageSlug(section.paginaSlug) === initialPageSlug && isVisibleSection(section),
        )
        const initialGroups = buildSectionGroups(initialPageSections)
        setActiveKey(initialGroups[0]?.sections[0]?.claveCampo ?? initialPageSections[0]?.claveCampo ?? '')
      })
      .catch((requestError) => {
        if (isMounted) setError(requestError.message)
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const pageSections = sections.filter(
    (section) => normalizePageSlug(section.paginaSlug) === activePageSlug && isVisibleSection(section),
  )
  const activeSection = pageSections.find((section) => section.claveCampo === activeKey)

  const mediaCount = useMemo(
    () => pageSections.filter((s) => isMediaSection(s)).length,
    [pageSections],
  )
  const textCount = pageSections.length - mediaCount

  const sectionGroups = useMemo(() => {
    return buildSectionGroups(pageSections)
  }, [pageSections])

  const filteredGroups = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()

    return sectionGroups
      .map((group) => {
        const matchingSections = group.sections.filter((s) => {
          if (typeFilter === 'media' && !isMediaSection(s)) return false
          if (typeFilter === 'texto' && isMediaSection(s)) return false
          if (!term) return true
          return (
            s.claveCampo.toLowerCase().includes(term) ||
            s.subKey.toLowerCase().includes(term) ||
            formatFieldLabel(s.subKey, s.tipo).toLowerCase().includes(term) ||
            (s.valor && s.valor.toLowerCase().includes(term))
          )
        })
        return {
          ...group,
          sections: matchingSections,
        }
      })
      .filter((group) => group.sections.length > 0)
  }, [sectionGroups, searchTerm, typeFilter])

  const activeGroup = sectionGroups.find((g) =>
    g.sections.some((s) => s.claveCampo === activeKey),
  )
  const activeGroupSections = activeGroup ? activeGroup.sections : []
  const activeIndexInGroup = activeGroupSections.findIndex(
    (s) => s.claveCampo === activeKey,
  )

  const [pageMode, setPageMode] = useState('textos')

  const hasCrudForPage = (slug) =>
    [
      '/institucional/convenios',
      '/institucional/autoridades',
      '/institucional/docentes',
      '/pregrado/malla-curricular',
      '/estudiantes/centro-estudiantes',
      '/estudiantes/convocatorias-auxiliaturas',
      '/estudiantes/auxiliaturas',
      '/estudiantes/pasantias-bolsa-trabajo',
      '/estudiantes/pasantias',
      '/estudiantes/sociedad-cientifica',
      '/estudiantes/sociedades-cientificas',
      '/recursos/biblioteca',
      '/recursos/banco-datos',
      '/recursos/revistas',
      '/recursos/tesis',
      '/recursos/documentos',
      '/',
    ].includes(slug)

  const changePage = (pageSlug) => {
    setActiveAdminSection('contenido')
    setActivePageSlug(pageSlug)
    setSearchTerm('')
    setTypeFilter('all')
    const targetSections = sections.filter(
      (section) => normalizePageSlug(section.paginaSlug) === pageSlug && isVisibleSection(section),
    )
    const targetGroups = buildSectionGroups(targetSections)
    setActiveKey(targetGroups[0]?.sections[0]?.claveCampo ?? targetSections[0]?.claveCampo ?? '')
    setMessage(null)
    setPageMode('textos')
  }

  const toggleGroup = (groupKey, currentlyOpen) => {
    setOpenSectionGroups((prev) => ({
      ...prev,
      [groupKey]: !currentlyOpen,
    }))
  }

  const expandAllGroups = () => {
    const allOpen = {}
    sectionGroups.forEach((g) => {
      allOpen[g.key] = true
    })
    setOpenSectionGroups(allOpen)
  }

  const collapseAllGroups = () => {
    setOpenSectionGroups({})
  }

  const dirtyKeys = useMemo(() => {
    const set = new Set()
    sections.forEach((s) => {
      if ((s.valor ?? '') !== (savedValues[s.claveCampo] ?? '')) {
        set.add(s.claveCampo)
      }
    })
    return set
  }, [sections, savedValues])

  const isActiveDirty = activeSection ? dirtyKeys.has(activeSection.claveCampo) : false
  const activeEnhancedSection = activeGroupSections.find((s) => s.claveCampo === activeKey)
  const activeFriendlyLabel = activeEnhancedSection
    ? formatFieldLabel(activeEnhancedSection.subKey, activeEnhancedSection.tipo)
    : activeSection
    ? formatFieldLabel(activeSection.claveCampo, activeSection.tipo)
    : ''

  // Proteger contra cierre accidental de pestaña con cambios sin guardar
  useEffect(() => {
    if (dirtyKeys.size === 0) return undefined
    const handleBeforeUnload = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [dirtyKeys.size])

  const selectSection = (key) => {
    setActiveKey(key)
    setPageMode('textos')
    setMessage(null)
    setError('')
    setPreviewError(false)
    setShowAdvancedImageUrl(false)
  }

  const openQuickAccess = (item) => {
    setActiveAdminSection('contenido')
    setActivePageSlug(item.slug)
    setSearchTerm('')
    setTypeFilter('all')
    setOpenNavGroup(null)
    const targetSections = sections.filter(
      (section) => normalizePageSlug(section.paginaSlug) === item.slug && isVisibleSection(section),
    )
    const targetGroups = buildSectionGroups(targetSections)
    setActiveKey(targetGroups[0]?.sections[0]?.claveCampo ?? targetSections[0]?.claveCampo ?? '')
    setMessage(null)
    setError('')
    setPageMode(item.mode)
  }

  const updateActiveSection = (field, value) => {
    setSections((currentSections) =>
      currentSections.map((section) =>
        section.claveCampo === activeKey ? { ...section, [field]: value } : section,
      ),
    )
    setMessage(null)
    if (field === 'valor') {
      setPreviewError(false)
    }
  }

  const discardActiveChanges = () => {
    if (!activeSection) return
    const original = savedValues[activeSection.claveCampo] ?? ''
    updateActiveSection('valor', original)
    setMessage('Cambios descartados')
    showToast('info', 'Se restauró el último valor guardado')
  }

  const saveSection = async () => {
    if (!activeSection || !activeSection.claveCampo.trim()) return

    setSaving(true)
    setError('')
    setMessage(null)

    try {
      await seccionPaginaService.save(activeSection)
      setSavedValues((prev) => ({
        ...prev,
        [activeSection.claveCampo]: activeSection.valor ?? '',
      }))
      setMessage('Cambios guardados con éxito')
      showToast('success', 'Cambios guardados y publicados en el portal')
    } catch (requestError) {
      setError(requestError.message)
      showToast('error', requestError.message || 'No se pudo guardar')
    } finally {
      setSaving(false)
    }
  }

  const saveAllDirty = async () => {
    const dirtySections = sections.filter((s) => dirtyKeys.has(s.claveCampo))
    if (dirtySections.length === 0) return

    setSavingAll(true)
    setError('')
    setMessage(null)

    try {
      await Promise.all(dirtySections.map((s) => seccionPaginaService.save(s)))
      setSavedValues((prev) => {
        const next = { ...prev }
        dirtySections.forEach((s) => {
          next[s.claveCampo] = s.valor ?? ''
        })
        return next
      })
      const msg = `${dirtySections.length} ${dirtySections.length === 1 ? 'sección guardada' : 'secciones guardadas'} con éxito`
      setMessage(msg)
      showToast('success', msg)
    } catch (requestError) {
      setError(requestError.message)
      showToast('error', requestError.message || 'Error al guardar cambios pendientes')
    } finally {
      setSavingAll(false)
    }
  }

  // Atajo de teclado Ctrl+S / Cmd+S para guardar la sección actual
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        if (pageMode === 'textos' && activeSection && !saving) {
          event.preventDefault()
          saveSection()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  })

  const handleUploadFile = async (file) => {
    if (!file) return

    const allowDocument = isFileSection(activeSection)
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '')
    const isImage = file.type.startsWith('image/') && file.type !== 'image/svg+xml'

    if (allowDocument) {
      if (!isImage && !isPdf) {
        setError('Selecciona una imagen (JPG, PNG, WEBP, GIF) o un documento PDF.')
        return
      }
      if (isPdf && file.size > 25 * 1024 * 1024) {
        setError('El documento PDF no debe superar los 25 MB.')
        return
      }
      if (isImage && file.size > 10 * 1024 * 1024) {
        setError('El tamaño de la imagen no debe superar los 10 MB.')
        return
      }
    } else {
      if (!isImage) {
        setError('Por favor selecciona una imagen válida (JPG, PNG, WEBP o GIF).')
        return
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('El tamaño de la imagen no debe superar los 10 MB.')
        return
      }
    }

    setUploading(true)
    setError('')
    setMessage(null)

    try {
      const result = allowDocument
        ? await uploadService.uploadFile(file)
        : await uploadService.uploadImage(file)
      updateActiveSection('valor', result.url)
      setMessage(
        allowDocument
          ? 'Archivo cargado. Haz clic en "Guardar cambios" para publicarlo.'
          : 'Imagen cargada. Haz clic en "Guardar cambios" para publicarla.',
      )
      showToast('info', 'Archivo subido. Recuerda presionar "Guardar cambios".')
    } catch (uploadError) {
      setError(uploadError.message || 'Error al subir el archivo al servidor.')
      showToast('error', uploadError.message || 'Error al subir el archivo')
    } finally {
      setUploading(false)
    }
  }

  const handleImageFileChange = (event) => {
    const [file] = event.target.files
    if (file) handleUploadFile(file)
    event.target.value = ''
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    const [file] = e.dataTransfer.files
    if (file) handleUploadFile(file)
  }

  const copyImageUrl = () => {
    if (!activeSection?.valor) return
    navigator.clipboard.writeText(activeSection.valor)
    setCopiedUrl(true)
    setTimeout(() => setCopiedUrl(false), 2000)
  }

  const signOut = () => {
    authStateService.signOut()
    navigate('/admin/login')
  }

  const activePageTitle =
    pageTabs.find((tab) => tab.slug === activePageSlug)?.label ?? activePageSlug

  if (loading) {
    return <main className="min-h-screen p-8 text-umsa-text-suave">Cargando editor...</main>
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-800 sm:p-8">
      {showTutorial && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setShowTutorial(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Tutorial del panel de edición"
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <h2 className="text-base font-bold text-umsa-blue">Tutorial del panel de edición</h2>
              <button
                type="button"
                onClick={() => setShowTutorial(false)}
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                aria-label="Cerrar tutorial"
              >
                <IconClose className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${TUTORIAL_VIDEO_ID}?rel=0`}
                title="Tutorial del panel de edición"
                allow="accelerometer; encrypted-media; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-umsa-orange">
              Administración de contenido
            </p>
            <h1 className="text-2xl font-bold text-umsa-blue sm:text-3xl">Panel de edición</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {dirtyKeys.size > 0 && (
              <button
                type="button"
                onClick={saveAllDirty}
                disabled={savingAll}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-amber-600 disabled:opacity-50"
              >
                <IconSave className="h-4 w-4" />
                <span>
                  {savingAll
                    ? 'Guardando todo...'
                    : `Guardar pendientes (${dirtyKeys.size})`}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowTutorial(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-umsa-orange transition hover:border-umsa-orange hover:bg-orange-100 shadow-2xs"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              <span>Ver tutorial</span>
            </button>
            {activeAdminSection !== 'usuarios' && (
              <a
                href={activePageSlug}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-umsa-blue transition hover:border-umsa-blue hover:bg-sky-100 shadow-2xs"
              >
                <IconExternalLink className="h-4 w-4" />
                <span>Ver página en vivo</span>
              </a>
            )}
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-umsa-blue hover:text-umsa-blue shadow-2xs"
            >
              <IconLogOut className="h-4 w-4 text-slate-500" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>

        {/* Accesos rápidos para tareas frecuentes */}
        <div className="mb-5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <div className="mb-2.5 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Accesos rápidos · ¿Qué deseas actualizar hoy?
            </p>
            <span className="hidden text-xs text-slate-400 sm:inline">
              Usa <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">Ctrl + S</kbd> para guardar rápido
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {QUICK_ACCESS_ITEMS.map((item) => {
              const isCurrent =
                activeAdminSection === 'contenido' &&
                activePageSlug === item.slug &&
                pageMode === item.mode
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openQuickAccess(item)}
                  className={`flex flex-col rounded-lg border px-3 py-2 text-left transition ${
                    isCurrent
                      ? 'border-umsa-blue bg-sky-50 text-umsa-blue shadow-2xs'
                      : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-sky-300 hover:bg-white'
                  }`}
                >
                  <span className="text-xs font-bold">{item.label}</span>
                  <span className="mt-0.5 truncate text-[11px] text-slate-500">{item.description}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Page navigation tabs */}
        <div ref={navRef} className="relative z-10 mb-4 flex flex-wrap gap-1 border-b border-slate-200 pb-1">
          {pageGroups.map((group, groupIndex) => {
            const groupHasActivePage =
              activeAdminSection === 'contenido' &&
              group.items.some((item) => item.slug === activePageSlug)
            const groupSectionCount = group.items.reduce(
              (total, item) =>
                total + sections.filter((section) => normalizePageSlug(section.paginaSlug) === item.slug).length,
              0,
            )

            if (group.items.length === 1) {
              const [tab] = group.items

              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => changePage(tab.slug)}
                  className={`rounded-t-lg px-4 py-3 text-sm font-semibold transition ${
                    activeAdminSection === 'contenido' && activePageSlug === tab.slug
                      ? 'bg-umsa-blue text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-200 hover:text-umsa-blue'
                  }`}
                >
                  {group.label}
                </button>
              )
            }

            return (
              <div key={group.label} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenNavGroup(openNavGroup === groupIndex ? null : groupIndex)}
                  className={`rounded-t-lg px-4 py-3 text-sm font-semibold transition ${
                    groupHasActivePage
                      ? 'bg-umsa-blue text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-200 hover:text-umsa-blue'
                  }`}
                >
                  {group.label}
                  <IconChevronDown
                    className={`ml-2 inline-block h-3.5 w-3.5 transition-transform duration-200 ${
                      openNavGroup === groupIndex ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openNavGroup === groupIndex && (
                  <div className="absolute left-0 top-full z-20 min-w-[min(18rem,calc(100vw-2rem))] sm:min-w-72 rounded-b-xl rounded-tr-xl border border-slate-200 bg-white p-2 shadow-xl">
                    {group.items.map((tab) => {
                      const sectionCount = sections.filter(
                        (section) => normalizePageSlug(section.paginaSlug) === tab.slug,
                      ).length

                      return (
                        <button
                          key={tab.slug}
                          type="button"
                          onClick={() => {
                            changePage(tab.slug)
                            setOpenNavGroup(null)
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                            activePageSlug === tab.slug
                              ? 'bg-sky-50 font-semibold text-umsa-blue'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-umsa-blue'
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span className="ml-4 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 font-medium">
                            {sectionCount}
                          </span>
                        </button>
                      )
                    })}
                    {groupSectionCount === 0 && (
                      <p className="px-3 py-2 text-xs text-slate-400">Sin contenido registrado</p>
                    )}
                  </div>
                )}
              </div>
            )
          })}
          <button
            type="button"
            onClick={() => {
              setActiveAdminSection('usuarios')
              setOpenNavGroup(null)
            }}
            className={`ml-auto inline-flex items-center gap-2 rounded-t-lg px-4 py-3 text-sm font-semibold transition ${
              activeAdminSection === 'usuarios'
                ? 'bg-umsa-blue text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-200 hover:text-umsa-blue'
            }`}
          >
            <IconUsers className="h-4 w-4" />
            <span>Usuarios</span>
          </button>
        </div>

        {/* Main Editor Container */}
        {activeAdminSection === 'usuarios' ? (
          <div className="min-h-[660px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
            <UserCrud />
          </div>
        ) : (
        <div className="grid min-h-[660px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl lg:grid-cols-[340px_1fr]">
          {/* Sidebar with Grouped Sections */}
          <aside className="flex flex-col border-b border-slate-200 bg-slate-50 lg:border-b-0 lg:border-r">
            {/* Sidebar header */}
            <div className="border-b border-slate-200 bg-white/70 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Secciones de página
                </h2>
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-700">
                  {pageSections.length} {pageSections.length === 1 ? 'campo' : 'campos'}
                </span>
              </div>
              <p className="mt-1 truncate text-sm font-bold text-umsa-blue">
                {activePageTitle}
              </p>

              {/* Search bar */}
              <div className="relative mt-3">
                <input
                  type="text"
                  placeholder="Buscar clave, título o contenido..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-7 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:border-umsa-blue focus:ring-2 focus:ring-sky-100"
                />
                <span className="pointer-events-none absolute left-2.5 top-2.5 text-slate-400">
                  <IconSearch className="h-3.5 w-3.5" />
                </span>
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="absolute right-2 top-2 text-slate-400 hover:text-slate-700 transition"
                    title="Limpiar búsqueda"
                  >
                    <IconClose className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Filtro rápido por tipo (Todos / Imágenes / Textos) */}
              <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-lg bg-slate-200/70 p-1 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setTypeFilter('all')}
                  className={`rounded-md py-1 transition ${
                    typeFilter === 'all'
                      ? 'bg-white text-umsa-blue shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Todos ({pageSections.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTypeFilter('media')}
                  className={`rounded-md py-1 transition ${
                    typeFilter === 'media'
                      ? 'bg-white text-amber-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Imágenes ({mediaCount})
                </button>
                <button
                  type="button"
                  onClick={() => setTypeFilter('texto')}
                  className={`rounded-md py-1 transition ${
                    typeFilter === 'texto'
                      ? 'bg-white text-umsa-blue shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Textos ({textCount})
                </button>
              </div>

              {/* Expand / Collapse all controls */}
              {sectionGroups.length > 1 && (
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                  <span>
                    {filteredGroups.length} grupo{filteredGroups.length !== 1 ? 's' : ''}
                  </span>
                  <div className="flex gap-2 font-medium">
                    <button
                      type="button"
                      onClick={expandAllGroups}
                      className="text-umsa-blue hover:underline"
                    >
                      Expandir todos
                    </button>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={collapseAllGroups}
                      className="text-slate-500 hover:text-slate-800 hover:underline"
                    >
                      Colapsar todos
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Accordion List */}
            <div className="max-h-72 lg:max-h-[calc(100vh-270px)] flex-1 space-y-2.5 overflow-y-auto p-3">
              {filteredGroups.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-400">
                  {searchTerm ? (
                    <>
                      No se encontraron secciones que coincidan con &quot;{searchTerm}&quot;.
                      <button
                        type="button"
                        onClick={() => setSearchTerm('')}
                        className="mt-2 block w-full text-center font-semibold text-umsa-blue hover:underline"
                      >
                        Limpiar búsqueda
                      </button>
                    </>
                  ) : (
                    'No hay secciones disponibles para esta vista.'
                  )}
                </div>
              ) : (
                filteredGroups.map((group) => {
                  const hasActiveSection = group.sections.some(
                    (section) => section.claveCampo === activeKey,
                  )
                  const isOpen = searchTerm || typeFilter === 'media'
                    ? true
                    : openSectionGroups[group.key] !== undefined
                    ? openSectionGroups[group.key]
                    : hasActiveSection

                  return (
                    <div
                      key={group.key}
                      className={`overflow-hidden rounded-xl border transition-all ${
                        hasActiveSection
                          ? 'border-sky-300 bg-white shadow-xs'
                          : 'border-slate-200 bg-white/90'
                      }`}
                    >
                      {/* Group Header Button */}
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.key, isOpen)}
                        className="flex w-full items-center justify-between px-3 py-2.5 text-left text-xs font-bold transition hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-2">
                          <IconChevronDown
                            className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                              isOpen ? 'rotate-0' : '-rotate-90'
                            }`}
                          />
                          <span
                            className={
                              hasActiveSection ? 'font-bold text-umsa-blue' : 'text-slate-700'
                            }
                          >
                            {group.label}
                          </span>
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            hasActiveSection
                              ? 'bg-sky-100 text-umsa-blue'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {group.sections.length}
                        </span>
                      </button>

                      {/* Group Items */}
                      {isOpen && (
                        <div className="space-y-1 border-t border-slate-100 bg-slate-50/60 p-1.5">
                          {group.sections.map((section) => {
                            const isSelected = section.claveCampo === activeKey
                            const isCarousel = isCarouselSection(section)
                            const isFile = isFileSection(section)
                            const isImage = section.tipo === 'imagen'
                            const isMedia = isImage || isFile || isCarousel
                            const isDirty = dirtyKeys.has(section.claveCampo)
                            const friendlyLabel = formatFieldLabel(section.subKey, section.tipo)

                            return (
                              <button
                                key={section.claveCampo}
                                type="button"
                                onClick={() => selectSection(section.claveCampo)}
                                className={`w-full rounded-lg px-2.5 py-2 text-left transition ${
                                  isSelected
                                    ? 'bg-umsa-blue text-white shadow-sm'
                                    : isDirty
                                    ? 'border border-amber-300 bg-amber-50/70 text-slate-800 hover:bg-amber-50'
                                    : 'border border-slate-100 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50/60'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1.5">
                                  <span className="flex items-center gap-1.5 truncate text-xs font-semibold">
                                    {isDirty && (
                                      <span
                                        className={`h-2 w-2 shrink-0 rounded-full ${
                                          isSelected ? 'bg-amber-300' : 'bg-amber-500'
                                        }`}
                                        title="Tiene cambios sin guardar"
                                      />
                                    )}
                                    <span className="truncate">{friendlyLabel}</span>
                                  </span>
                                  <span
                                    className={`shrink-0 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                                      isSelected
                                        ? 'bg-white/20 text-white'
                                        : isMedia
                                        ? 'bg-amber-100 text-amber-800'
                                        : 'bg-slate-100 text-slate-600'
                                    }`}
                                  >
                                    {isCarousel ? (
                                      <>
                                        <IconImage className="h-3 w-3" />
                                        <span>Carrusel</span>
                                      </>
                                    ) : isFile ? (
                                      <>
                                        <IconFileText className="h-3 w-3" />
                                        <span>PDF / Img</span>
                                      </>
                                    ) : isImage ? (
                                      <>
                                        <IconImage className="h-3 w-3" />
                                        <span>Imagen</span>
                                      </>
                                    ) : (
                                      <>
                                        <IconFileText className="h-3 w-3" />
                                        <span>Texto</span>
                                      </>
                                    )}
                                  </span>
                                </div>
                                {section.valor && (
                                  <div
                                    className={`mt-1 line-clamp-1 text-[11px] ${
                                      isSelected ? 'text-sky-100/90' : 'text-slate-500'
                                    }`}
                                  >
                                    {isCarousel
                                      ? 'Galería de imágenes'
                                      : isFile
                                      ? isPdfValue(section.valor)
                                        ? 'Documento PDF cargado'
                                        : 'Imagen cargada'
                                      : isImage
                                      ? 'Imagen configurada'
                                      : section.valor}
                                  </div>
                                )}
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </aside>

          {/* Right Editor Area */}
          <section className="flex min-w-0 flex-col p-5 sm:p-8">
            {hasCrudForPage(activePageSlug) && (
              <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
                <button
                  type="button"
                  onClick={() => setPageMode('textos')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                    pageMode === 'textos'
                      ? 'bg-umsa-blue text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <IconFileText className="h-3.5 w-3.5" />
                  <span>Contenido de Página</span>
                </button>
                {!['/estudiantes/sociedad-cientifica', '/estudiantes/sociedades-cientificas'].includes(activePageSlug) && (
                <button
                  type="button"
                  onClick={() => setPageMode('crud')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                    pageMode === 'crud'
                      ? 'bg-umsa-blue text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {activePageSlug === '/institucional/convenios' ? (
                    <>
                      <IconHandshake className="h-3.5 w-3.5" />
                      <span>Convenios Interinstitucionales</span>
                    </>
                  ) : activePageSlug === '/institucional/autoridades' ? (
                    <>
                      <IconGraduationCap className="h-3.5 w-3.5" />
                      <span>Representación Estudiantil (HCC)</span>
                    </>
                  ) : activePageSlug === '/institucional/docentes' ? (
                    <>
                      <IconUsers className="h-3.5 w-3.5" />
                      <span>Plantel Docente y Administrativo</span>
                    </>
                  ) : activePageSlug === '/pregrado/malla-curricular' ? (
                    <>
                      <IconBookOpen className="h-3.5 w-3.5" />
                      <span>Gestión de Materias y Planes</span>
                    </>
                  ) : activePageSlug === '/pregrado/convalidaciones' ? (
                    <>
                      <IconLayers className="h-3.5 w-3.5" />
                      <span>Gestión de Convalidaciones</span>
                    </>
                  ) : activePageSlug === '/estudiantes/centro-estudiantes' ? (
                    <>
                      <IconUsers className="h-3.5 w-3.5" />
                      <span>Directiva Estudiantil</span>
                    </>
                  ) : ['/estudiantes/convocatorias-auxiliaturas', '/estudiantes/auxiliaturas'].includes(activePageSlug) ? (
                    <>
                      <IconCalendar className="h-3.5 w-3.5" />
                      <span>Convocatorias de Auxiliatura</span>
                    </>
                  ) : ['/estudiantes/pasantias-bolsa-trabajo', '/estudiantes/pasantias'].includes(activePageSlug) ? (
                    <>
                      <IconHandshake className="h-3.5 w-3.5" />
                      <span>Pasantías y Empleo</span>
                    </>
                  ) : ['/estudiantes/sociedad-cientifica', '/estudiantes/sociedades-cientificas'].includes(activePageSlug) ? (
                    <>
                      <IconBookOpen className="h-3.5 w-3.5" />
                      <span>Publicaciones Estudiantiles</span>
                    </>
                  ) : activePageSlug === '/recursos/biblioteca' ? (
                    <>
                      <IconBookOpen className="h-3.5 w-3.5" />
                      <span>Catálogo de Libros</span>
                    </>
                  ) : activePageSlug === '/recursos/revistas' ? (
                    <>
                      <IconFileText className="h-3.5 w-3.5" />
                      <span>Revistas Académicas</span>
                    </>
                  ) : activePageSlug === '/recursos/documentos' ? (
                    <>
                      <IconFileText className="h-3.5 w-3.5" />
                      <span>Documentos Digitales</span>
                    </>
                  ) : activePageSlug === '/recursos/tesis' ? (
                    <>
                      <IconGraduationCap className="h-3.5 w-3.5" />
                      <span>Tesis de Grado</span>
                    </>
                  ) : activePageSlug === '/recursos/banco-datos' ? (
                    <>
                      <IconLayers className="h-3.5 w-3.5" />
                      <span>Bancos de Datos</span>
                    </>
                    ) : activePageSlug === '/' ? (
                    <>
                      <IconFileText className="h-3.5 w-3.5" />
                      <span>Noticias</span>
                    </>
                  ) : (
                    <>
                      <IconBookOpen className="h-3.5 w-3.5" />
                      <span>Gestión de Datos</span>
                    </>
                  )}
                </button>
                )}

                {activePageSlug === '/recursos/biblioteca' && (
                  <button
                    type="button"
                    onClick={() => setPageMode('autores')}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                      pageMode === 'autores'
                        ? 'bg-umsa-blue text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <IconUsers className="h-3.5 w-3.5" />
                    <span>Autores</span>
                  </button>
                )}

                {activePageSlug === '/recursos/banco-datos' && (
                  <button
                    type="button"
                    onClick={() => setPageMode('archivos')}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                      pageMode === 'archivos'
                        ? 'bg-umsa-blue text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <IconFileText className="h-3.5 w-3.5" />
                    <span>Archivos de Datos</span>
                  </button>
                )}

                {['/estudiantes/sociedad-cientifica', '/estudiantes/sociedades-cientificas'].includes(activePageSlug) && (
                  <>
                    <button
                      type="button"
                      onClick={() => setPageMode('matriz')}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                        pageMode === 'matriz'
                          ? 'bg-umsa-blue text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <IconLayers className="h-3.5 w-3.5" />
                      <span>Matriz Científica</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPageMode('miembros_sociedad')}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                        pageMode === 'miembros_sociedad'
                          ? 'bg-umsa-blue text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <IconUsers className="h-3.5 w-3.5" />
                      <span>Miembros</span>
                    </button>
                  </>
                )}
              </div>
            )}

            {(pageMode === 'directivos' || (pageMode === 'crud' && activePageSlug === '/estudiantes/centro-estudiantes')) ? (
              <DirectivoEstudianteCrud />
            ) : (pageMode === 'auxiliaturas' || (pageMode === 'crud' && ['/estudiantes/convocatorias-auxiliaturas', '/estudiantes/auxiliaturas'].includes(activePageSlug))) ? (
              <ConvocatoriaAuxiliaturaCrud />
            ) : (pageMode === 'pasantias' || (pageMode === 'crud' && ['/estudiantes/pasantias-bolsa-trabajo', '/estudiantes/pasantias'].includes(activePageSlug))) ? (
              <PasantiaCrud />
            ) : pageMode === 'publicaciones' ? (
              <PublicacionesEstudiantilesCrud />
            ) : pageMode === 'matriz' ? (
              <MatrizCientificaCrud />
            ) : pageMode === 'miembros_sociedad' ? (
              <MiembroSociedadCrud />
            ) : pageMode === 'crud' && activePageSlug === '/institucional/convenios' ? (
              <>
                <div className="mb-6 border-b border-slate-200 pb-5">
                  <h2 className="text-xl font-bold text-slate-800">Convenios Interinstitucionales</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Administra los convenios y alianzas estratégicas de la carrera.
                  </p>
                </div>
                <ConvenioCrud />
              </>
            ) : pageMode === 'crud' && activePageSlug === '/institucional/autoridades' ? (
              <>
                <div className="mb-6 border-b border-slate-200 pb-5">
                  <h2 className="text-xl font-bold text-slate-800">Autoridades estudiantiles</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Administra los representantes estudiantiles de la carrera.
                  </p>
                </div>
                <EstudianteAutoridadCrud />
              </>
            ) : pageMode === 'crud' && activePageSlug === '/institucional/docentes' ? (
              <>
                <div className="mb-6 border-b border-slate-200 pb-5">
                  <h2 className="text-xl font-bold text-slate-800">
                    Plantel docente y administrativo
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Administra los registros que se muestran en esta sección.
                  </p>
                </div>
                <PlantelCrud />
              </>
            ) : pageMode === 'crud' && activePageSlug === '/pregrado/malla-curricular' ? (
              <MateriaPlanCrud />
            ) : pageMode === 'crud' && activePageSlug === '/' ? (
              <NoticiaCrud />
            ) : pageMode === 'autores' ? (
              <AutorCrud />
            ) : (pageMode === 'libros' || (pageMode === 'crud' && activePageSlug === '/recursos/biblioteca')) ? (
              <LibroCrud />
            ) : (pageMode === 'revistas' || (pageMode === 'crud' && activePageSlug === '/recursos/revistas')) ? (
              <RevistaCrud />
            ) : (pageMode === 'documentos' || (pageMode === 'crud' && activePageSlug === '/recursos/documentos')) ? (
              <DocumentoDigitalCrud />
            ) : (pageMode === 'tesis' || (pageMode === 'crud' && activePageSlug === '/recursos/tesis')) ? (
              <TesisCrud />
            ) : (pageMode === 'banco' || (pageMode === 'crud' && activePageSlug === '/recursos/banco-datos')) ? (
              <BancoDatosCrud />
            ) : pageMode === 'archivos' ? (
              <DatosArchivoCrud />
            ) : activeSection ? (
              <>
                {/* Section context breadcrumb and group navigation */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-500">Página:</span>
                    <span className="rounded bg-slate-100 px-2 py-1 font-bold text-slate-700">
                      {activePageTitle}
                    </span>
                    {activeGroup && (
                      <>
                        <span className="text-slate-300">/</span>
                        <span className="font-semibold text-slate-500">Grupo:</span>
                        <span className="rounded bg-sky-100 px-2 py-1 font-bold text-umsa-blue">
                          {activeGroup.label}
                        </span>
                      </>
                    )}
                  </div>

                  {activeGroupSections.length > 1 && (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-500">
                        {activeIndexInGroup + 1} de {activeGroupSections.length}
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          disabled={activeIndexInGroup <= 0}
                          onClick={() =>
                            selectSection(activeGroupSections[activeIndexInGroup - 1].claveCampo)
                          }
                          className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 shadow-xs transition hover:bg-slate-50 hover:text-umsa-blue disabled:cursor-not-allowed disabled:opacity-30"
                          title="Sección anterior en este grupo"
                        >
                          <IconArrowLeft className="h-3 w-3" />
                          <span>Anterior</span>
                        </button>
                        <button
                          type="button"
                          disabled={activeIndexInGroup >= activeGroupSections.length - 1}
                          onClick={() =>
                            selectSection(activeGroupSections[activeIndexInGroup + 1].claveCampo)
                          }
                          className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 shadow-xs transition hover:bg-slate-50 hover:text-umsa-blue disabled:cursor-not-allowed disabled:opacity-30"
                          title="Siguiente sección en este grupo"
                        >
                          <span>Siguiente</span>
                          <IconArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Section Form Details */}
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-bold text-slate-800">{activeFriendlyLabel}</h2>
                      {isActiveDirty && (
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                          Sin guardar
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      Identificador interno:{' '}
                      <span className="font-mono text-slate-500">{activeSection.claveCampo}</span>
                    </p>
                  </div>
                  <div>
                    <div
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100/90 px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-2xs select-none cursor-default"
                      title="Tipo de contenido"
                    >
                      {isCarouselSection(activeSection) ? (
                        <>
                          <IconImage className="h-4 w-4 text-amber-600" />
                          <span className="text-slate-700">Carrusel de imágenes</span>
                        </>
                      ) : isFileSection(activeSection) ? (
                        <>
                          <IconFileText className="h-4 w-4 text-amber-600" />
                          <span className="text-slate-700">Documento PDF o Imagen</span>
                        </>
                      ) : activeSection.tipo === 'imagen' ? (
                        <>
                          <IconImage className="h-4 w-4 text-amber-600" />
                          <span className="text-slate-700">Imagen</span>
                        </>
                      ) : (
                        <>
                          <IconFileText className="h-4 w-4 text-umsa-blue" />
                          <span className="text-slate-700">Texto</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {isCarouselSection(activeSection) ? (
                  <CarouselEditor
                    value={activeSection.valor}
                    onChange={(nextValue) => updateActiveSection('valor', nextValue)}
                    onNotify={showToast}
                  />
                ) : activeSection.tipo === 'imagen' || isFileSection(activeSection) ? (
                  <div className="flex flex-1 flex-col gap-5">
                    {/* Upload Dropzone */}
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => !uploading && fileInputRef.current?.click()}
                      className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition ${
                        isDragging
                          ? 'border-umsa-blue bg-sky-50/70 scale-[1.01]'
                          : uploading
                          ? 'border-slate-300 bg-slate-50 cursor-wait opacity-80'
                          : 'border-slate-300 bg-slate-50/70 hover:border-umsa-blue hover:bg-sky-50/40'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept={
                          isFileSection(activeSection)
                            ? 'image/jpeg,image/png,image/webp,image/gif,application/pdf'
                            : 'image/jpeg,image/png,image/webp,image/gif'
                        }
                        onChange={handleImageFileChange}
                        disabled={uploading}
                        className="hidden"
                      />

                      {uploading ? (
                        <div className="flex flex-col items-center gap-2 py-3">
                          <div className="h-8 w-8 animate-spin rounded-full border-3 border-umsa-blue border-t-transparent" />
                          <p className="text-sm font-semibold text-umsa-blue">Subiendo archivo al servidor...</p>
                          <p className="text-xs text-slate-400">Espera un momento, se mostrará en la vista previa</p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 py-2">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-umsa-blue">
                            <IconUpload className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-700">
                              <span className="text-umsa-blue underline">
                                {isFileSection(activeSection)
                                  ? 'Haz clic para elegir un PDF o imagen'
                                  : 'Haz clic para elegir una foto'}
                              </span>{' '}
                              o arrástralo aquí
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {isFileSection(activeSection)
                                ? 'Formatos admitidos: PDF (máx. 25 MB) o JPG, PNG, WEBP, GIF (máx. 10 MB)'
                                : 'Formatos admitidos: JPG, PNG, WEBP o GIF (máximo 10 MB)'}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Preview Area */}
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                        <span>Vista previa actual</span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setShowAdvancedImageUrl((prev) => !prev)}
                            className="text-xs font-semibold text-umsa-blue hover:underline"
                          >
                            {showAdvancedImageUrl ? 'Ocultar enlace / ruta' : 'Usar enlace externo o ver ruta'}
                          </button>
                          {activeSection.valor && (
                            <button
                              type="button"
                              onClick={() => updateActiveSection('valor', '')}
                              className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-100"
                            >
                              <IconTrash className="h-3.5 w-3.5" />
                              <span>Quitar imagen</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {showAdvancedImageUrl && (
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                          <div className="mb-1.5 flex items-center justify-between">
                            <label htmlFor="image-value" className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                              Ruta o URL de la imagen (opcional)
                            </label>
                            {activeSection.valor && (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={copyImageUrl}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-umsa-blue hover:underline"
                                >
                                  {copiedUrl ? (
                                    <>
                                      <IconCheck className="h-3.5 w-3.5 text-emerald-600" />
                                      <span className="text-emerald-600">¡Copiado!</span>
                                    </>
                                  ) : (
                                    <>
                                      <IconCopy className="h-3.5 w-3.5" />
                                      <span>Copiar ruta</span>
                                    </>
                                  )}
                                </button>
                                <a
                                  href={uploadService.resolveMediaUrl(activeSection.valor)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-umsa-blue"
                                >
                                  <IconExternalLink className="h-3.5 w-3.5" />
                                  <span>Abrir original</span>
                                </a>
                              </div>
                            )}
                          </div>
                          <input
                            id="image-value"
                            value={activeSection.valor}
                            onChange={(event) => updateActiveSection('valor', event.target.value)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-mono outline-none focus:border-umsa-blue focus:ring-2 focus:ring-sky-100"
                            placeholder="Ej: /uploads/images/... o https://..."
                          />
                        </div>
                      )}

                      <div className="flex min-h-64 flex-1 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-900/5 p-4">
                        {activeSection.valor ? (
                          isPdfValue(activeSection.valor) ? (
                            <div className="flex w-full flex-col items-center gap-3">
                              <iframe
                                key={uploadService.resolveMediaUrl(activeSection.valor)}
                                src={uploadService.resolveMediaUrl(activeSection.valor)}
                                title="Vista previa del documento PDF"
                                className="h-80 w-full rounded-lg border border-slate-200 bg-white"
                              />
                              <a
                                href={uploadService.resolveMediaUrl(activeSection.valor)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-umsa-blue hover:underline"
                              >
                                <IconExternalLink className="h-3.5 w-3.5" />
                                <span>Abrir documento PDF en nueva pestaña</span>
                              </a>
                            </div>
                          ) : (
                            <div className="relative max-h-96 max-w-full flex flex-col items-center justify-center">
                              {previewError ? (
                                <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-center text-xs text-amber-800 max-w-md">
                                  <p className="font-semibold mb-1">No se pudo cargar la vista previa</p>
                                  <p className="mt-1 text-slate-600">
                                    Sube una nueva imagen desde el recuadro superior o verifica el enlace en opciones avanzadas.
                                  </p>
                                </div>
                              ) : (
                                <img
                                  key={uploadService.resolveMediaUrl(activeSection.valor)}
                                  src={uploadService.resolveMediaUrl(activeSection.valor)}
                                  alt="Vista previa de la sección"
                                  className="max-h-80 max-w-full rounded-lg object-contain shadow-md"
                                  onLoad={() => setPreviewError(false)}
                                  onError={() => setPreviewError(true)}
                                />
                              )}
                            </div>
                          )
                        ) : (
                          <div className="flex flex-col items-center gap-1 text-slate-400">
                            <IconImage className="h-10 w-10 stroke-1" />
                            <span className="text-sm">
                              {isFileSection(activeSection)
                                ? 'No hay ningún documento ni imagen asignado todavía'
                                : 'No hay ninguna imagen asignada todavía'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-1 flex-col">
                    <div className="mb-2 flex items-center justify-between">
                      <label htmlFor="text-value" className="text-sm font-semibold text-slate-600">
                        Texto visible en el portal
                      </label>
                      <span className="text-xs text-slate-400">
                        {(activeSection.valor || '').length} caracteres ·{' '}
                        {(activeSection.valor || '').trim()
                          ? (activeSection.valor || '').trim().split(/\s+/).length
                          : 0}{' '}
                        palabras
                      </span>
                    </div>
                    <textarea
                      id="text-value"
                      value={activeSection.valor}
                      onChange={(event) => updateActiveSection('valor', event.target.value)}
                      className="min-h-80 flex-1 resize-y rounded-xl border border-slate-300 p-4 text-base leading-7 outline-none focus:border-umsa-blue focus:ring-2 focus:ring-sky-100"
                      placeholder="Escribe aquí el texto que se mostrará en la página..."
                    />
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                  <div aria-live="polite" className="text-sm">
                    {error && (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-red-600">
                        <IconAlertCircle className="h-4 w-4" />
                        {error}
                      </span>
                    )}
                    {!error && message && (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600">
                        <IconCheck className="h-4 w-4" />
                        {message}
                      </span>
                    )}
                    {!error && !message && isActiveDirty && (
                      <span className="text-xs font-medium text-amber-700">
                        Tienes cambios sin guardar en este campo.
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {isActiveDirty && (
                      <button
                        type="button"
                        onClick={discardActiveChanges}
                        disabled={saving}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
                      >
                        <span>Descartar</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={saveSection}
                      disabled={saving || !isActiveDirty}
                      className="inline-flex items-center gap-2 rounded-lg bg-umsa-blue px-6 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-sky-900 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <IconSave className="h-4 w-4" />
                      <span>{saving ? 'Guardando...' : 'Guardar cambios'}</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-slate-400">
                <p className="text-base font-semibold">No hay secciones existentes para esta página.</p>
                <p className="mt-1 text-xs text-slate-400">
                  Selecciona otra página o administra su contenido desde el menú superior.
                </p>
              </div>
            )}
          </section>
        </div>
        )}
      </div>

      {/* Notificación flotante (toast) */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all ${
            toast.type === 'error'
              ? 'bg-red-600'
              : toast.type === 'info'
              ? 'bg-slate-700'
              : 'bg-emerald-600'
          }`}
        >
          {toast.type === 'error' ? (
            <IconAlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <IconCheck className="h-4 w-4 shrink-0" />
          )}
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-1 rounded p-0.5 text-white/80 hover:bg-white/15 hover:text-white"
            aria-label="Cerrar notificación"
          >
            <IconClose className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </main>
  )
}

function findInitialPage(sections) {
  const firstExistingPage = pageTabs.find((tab) =>
    sections.some((section) => normalizePageSlug(section.paginaSlug) === tab.slug),
  )

  return firstExistingPage?.slug ?? pageTabs[0].slug
}

function normalizePageSlug(slug) {
  if (!slug) return '/'
  if (slug === '/acreditacion') return '/institucional/acreditacion'
  if (slug === '/postgrado') return '/postgrado/maestria-terminal'
  if (slug === '/postgrado/autofinanciada') return '/postgrado/maestria-autofinanciada'
  if (slug === '/postgrado/diplomados-especialidades') return '/postgrado/diplomados'
  if (slug === '/estudiantes/tramites') return '/estudiantes/guia-seguimiento-tramites'
  if (slug === '/estudiantes/auxiliaturas') return '/estudiantes/convocatorias-auxiliaturas'
  if (slug === '/estudiantes/pasantias') return '/estudiantes/pasantias-bolsa-trabajo'
  if (slug === '/estudiantes/sociedades-cientificas') return '/estudiantes/sociedad-cientifica'
  return slug
}
