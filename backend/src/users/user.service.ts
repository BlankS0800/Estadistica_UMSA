import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { encrypt } from 'src/libs/bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';

export const FCPN_EMAIL_REGEX = /^[^\s@]+@fcpn\.edu\.bo$/i;

export interface CreateUserDto {
  email: string;
  password: string;
}

export interface UpdateUserDto {
  email?: string;
  password?: string;
}

@Injectable()
export class UsersService {
  constructor(private prismaService: PrismaService) {}

  async getUsers() {
    return await this.prismaService.user.findMany({
      select: {
        id: true,
        email: true,
      },
      orderBy: {
        email: 'asc',
      },
    });
  }

  async createUser(data: CreateUserDto) {
    const normalizedEmail = this.validateAndNormalizeEmail(data?.email);
    this.validatePassword(data?.password);

    const existing = await this.prismaService.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existing) {
      throw new ConflictException('Ya existe un usuario con ese correo electrónico.');
    }

    const hashedPassword = await encrypt(data.password, 12);

    return await this.prismaService.user.create({
      data: {
        email: normalizedEmail,
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
      },
    });
  }

  async updateUser(id: string, data: UpdateUserDto) {
    const existing = await this.prismaService.user.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Usuario no encontrado.');
    }

    const updateData: { email?: string; password?: string } = {};

    if (data?.email !== undefined) {
      const normalizedEmail = this.validateAndNormalizeEmail(data.email);
      if (normalizedEmail !== existing.email) {
        const emailTaken = await this.prismaService.user.findUnique({
          where: { email: normalizedEmail },
        });
        if (emailTaken) {
          throw new ConflictException('Ya existe un usuario con ese correo electrónico.');
        }
        updateData.email = normalizedEmail;
      }
    }

    if (typeof data?.password === 'string' && data.password.length > 0) {
      this.validatePassword(data.password);
      updateData.password = await encrypt(data.password, 12);
    }

    if (Object.keys(updateData).length === 0) {
      return {
        id: existing.id,
        email: existing.email,
      };
    }

    return await this.prismaService.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        email: true,
      },
    });
  }

  async deleteUser(id: string, currentUserId?: string) {
    if (currentUserId && id === currentUserId) {
      throw new BadRequestException(
        'No puedes eliminar tu propia cuenta de administrador mientras tienes sesión iniciada.',
      );
    }

    const existing = await this.prismaService.user.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Usuario no encontrado.');
    }

    const totalUsers = await this.prismaService.user.count();
    if (totalUsers <= 1) {
      throw new BadRequestException(
        'No se puede eliminar el único usuario administrador del sistema.',
      );
    }

    return await this.prismaService.user.delete({
      where: { id },
      select: {
        id: true,
        email: true,
      },
    });
  }

  private validateAndNormalizeEmail(email: unknown): string {
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (!FCPN_EMAIL_REGEX.test(normalizedEmail)) {
      throw new BadRequestException(
        'El correo electrónico debe terminar obligatoriamente en @fcpn.edu.bo.',
      );
    }
    return normalizedEmail;
  }

  private validatePassword(password: unknown) {
    if (typeof password !== 'string' || password.length < 8) {
      throw new BadRequestException(
        'La contraseña debe tener al menos 8 caracteres.',
      );
    }
  }
}
