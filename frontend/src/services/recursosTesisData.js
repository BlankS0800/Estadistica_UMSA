import { httpClient } from '../api/httpClient';
import { seccionPaginaApi } from './seccionPaginaService';

export const UMSA_CYBER_TESIS_URL =
  'https://www.umsa.bo/es/web/carrera-de-estadistica/cyber-tesis';

export const tesisData = {
  hero: {
    eyebrow: 'INVESTIGACIÓN CIENTÍFICA VALIDADA',
    title: ['CYBER-TESIS Y', 'PRODUCCIÓN INTELECTUAL'],
    description:
      'Índice estructurado de tesis y proyectos de grado. Explora por año, autores y áreas oficiales de materia.',
  },
  tabs: [
    { id: 'general', label: 'TODOS LOS TRABAJOS', icon: 'BookOpen' },
    { id: 'materias', label: 'POR MATERIAS', icon: 'School' },
    { id: 'autores', label: 'POR AUTORES', icon: 'User' },
    { id: 'tutores', label: 'POR TUTORES', icon: 'Users' },
  ],
  modalidades: ['Tesis', 'Trabajo Dirigido', 'Proyecto de Grado'],
  investigaciones: [],
};

function buildSectionMap(sections) {
  const map = {};
  if (Array.isArray(sections)) {
    for (const s of sections) {
      const key = s.claveCampo || s.clave_campo;
      if (key) map[key] = s.valor;
    }
  }
  return {
    get: (key) => map[key],
  };
}

export async function loadTesisPageData() {
  try {
    const [sections, dbTesis] = await Promise.all([
      seccionPaginaApi.list('/recursos/tesis').catch(() => []),
      httpClient('/tesis').catch(() => []),
    ]);

    const secMap = buildSectionMap(sections);

    const hero = {
      eyebrow: secMap.get('rec_tesis_hero_eyebrow') || tesisData.hero.eyebrow,
      title: [
        secMap.get('rec_tesis_hero_titulo_01') || tesisData.hero.title[0],
        secMap.get('rec_tesis_hero_titulo_02') || tesisData.hero.title[1],
      ],
      description: secMap.get('rec_tesis_hero_descripcion') || tesisData.hero.description,
    };

    const rawTesis = Array.isArray(dbTesis)
      ? dbTesis
      : Array.isArray(dbTesis?.data)
      ? dbTesis.data
      : [];

    const mappedTesis = rawTesis.map((t) => {
      const areas = t.area
        ? t.area
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : ['Estadística'];

      return {
        id: `tesis-db-${t.id}`,
        titulo: t.titulo || 'Trabajo de grado sin título',
        autor: t.investigador || 'Investigador UMSA',
        tutor: t.tutor || 'No especificado',
        materia: areas.length > 0 ? areas : ['Estadística'],
        modalidad: t.tipo || 'Tesis',
        anoDefensa: 2026,
        palabrasClave: areas.length > 0 ? areas : ['Estadística'],
        resumen: t.resumen || '',
        portada: '/hero_revista.png',
        enlaceRepositorio: t.link || UMSA_CYBER_TESIS_URL,
      };
    });

    return {
      hero,
      tabs: tesisData.tabs,
      modalidades: tesisData.modalidades,
      investigaciones: mappedTesis,
      texts: {
        placeholder: secMap.get('rec_tesis_buscador_placeholder'),
        moreTitle: secMap.get('rec_tesis_buscar_titulo'),
        moreDesc: secMap.get('rec_tesis_buscar_descripcion'),
        moreButton: secMap.get('rec_tesis_buscar_boton'),
        moreUrl: (secMap.get('rec_tesis_buscar_url') || '').trim(),
      },
    };
  } catch (err) {
    console.error('Error cargando datos dinámicos de Tesis:', err);
    return tesisData;
  }
}
