import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { DEFAULT_SECCIONES_PAGINA } from './default-secciones';

// Claves obsoletas que se eliminan automáticamente al arrancar (idempotente).
const OBSOLETE_KEY_PREFIXES = [
  // Institucional
  'nosotros_acreditacion_',
  'nosotros_ieta_',
  'acreditacion_chip_',
  'acreditacion_cta_',
  'autoridades_chip_',
  'autoridades_estructura_',
  'convenios_chip_',
  'convenios_cta_',
  'reglamentos_chip_',
  'reglamentos_cta_',
  'reglamentos_beneficio_',
  // Pregrado · Perfil Profesional
  'perfil_aptitud_',
  'perfil_competencias_card_',
  'perfil_stats_',
  // Contacto · preguntas frecuentes (la página las muestra con texto fijo)
  'contacto_faq_',
];

const OBSOLETE_KEYS = [
  // Institucional
  'autoridades_inicio_badge_simbolo',
  'autoridades_organigrama_alt',
  'autoridades_organigrama',
  // Pregrado · Perfil Profesional
  'perfil_hero_cta_secundario',
  'perfil_campo_cta_titulo',
  'perfil_campo_cta_boton',
];

// Claves que cambian de nombre: se copia el valor editado a la clave nueva (si aún no existe).
const KEY_RENAMES: Record<string, string> = {
  admisiones_modalidades_tag: 'admisiones_regulares_etiqueta',
  admisiones_modalidades_titulo: 'admisiones_regulares_titulo',
  admisiones_modalidades_subtitulo: 'admisiones_regulares_subtitulo',
  convalidacion_mapeo_tag: 'convalidacion_tabla_etiqueta',
  convalidacion_mapeo_titulo: 'convalidacion_tabla_titulo',
  convalidacion_mapeo_subtitulo: 'convalidacion_tabla_subtitulo',
  convalidacion_cta_label: 'convalidacion_tabla_boton',
};

// Páginas "rehechas": solo se conservan las claves definidas en DEFAULT_SECCIONES_PAGINA.
const MANAGED_SLUGS = [
  '/pregrado/malla-curricular',
  '/pregrado/admisiones',
  '/pregrado/convalidaciones',
  '/pregrado/modalidades-graduacion',
  // Estudiantes
  '/estudiantes/guia-seguimiento-tramites',
  '/estudiantes/centro-estudiantes',
  '/estudiantes/convocatorias-auxiliaturas',
  '/estudiantes/pasantias-bolsa-trabajo',
  '/estudiantes/sociedad-cientifica',
  // Recursos
  '/recursos/biblioteca',
  '/recursos/banco-datos',
  '/recursos/revistas',
  '/recursos/tesis',
  '/recursos/documentos',
];

export interface SeccionPaginaData {
  claveCampo: string;
  paginaSlug: string;
  valor: string;
  tipo: string;
}

@Injectable()
export class SeccionPaginaService implements OnModuleInit {
  private readonly logger = new Logger(SeccionPaginaService.name);

  constructor(private readonly prismaService: PrismaService) {}

  async onModuleInit() {
    try {
      for (const [oldKey, newKey] of Object.entries(KEY_RENAMES)) {
        const old = await this.prismaService.seccionPagina.findUnique({
          where: { claveCampo: oldKey },
        });
        if (!old) continue;
        await this.prismaService.seccionPagina.upsert({
          where: { claveCampo: newKey },
          update: {},
          create: {
            claveCampo: newKey,
            paginaSlug: old.paginaSlug,
            valor: old.valor,
            tipo: old.tipo,
          },
        });
        await this.prismaService.seccionPagina.delete({
          where: { claveCampo: oldKey },
        });
      }
    } catch (error) {
      this.logger.warn(
        `No se pudieron migrar claves renombradas al iniciar: ${error?.message ?? error}`,
      );
    }

    try {
      for (const slug of MANAGED_SLUGS) {
        const validKeys = DEFAULT_SECCIONES_PAGINA.filter(
          (item) => item.paginaSlug === slug,
        ).map((item) => item.claveCampo);
        if (validKeys.length === 0) continue;
        await this.prismaService.seccionPagina.deleteMany({
          where: {
            paginaSlug: slug,
            claveCampo: { notIn: validKeys },
            // Claves de Inicio guardadas bajo estos slugs: no se tocan
            NOT: { claveCampo: { startsWith: 'inicio_' } },
          },
        });
      }
    } catch (error) {
      this.logger.warn(
        `No se pudo limpiar campos huérfanos al iniciar: ${error?.message ?? error}`,
      );
    }

    try {
      const removed = await this.prismaService.seccionPagina.deleteMany({
        where: {
          OR: [
            ...OBSOLETE_KEY_PREFIXES.map((prefix) => ({
              claveCampo: { startsWith: prefix },
            })),
            { claveCampo: { in: OBSOLETE_KEYS } },
          ],
        },
      });

      if (removed.count > 0) {
        this.logger.log(
          `Se eliminaron ${removed.count} claves obsoletas de seccion_pagina.`,
        );
      }
    } catch (error) {
      this.logger.warn(
        `No se pudo limpiar claves obsoletas al iniciar: ${error?.message ?? error}`,
      );
    }

    try {
      const result = await this.prismaService.seccionPagina.createMany({
        data: DEFAULT_SECCIONES_PAGINA,
        skipDuplicates: true,
      });

      if (result.count > 0) {
        this.logger.log(
          `Se insertaron ${result.count} secciones nuevas por defecto en seccion_pagina.`,
        );
      }
    } catch (error) {
      this.logger.warn(
        `No se pudieron asegurar las secciones por defecto al iniciar: ${error?.message ?? error}`,
      );
    }
  }

  findAll() {
    return this.prismaService.seccionPagina.findMany({
      orderBy: [{ paginaSlug: 'asc' }, { claveCampo: 'asc' }],
    });
  }

  findOne(claveCampo: string) {
    return this.prismaService.seccionPagina.findUnique({
      where: { claveCampo },
    });
  }

  update(
    claveCampo: string,
    data: Partial<Omit<SeccionPaginaData, 'claveCampo'>>,
  ) {
    return this.prismaService.seccionPagina.upsert({
      where: { claveCampo },
      update: data,
      create: {
        claveCampo,
        paginaSlug: data.paginaSlug ?? '/editor-texto',
        valor: data.valor ?? '',
        tipo: data.tipo ?? 'texto',
      },
    });
  }
}
