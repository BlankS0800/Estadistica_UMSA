import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    });

    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
    await this.ensureIdempotentSchemaUpdates();
  }

  /**
   * Aplica cambios de esquema y migraciones de datos de forma 100% idempotente
   * al arrancar el backend, preservando todos los registros ya editados en Dokploy.
   */
  private async ensureIdempotentSchemaUpdates() {
    try {
      // 1. Convenios: link e imagen editables
      await this.$executeRawUnsafe(`
        ALTER TABLE "convenio"
        ADD COLUMN IF NOT EXISTS "link" VARCHAR(500) NOT NULL DEFAULT 'https://drive.google.com/';
      `);
      await this.$executeRawUnsafe(`
        ALTER TABLE "convenio"
        ADD COLUMN IF NOT EXISTS "imagen" VARCHAR(500);
      `);
      await this.$executeRawUnsafe(`
        UPDATE "convenio"
        SET "link" = 'https://drive.google.com/'
        WHERE "link" IS NULL OR TRIM("link") = '';
      `);

      // 1b. Convocatorias de auxiliatura y pasantías: enlace editable por registro
      await this.$executeRawUnsafe(`
        ALTER TABLE "convocatoria_auxiliatura"
        ADD COLUMN IF NOT EXISTS "enlace" VARCHAR(500);
      `);
      await this.$executeRawUnsafe(`
        ALTER TABLE "pasantia"
        ADD COLUMN IF NOT EXISTS "enlace" VARCHAR(500);
      `);

      // 2. Revistas: imagen de portada editable opcional
      await this.$executeRawUnsafe(`
        ALTER TABLE "revista"
        ADD COLUMN IF NOT EXISTS "imagen" VARCHAR(500);
      `);

      // 3. Sociedad Científica: tabla de miembros (nombre y cargo)
      await this.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "miembro_sociedad_cientifica" (
          "id" SERIAL PRIMARY KEY,
          "nombre" VARCHAR(255) NOT NULL,
          "cargo" VARCHAR(255) NOT NULL
        );
      `);

      // 4. Autoridades: migrar "Estamendo/Estamento Docente" existentes a "HCC"
      await this.$executeRawUnsafe(`
        UPDATE "docente"
        SET "cargo_autoridad" = 'HCC'
        WHERE LOWER(TRIM("cargo_autoridad")) IN ('estamendo docente', 'estamento docente');
      `);

      // 5. Calendario académico: quitar fecha del texto del botón si conserva el valor legado
      await this.$executeRawUnsafe(`
        UPDATE "seccion_pagina"
        SET "valor" = 'Descargar calendario'
        WHERE "clave_campo" = 'calendario_descarga_cta_texto'
          AND ("valor" ~* '06/2026' OR LOWER(TRIM("valor")) = 'pdf 06/2026');
      `);

      // 6. Revistas: asignar portadas por defecto donde imagen sea NULL y asegurar las 6 oficiales sin duplicar
      await this.$executeRawUnsafe(`
        SELECT setval(
          pg_get_serial_sequence('revista', 'id'),
          COALESCE((SELECT MAX("id") FROM "revista"), 1),
          true
        );
      `);

      const defaultRevistas = [
        {
          titulo: 'International Journal of Statistics and Applications',
          tipo: 'Revista Científica',
          publicacion: 'Scientific & Academic Publishing',
          autor: 'Comité Editorial Internacional',
          descripcion:
            'Revista científica internacional que publica artículos originales en todas las áreas teóricas y aplicadas de la estadística.',
          link: 'http://www.sapub.org/journal/about.aspx?journalid=1115',
          imagen:
            '/images/recursos/revistas/international_journal_of_statistics_and_applications.jpg',
        },
        {
          titulo: 'Revista Varianza',
          tipo: 'Revista Científica',
          publicacion: 'IETA - Carrera de Estadística UMSA',
          autor: 'Instituto de Estadística Teórica y Aplicada',
          descripcion:
            'Revista oficial de investigación de la Carrera de Estadística y el IETA. Publica trabajos teóricos y aplicados con impacto nacional.',
          link: 'https://ojs.umsa.bo/ojs/index.php/varianza',
          imagen: '/images/recursos/revistas/revista_varianza.jpg',
        },
        {
          titulo: 'Revista Colombiana de Estadística',
          tipo: 'Revista Científica',
          publicacion: 'Universidad Nacional de Colombia',
          autor: 'Departamento de Estadística UNAL',
          descripcion:
            'Publicación científica de referencia en América Latina orientada a la difusión de trabajos teóricos y aplicados de estadística.',
          link: 'https://revistas.unal.edu.co/index.php/estad',
          imagen:
            '/images/recursos/revistas/revista_colombiana_de_estadistica_l.jpg',
        },
        {
          titulo: 'Boletín DTIC - Universidad Mayor de San Andrés',
          tipo: 'Boletín Informativo',
          publicacion: 'Departamento de Tecnologías de Información y Comunicación',
          autor: 'DTIC UMSA',
          descripcion:
            'Publicaciones oficiales de la UMSA referidas a infraestructura tecnológica, sistemas académicos y de comunicación universitaria.',
          link: 'https://dtic.umsa.bo/',
          imagen:
            '/images/recursos/revistas/dtic_-_universidad_mayor_de_san_andres.jpg',
        },
        {
          titulo: 'Journal of Probability and Statistics',
          tipo: 'Revista Científica',
          publicacion: 'Hindawi',
          autor: 'Hindawi Editorial Board',
          descripcion:
            'Revista de acceso abierto que publica artículos sobre teoría de probabilidad y métodos estadísticos aplicados a diversos campos científicos.',
          link: 'https://www.hindawi.com/journals/jps/',
          imagen:
            '/images/recursos/revistas/journal_of_probability_and_statistics.jpg',
        },
        {
          titulo:
            'Revista Electrónica de Análisis Estadístico Aplicado (EJAS)',
          tipo: 'Revista Científica',
          publicacion: 'Eurasian Joint Analysis of Statistics',
          autor: 'EJAS Editorial Board',
          descripcion:
            'Espacio científico interdisciplinario enfocado en la aplicación de métodos estadísticos en las ciencias sociales y aplicadas.',
          link: 'https://www.ejas.org',
          imagen:
            '/images/recursos/revistas/la_revista_electronica_de_analisis_estadistico_aplicado_ejas.jpg',
        },
      ];

      for (const rev of defaultRevistas) {
        await this.$executeRawUnsafe(
          `UPDATE "revista" SET "imagen" = $1 WHERE LOWER(TRIM("titulo")) = LOWER(TRIM($2)) AND ("imagen" IS NULL OR TRIM("imagen") = '')`,
          rev.imagen,
          rev.titulo,
        );
      }

      // Insertar las 2 revistas faltantes (o las que falten hasta completar las 6 oficiales) solo si no existen ya por título
      const existingRevistas = await this.revista.findMany({
        select: { titulo: true },
      });
      const existingTitles = new Set(
        existingRevistas.map((r) => (r.titulo || '').trim().toLowerCase()),
      );

      for (const rev of defaultRevistas.slice(4)) {
        if (!existingTitles.has(rev.titulo.trim().toLowerCase())) {
          await this.revista.create({ data: rev });
        }
      }

      this.logger.log(
        'Verificación de esquema y migraciones idempotentes completada.',
      );
    } catch (error) {
      this.logger.warn(
        `Advertencia al ejecutar migraciones idempotentes al iniciar: ${error?.message ?? error}`,
      );
    }
  }
}
