import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { DEFAULT_SECCIONES_PAGINA } from './default-secciones';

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
