import { httpClient } from '../api/httpClient';
import { seccionPaginaApi } from './seccionPaginaService';
import { resolveMediaUrl } from './carouselUtils';

const DEFAULT_COVERS_BY_TITLE = {
  'international journal of statistics and applications':
    '/images/recursos/revistas/international_journal_of_statistics_and_applications.jpg',
  'revista varianza': '/images/recursos/revistas/revista_varianza.jpg',
  'revista colombiana de estadística':
    '/images/recursos/revistas/revista_colombiana_de_estadistica_l.jpg',
  'boletín dtic - universidad mayor de san andrés':
    '/images/recursos/revistas/dtic_-_universidad_mayor_de_san_andres.jpg',
  'journal of probability and statistics':
    '/images/recursos/revistas/journal_of_probability_and_statistics.jpg',
  'revista electrónica de análisis estadístico aplicado (ejas)':
    '/images/recursos/revistas/la_revista_electronica_de_analisis_estadistico_aplicado_ejas.jpg',
};

export const revistasData = {
  hero: {
    eyebrow: 'RED DE PUBLICACIONES',
    title: ['HEMEROTECA Y REVISTAS', 'CIENTÍFICAS'],
    description:
      'Explora las revistas indexadas de prestigio internacional, junto con los boletines informativos y publicaciones institucionales del Instituto de Estadística.',
    imageUrl:
      '/images/recursos/revistas/revistas_de_estadistica_cientificas_y_academicas_online.jpg',
  },
  ieta: {
    title: '¿Te interesa conocer más?',
    text: 'Visita la página oficial del IETA y explora todas sus publicaciones e investigaciones.',
    buttonText: 'Ir a la página del IETA',
    url: '/investigacion/acerca-ieta',
  },
  publicaciones: [],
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

export async function loadRevistasPageData() {
  try {
    const [sections, dbRevistas] = await Promise.all([
      seccionPaginaApi.list('/recursos/revistas').catch(() => []),
      httpClient('/revista').catch(() => []),
    ]);

    const secMap = buildSectionMap(sections);

    const hero = {
      eyebrow: secMap.get('rec_revistas_hero_eyebrow') || revistasData.hero.eyebrow,
      title: [
        secMap.get('rec_revistas_hero_titulo_01') || revistasData.hero.title[0],
        secMap.get('rec_revistas_hero_titulo_02') || revistasData.hero.title[1],
      ],
      description: secMap.get('rec_revistas_hero_descripcion') || revistasData.hero.description,
      imageUrl: resolveMediaUrl(
        secMap.get('rec_revistas_hero_imagen') || revistasData.hero.imageUrl,
      ),
    };

    const rawRevistas = Array.isArray(dbRevistas)
      ? dbRevistas
      : Array.isArray(dbRevistas?.data)
      ? dbRevistas.data
      : [];

    const mappedPublicaciones = rawRevistas.map((r) => {
      const titleKey = (r.titulo || '').trim().toLowerCase();
      const lowerTipo = (r.tipo || '').toLowerCase();
      const lowerLink = (r.link || '').toLowerCase();
      const alcance = lowerTipo.includes('bolet') || lowerTipo.includes('instit')
        ? 'Institucional'
        : lowerTipo.includes('nacional') || lowerLink.includes('umsa.bo')
        ? 'Nacional'
        : 'Internacional';

      const defaultCover =
        DEFAULT_COVERS_BY_TITLE[titleKey] ||
        '/images/recursos/revistas/revista_varianza.jpg';

      return {
        id: `pub-db-${r.id}`,
        titulo: r.titulo || 'Publicación sin título',
        editor: r.publicacion || r.autor || 'IETA - UMSA',
        categoria: r.tipo || 'Revista Científica',
        alcance,
        descripcion: r.descripcion || '',
        imagenPortada: r.imagen ? resolveMediaUrl(r.imagen) : defaultCover,
        urlDestino: r.link || 'https://ojs.umsa.bo/ojs/index.php/varianza',
        esExterno: r.link ? r.link.startsWith('http') && !r.link.includes('ojs.umsa.bo') : true,
      };
    });

    const ieta = {
      title: secMap.get('rec_revistas_ieta_titulo') || revistasData.ieta.title,
      text: secMap.get('rec_revistas_ieta_texto') || revistasData.ieta.text,
      buttonText: secMap.get('rec_revistas_ieta_boton') || revistasData.ieta.buttonText,
      url: secMap.get('rec_revistas_ieta_url') || revistasData.ieta.url,
    };

    return {
      hero,
      publicaciones: mappedPublicaciones,
      ieta,
    };
  } catch (err) {
    console.error('Error cargando datos dinámicos de Revistas:', err);
    return revistasData;
  }
}
