import { Gavel, Users } from 'lucide-react'
import { httpClient } from '../api/httpClient'
import { seccionPaginaApi } from './seccionPaginaService'
import { parseCarouselItems, resolveMediaUrl } from './carouselUtils'

export const authoritiesHero = {
  eyebrow: 'Gobierno y Liderazgo',
  title: ['Autoridades', 'y', 'Gobierno.'],
  description:
    'Liderazgo comprometido con la excelencia académica y la transparencia institucional en la Carrera de Estadística, fundamentado en cogobierno paritario.',
  imageUrl: '/images/institucional/autoridades_hero.jpeg',

}

export const hccStudentsFallback = [
  {
    name: 'Univ. Jhoseline Gloria Chambi Velasco',
    role: 'Delegada Estudiantil',
    email: 'jchambiv@fcpn.edu.bo',
    img: '/images/institucional/estudiante_chambi.jpeg',
  },
  {
    name: 'Univ. Alejandra Edith Salas Birrueta',
    role: 'Delegada Estudiantil',
    email: 'aesalas@fcpn.edu.bo',
    img: '/images/institucional/estudiante_salas.jpeg',
  },
  {
    name: 'Univ. Alejandra Adela Velarde Machicado',
    role: 'Delegada Estudiantil',
    email: 'avelardem@fcpn.edu.bo',
    img: '/images/institucional/estudiante_velarde.jpeg',
  },
]

export const hccMeta = {
  title: 'Honorable Consejo de Carrera (HCC)',
  subtitle: 'Órgano de Cogobierno',
  description:
    'Estructura paritaria encargada de decisiones normativas, académicas y administrativas para el desarrollo integral de la carrera.',
  teacherTitle: 'Estamento Docente',
  studentTitle: 'Estamento Estudiantil',
  teacherIcon: Gavel,
  studentIcon: Users,
}

export const hcfMeta = {
  title: 'Honorable Consejo Facultativo (HCF)',
  subtitle: 'Órgano de Cogobierno Facultativo',
  description:
    'Representantes docentes de la Carrera de Estadística ante el Honorable Consejo Facultativo de la FCPN.',
  teacherTitle: 'Estamento Docente',
  teacherIcon: Gavel,
}

export const orgStructure = {
  title: 'Arquitectura de Gestión',
  subtitle: 'Organigrama Funcional',
  description: '',
  imageUrl: '',
}

export const authoritiesDataFallback = {
  authoritiesHero,
  hccMeta,
  hcfMeta,
  orgStructure,
  directionData: [],
  hccTeachers: [],
  hcfTeachers: [],
  hccStudents: hccStudentsFallback,
}

const AUTHORITIES_PAGE_SLUG = '/institucional/autoridades'

const getRecordValue = (records, key, fallback) => {
  const record = records.find(
    (item) => (item.claveCampo ?? item.clave_campo) === key,
  )

  return record?.valor ?? fallback
}

const getRecords = (response) => {
  if (Array.isArray(response)) return response
  if (Array.isArray(response?.content)) return response.content
  if (Array.isArray(response?.data)) return response.data
  if (Array.isArray(response?.items)) return response.items
  if (Array.isArray(response?.records)) return response.records
  return []
}

const getValue = (record, camelCaseKey, snakeCaseKey, fallback = '') =>
  record?.[camelCaseKey] ?? record?.[snakeCaseKey] ?? fallback

const normalizeRole = (role) => role.trim().toLowerCase().replace(/\s+/g, ' ')

const mapAuthority = (record, role, index, defaultImage = authoritiesHero.imageUrl) => ({
  id: record.id,
  name: `${getValue(record, 'gradoAcademico', 'grado_academico')} ${getValue(record, 'nombre', 'nombre')}`.trim(),
  role,
  email: getValue(record, 'correoInstitucional', 'correo_institucional'),
  stats: { s: 'autoridad', v: String(index + 1).padStart(2, '0') },
  img: (() => {
    const image = getValue(record, 'imagen', 'imagen', '')
    return image && image !== '/' ? resolveMediaUrl(image) : resolveMediaUrl(defaultImage)
  })(),
  color: role === 'Director(a) de Carrera' ? '#c2410c' : '#00447e',
})

const mapStudentAuthority = (record, defaultImage = authoritiesHero.imageUrl) => {
  const image = getValue(record, 'imagen', 'imagen', '')

  return {
    id: record.id,
    name: getValue(record, 'nombre', 'nombre'),
    role: getValue(record, 'cargo', 'cargo', 'Delegada Estudiantil'),
    email: '',
    img: image && image !== '/' ? resolveMediaUrl(image) : resolveMediaUrl(defaultImage),
  }
}

export async function getAuthoritiesData() {
  const [teachersResult, studentsResult, sectionsResult] = await Promise.allSettled([
    httpClient('/plantel/docentes'),
    httpClient('/estudiante-autoridad'),
    seccionPaginaApi.list(AUTHORITIES_PAGE_SLUG),
  ])

  const records = teachersResult.status === 'fulfilled' ? getRecords(teachersResult.value) : []
  const studentRecords = studentsResult.status === 'fulfilled' ? getRecords(studentsResult.value) : []
  const sectionRecords =
    sectionsResult.status === 'fulfilled' && Array.isArray(sectionsResult.value)
      ? sectionsResult.value
      : []

  const val = (key, fallback) => getRecordValue(sectionRecords, key, fallback)

  const dynamicHero = {
    ...authoritiesHero,
    eyebrow: val('autoridades_inicio_etiqueta', authoritiesHero.eyebrow),
    title: [
      val('autoridades_inicio_titulo_01', authoritiesHero.title[0]),
      val('autoridades_inicio_titulo_02', authoritiesHero.title[1]),
      val('autoridades_inicio_titulo_03', authoritiesHero.title[2]),
    ],
    description: val('autoridades_inicio_descripcion', authoritiesHero.description),
    imageUrl: val('autoridades_inicio_imagen', authoritiesHero.imageUrl),
      images: parseCarouselItems(val('autoridades_inicio_carrusel', ''), [
    { url: resolveMediaUrl(val('autoridades_inicio_imagen', authoritiesHero.imageUrl)), caption: '' },
  ]),
  }

  const dynamicHccMeta = {
    ...hccMeta,
    title: val('autoridades_hcc_titulo', hccMeta.title),
    subtitle: val('autoridades_hcc_subtitulo', hccMeta.subtitle),
    description: val('autoridades_hcc_descripcion', hccMeta.description),
    teacherTitle: val('autoridades_hcc_docente_titulo', hccMeta.teacherTitle),
    studentTitle: val('autoridades_hcc_estudiante_titulo', hccMeta.studentTitle),
  }

  const dynamicHcfMeta = {
    ...hcfMeta,
    title: val('autoridades_hcf_titulo', hcfMeta.title),
    subtitle: val('autoridades_hcf_subtitulo', hcfMeta.subtitle),
    description: val('autoridades_hcf_descripcion', hcfMeta.description),
    teacherTitle: val('autoridades_hcf_docente_titulo', hcfMeta.teacherTitle),
  }

  const dynamicOrgStructure = {
    ...orgStructure,
    subtitle: val('autoridades_organigrama_etiqueta', orgStructure.subtitle),
    title: val('autoridades_organigrama_titulo', orgStructure.title),
    description: val('autoridades_organigrama_descripcion', orgStructure.description),
    imageUrl: resolveMediaUrl(val('autoridades_organigrama_imagen', '')),
  }

  const authorityRecords = records.filter((record) => {
    const role = normalizeRole(getValue(record, 'cargoAutoridad', 'cargo_autoridad'))
    return [
      'director(a) de carrera',
      'director(a) academico(a)',
      'hcc',
      'hcf',
      'estamento docente',
      'estamendo docente',
    ].includes(role)
  })

  const directionRoles = ['Director(a) de Carrera', 'Director(a) Academico(a)']
  const directionData = authorityRecords
    .filter((record) =>
      directionRoles
        .map(normalizeRole)
        .includes(normalizeRole(getValue(record, 'cargoAutoridad', 'cargo_autoridad'))),
    )
    .map((record, index) =>
      mapAuthority(record, getValue(record, 'cargoAutoridad', 'cargo_autoridad'), index, dynamicHero.imageUrl),
    )

  const hccTeachers = authorityRecords
    .filter((record) =>
      ['hcc', 'estamento docente', 'estamendo docente'].includes(
        normalizeRole(getValue(record, 'cargoAutoridad', 'cargo_autoridad')),
      ),
    )
    .map((record, index) => mapAuthority(record, 'Estamento Docente', index, dynamicHero.imageUrl))

  const hcfTeachers = authorityRecords
    .filter(
      (record) =>
        normalizeRole(getValue(record, 'cargoAutoridad', 'cargo_autoridad')) === 'hcf',
    )
    .map((record, index) => mapAuthority(record, 'Estamento Docente', index, dynamicHero.imageUrl))

  return {
    authoritiesHero: dynamicHero,
    hccMeta: dynamicHccMeta,
    hcfMeta: dynamicHcfMeta,
    orgStructure: dynamicOrgStructure,
    directionData,
    hccTeachers,
    hcfTeachers,
    hccStudents:
      studentRecords.length > 0
        ? studentRecords.map((s) => mapStudentAuthority(s, dynamicHero.imageUrl))
        : hccStudentsFallback,
    hasApiError:
      teachersResult.status === 'rejected' ||
      studentsResult.status === 'rejected' ||
      sectionsResult.status === 'rejected',
  }
}
