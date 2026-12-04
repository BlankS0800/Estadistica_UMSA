import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface MiembroSociedadDto {
  nombre: string;
  cargo: string;
}

@Injectable()
export class MiembroSociedadService {
  constructor(private readonly prismaService: PrismaService) {}

  findAll() {
    return this.prismaService.miembroSociedadCientifica.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const record =
      await this.prismaService.miembroSociedadCientifica.findUnique({
        where: { id },
      });
    if (!record) {
      throw new NotFoundException(`Miembro con ID ${id} no encontrado`);
    }
    return record;
  }

  create(data: MiembroSociedadDto) {
    const nombre = data.nombre?.trim();
    const cargo = data.cargo?.trim();
    if (!nombre || !cargo) {
      throw new BadRequestException('El nombre y el cargo son obligatorios');
    }

    return this.executeWrite(() =>
      this.prismaService.miembroSociedadCientifica.create({
        data: { nombre, cargo },
      }),
    );
  }

  async update(id: number, data: Partial<MiembroSociedadDto>) {
    await this.ensureExists(id);
    const updateData: Partial<MiembroSociedadDto> = {};
    if (data.nombre !== undefined) {
      const nombre = data.nombre.trim();
      if (!nombre) {
        throw new BadRequestException('El nombre no puede estar vacío');
      }
      updateData.nombre = nombre;
    }
    if (data.cargo !== undefined) {
      const cargo = data.cargo.trim();
      if (!cargo) {
        throw new BadRequestException('El cargo no puede estar vacío');
      }
      updateData.cargo = cargo;
    }

    return this.executeWrite(() =>
      this.prismaService.miembroSociedadCientifica.update({
        where: { id },
        data: updateData,
      }),
    );
  }

  async remove(id: number) {
    await this.ensureExists(id);
    return this.prismaService.miembroSociedadCientifica.delete({
      where: { id },
    });
  }

  private async ensureExists(id: number) {
    const exists =
      await this.prismaService.miembroSociedadCientifica.findUnique({
        where: { id },
        select: { id: true },
      });
    if (!exists) {
      throw new NotFoundException(`Miembro con ID ${id} no encontrado`);
    }
  }

  private async executeWrite<T>(action: () => Promise<T>): Promise<T> {
    try {
      return await action();
    } catch (error: any) {
      if (error?.code === 'P2002') {
        throw new ConflictException(
          'Ya existe un registro con estos datos únicos',
        );
      }
      throw error;
    }
  }
}
