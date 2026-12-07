import { httpClient } from '../api/httpClient';
import { seccionPaginaApi } from './seccionPaginaService';
import { resolveMediaUrl } from './carouselUtils';

export const AUTORES = [];
export const LIBROS = [];

export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const UMSA_LIBRARY_MORE_URL =
  'https://bibliotecas.umsa.bo/cgi-bin/koha/opac-search.pl?q=&idx=ti&branch_group_limit=branch%3AEST';

export const buildLibraryUrl = (titulo) => {
  if (!titulo || !titulo.trim()) return UMSA_LIBRARY_MORE_URL;
  const baseUrl = 'https://bibliotecas.umsa.bo/cgi-bin/koha/opac-search.pl?q=';
  return `${baseUrl}${encodeURIComponent(`ti:${titulo}`)}&branch_group_limit=branch%3AEST`;
};

const extractKohaCover = (link) => {
  if (!link || typeof link !== 'string') return '/hero_revista.png';
  const match = link.match(/biblionumber=(\d+)/i);
  if (match) {
    return `https://bibliotecas.umsa.bo/cgi-bin/koha/opac-image.pl?biblionumber=${match[1]}`;
  }
  return '/hero_revista.png';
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

const DEFAULT_HERO = {
  badge: 'Catálogo en Línea Activo',
  titulo01: 'Repositorio',
  titulo02: 'Académico',
  descripcion:
    'Colección de textos guía, referencias bibliográficas, reportes de datos y el directorio completo de investigadores de la Carrera de Estadística.',
  btnLibros: 'Explorar Libros',
  btnAutores: 'Directorio de Autores',
  imagen: '/hero_revista.png',
};

export async function loadBibliotecaPageData() {
  try {
    const [sections, dbLibros, dbAutores] = await Promise.all([
      seccionPaginaApi.list('/recursos/biblioteca').catch(() => []),
      httpClient('/libro').catch(() => []),
      httpClient('/autor').catch(() => []),
    ]);

    const secMap = buildSectionMap(sections);

    const hero = {
      badge: secMap.get('rec_biblio_hero_badge') || DEFAULT_HERO.badge,
      titulo01: secMap.get('rec_biblio_hero_titulo_01') || DEFAULT_HERO.titulo01,
      titulo02: secMap.get('rec_biblio_hero_titulo_02') || DEFAULT_HERO.titulo02,
      descripcion: secMap.get('rec_biblio_hero_descripcion') || DEFAULT_HERO.descripcion,
      btnLibros: secMap.get('rec_biblio_hero_btn_libros') || DEFAULT_HERO.btnLibros,
      btnAutores: secMap.get('rec_biblio_hero_btn_autores') || DEFAULT_HERO.btnAutores,
      imagen: resolveMediaUrl(secMap.get('rec_biblio_hero_imagen') || DEFAULT_HERO.imagen),
    };

    const rawAutores = Array.isArray(dbAutores)
      ? dbAutores
      : Array.isArray(dbAutores?.data)
      ? dbAutores.data
      : [];

    const mappedAutores = rawAutores.map((a) => {
      const nombre = (a.nombre || '').trim() || 'Autor sin nombre';
      const tipoNorm = (a.tipo || 'persona').toLowerCase().includes('instit')
        ? 'institucion'
        : 'persona';
      return {
        id: `aut-db-${a.id}`,
        dbId: a.id,
        tipo: tipoNorm,
        nombre_completo: nombre,
        letra_inicial: nombre.charAt(0).toUpperCase() || 'A',
        especialidad: a.area || 'Estadística',
        afiliacion: a.ubicacion || 'Carrera de Estadística UMSA',
      };
    });

    const rawLibros = Array.isArray(dbLibros)
      ? dbLibros
      : Array.isArray(dbLibros?.data)
      ? dbLibros.data
      : [];

    const mappedLibros = rawLibros.map((l) => {
      const authorId = l.idAutor ?? l.id_autor ?? l.autorRel?.id ?? null;
      const authorName =
        l.autorRel?.nombre ||
        l.autor?.nombre ||
        (authorId
          ? mappedAutores.find((a) => a.dbId === authorId)?.nombre_completo
          : null) ||
        'Carrera de Estadística';

      const temasStr = (l.temas || '').trim();
      const firstTopic = temasStr ? temasStr.split(',')[0].trim() : 'Estadística';

      return {
        id: `lib-db-${l.id}`,
        dbId: l.id,
        id_autor: authorId ? `aut-db-${authorId}` : null,
        titulo: l.titulo || 'Libro sin título',
        autor: authorName,
        categoria: firstTopic || 'Estadística',
        temas: temasStr,
        tipo_material: l.descripcionFisica || l.descripcion_fisica || 'Texto impreso',
        editor: l.editor || 'Editorial Universitaria',
        fecha: '',
        codigo:
          l.calificacionDewey ||
          l.calificacion_dewey ||
          l.codigoIsbn ||
          l.codigo_isbn ||
          'S/C',
        codigoIsbn: l.codigoIsbn || l.codigo_isbn || '',
        portada: extractKohaCover(l.link),
        link: l.link || '',
      };
    });

    const texts = {
      booksTitle: secMap.get('rec_biblio_libros_titulo'),
      authorsTitle: secMap.get('rec_biblio_indice_autores_titulo'),
      authorsSub: secMap.get('rec_biblio_indice_autores_subtitulo'),
      booksPlaceholder: secMap.get('rec_biblio_buscador_libros'),
      authorsPlaceholder: secMap.get('rec_biblio_buscador_autores'),
      moreTitle: secMap.get('rec_biblio_buscar_titulo'),
      moreDesc: secMap.get('rec_biblio_buscar_descripcion'),
      moreButton: secMap.get('rec_biblio_buscar_boton'),
      moreUrl: (secMap.get('rec_biblio_buscar_url') || '').trim(),
    };

    return {
      hero,
      texts,
      libros: mappedLibros,
      autores: mappedAutores,
    };
  } catch (err) {
    console.error('Error cargando datos de biblioteca:', err);
    return {
      hero: DEFAULT_HERO,
      libros: [],
      autores: [],
    };
  }
}
